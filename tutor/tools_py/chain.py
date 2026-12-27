"""知识链查环：networkx 建图（无则纯 Python 降级）。

边方向：前置 -> 后继（先学前置）。输入为题库导出 subjects（各科
knowledgePoints[].prerequisites）+ 可选跨科桥边 bridges
（[[fromId, toId], ...]，id 为规范化后的全局 id）。

报告：节点/边数、环（查环是核心：有环则学习路径无解）、悬空引用、
拓扑序（无环时）、根/叶、孤立点、最长链深度。
"""
from __future__ import annotations

from collections import defaultdict, deque

try:
    import networkx as nx
except Exception:
    nx = None


def build_edges(subjects: list[dict],
                bridges: list | None = None) -> tuple[set, list, list]:
    """返回 (节点集, 边列表[(pre, kp)], 悬空引用列表)。"""
    nodes: set[str] = set()
    for s in subjects:
        for kp in s.get("knowledgePoints") or []:
            if kp.get("id"):
                nodes.add(kp["id"])
    edges, dangling = [], []
    for s in subjects:
        for kp in s.get("knowledgePoints") or []:
            for pre in kp.get("prerequisites") or []:
                if pre in nodes:
                    edges.append((pre, kp["id"]))
                else:
                    dangling.append({"from": pre, "to": kp.get("id"),
                                     "kind": "prerequisite"})
    for b in bridges or []:
        if isinstance(b, dict):
            frm, to = b.get("from"), b.get("to")
        else:
            frm, to = b[0], b[1]
        if frm in nodes and to in nodes:
            edges.append((frm, to))
        else:
            dangling.append({"from": frm, "to": to, "kind": "bridge"})
    # 去重保序
    edges = list(dict.fromkeys(edges))
    return nodes, edges, dangling


def _cycles_pure(nodes, edges, limit=10):
    """迭代 DFS 找环（降级路径），返回环列表（节点序列）。"""
    adj = defaultdict(list)
    for a, b in edges:
        adj[a].append(b)
    color = {n: 0 for n in nodes}  # 0未访 1在栈 2完成
    cycles = []
    for start in nodes:
        if color[start] != 0:
            continue
        stack = [(start, iter(adj[start]))]
        path = [start]
        color[start] = 1
        while stack and len(cycles) < limit:
            node, it = stack[-1]
            advanced = False
            for nxt in it:
                if color[nxt] == 1:
                    cycles.append(path[path.index(nxt):] + [nxt])
                elif color[nxt] == 0:
                    color[nxt] = 1
                    path.append(nxt)
                    stack.append((nxt, iter(adj[nxt])))
                    advanced = True
                    break
            if not advanced:
                color[node] = 2
                stack.pop()
                path.pop()
    return cycles


def _topo_pure(nodes, edges):
    indeg = {n: 0 for n in nodes}
    adj = defaultdict(list)
    for a, b in edges:
        adj[a].append(b)
        indeg[b] += 1
    q = deque(sorted(n for n in nodes if indeg[n] == 0))
    order = []
    while q:
        n = q.popleft()
        order.append(n)
        for m in adj[n]:
            indeg[m] -= 1
            if indeg[m] == 0:
                q.append(m)
    return order if len(order) == len(nodes) else None


def analyze_chain(subjects: list[dict], bridges: list | None = None,
                  cycle_limit: int = 10) -> dict:
    nodes, edges, dangling = build_edges(subjects, bridges)
    self_loops = [a for a, b in edges if a == b]

    if nx is not None:
        g = nx.DiGraph()
        g.add_nodes_from(nodes)
        g.add_edges_from(edges)
        cycles = []
        for cyc in nx.simple_cycles(g):
            cycles.append(cyc + [cyc[0]])
            if len(cycles) >= cycle_limit:
                break
        topo = list(nx.topological_sort(g)) if not cycles else None
        roots = [n for n in g if g.in_degree(n) == 0]
        leaves = [n for n in g if g.out_degree(n) == 0]
        isolated = [n for n in g if g.degree(n) == 0]
        max_depth = (nx.dag_longest_path_length(g)
                     if topo is not None and edges else 0)
        backend = "networkx"
    else:
        cycles = _cycles_pure(nodes, edges, cycle_limit)
        topo = _topo_pure(nodes, edges) if not cycles else None
        has_in = {b for _, b in edges}
        has_out = {a for a, _ in edges}
        roots = [n for n in nodes if n not in has_in]
        leaves = [n for n in nodes if n not in has_out]
        isolated = [n for n in nodes
                    if n not in has_in and n not in has_out]
        max_depth = 0
        if topo:
            depth = {n: 0 for n in nodes}
            adj = defaultdict(list)
            for a, b in edges:
                adj[a].append(b)
            for n in topo:
                for m in adj[n]:
                    depth[m] = max(depth[m], depth[n] + 1)
            max_depth = max(depth.values(), default=0)
        backend = "pure-python-fallback"

    return {
        "ok": not cycles and not dangling and not self_loops,
        "backend": backend, "degraded": nx is None,
        "nodes": len(nodes), "edges": len(edges),
        "cycles": cycles, "cycle_count_capped": len(cycles),
        "self_loops": self_loops,
        "dangling_refs": dangling[:50], "dangling_count": len(dangling),
        "topo_order_len": len(topo) if topo else 0,
        "topo_head": topo[:10] if topo else [],
        "roots": len(roots), "leaves": len(leaves),
        "isolated": isolated[:50], "isolated_count": len(isolated),
        "max_depth": max_depth,
    }
