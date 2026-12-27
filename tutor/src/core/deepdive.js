// 公式/公理点击深挖层级栈：点开暂停主讲解，层层深挖，面包屑跳回，回到主讲解续写。
import { getNode } from './knowledge.js';

export class DeepDiveStack {
  /**
   * @param {object} [opts]
   * @param {() => void} [opts.onPause]  首次从主讲解进入深挖时回调（暂停语音/板书）
   * @param {() => void} [opts.onResume] 全部退出回主讲解时回调（从停的那一笔续写）
   * @param {(stack:string[]) => void} [opts.onChange] 层级变化回调
   * @param {(id:string)=>{title:string}|null} [opts.resolve] 节点解析，默认查本地公式库；传 null 不校验
   * @param {string} [opts.rootLabel] 面包屑根标签
   */
  constructor(opts = {}) {
    this.onPause = opts.onPause || null;
    this.onResume = opts.onResume || null;
    this.onChange = opts.onChange || null;
    this.resolve = opts.resolve === null ? null : (opts.resolve || getNode);
    this.rootLabel = opts.rootLabel || '主讲解';
    this._stack = [];
  }

  get stack() { return [...this._stack]; }
  get depth() { return this._stack.length; }
  get isOpen() { return this._stack.length > 0; }
  current() { return this._stack[this._stack.length - 1] || null; }
  canBack() { return this._stack.length > 1; }

  _emit() { this.onChange?.(this.stack); }

  /**
   * 打开节点：不在栈中则压栈；已在栈中则跳回该层（截断其上层级，不叠层）。
   * 从空栈进入时触发 onPause。返回当前节点 id。
   */
  open(id) {
    if (!id) throw new Error('DeepDiveStack.open: 缺少节点 id');
    if (this.resolve && !this.resolve(id)) throw new Error(`DeepDiveStack.open: 未知节点 ${id}`);
    const wasEmpty = this._stack.length === 0;
    const at = this._stack.indexOf(id);
    if (at >= 0) this._stack = this._stack.slice(0, at + 1);
    else this._stack.push(id);
    if (wasEmpty) this.onPause?.();
    this._emit();
    return this.current();
  }

  /** push 与 open 同义（点解说卡里的新公式）。 */
  push(id) { return this.open(id); }

  /** 返回上一层；退到空栈等于回到主讲解，触发 onResume。返回当前 id 或 null。 */
  back() {
    if (!this._stack.length) return null;
    this._stack.pop();
    if (!this._stack.length) this.onResume?.();
    this._emit();
    return this.current();
  }

  /** 一键回到主讲解，触发 onResume（续写板书）。原本就在主讲解时不重复回调。 */
  home() {
    if (!this._stack.length) return null;
    this._stack = [];
    this.onResume?.();
    this._emit();
    return null;
  }

  /** 面包屑：[{id:null,title:rootLabel,depth:0}, {id,title,depth:1}, ...]，每一级可点跳回。 */
  breadcrumbs() {
    const crumbs = [{ id: null, title: this.rootLabel, depth: 0 }];
    this._stack.forEach((id, i) => {
      crumbs.push({ id, title: this.resolve?.(id)?.title || id, depth: i + 1 });
    });
    return crumbs;
  }

  /** 点面包屑第 depth 级：0 回主讲解，其余跳回该层。 */
  jumpTo(depth) {
    if (depth <= 0) return this.home();
    const id = this._stack[depth - 1];
    if (!id) return this.current();
    return this.open(id);
  }
}
