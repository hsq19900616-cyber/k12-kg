#!/usr/bin/env python3
"""Adapter that executes vendored upstream Python modules (verbatim files in vendor/).

Ops (stdin JSON {"op":..., "args":{...}} -> stdout JSON):
  mastery      DeepTutor deeptutor/learning/mastery.py compute_mastery
  story_prompt StoryCraft TextGenerator._build_prompt
  story_parse  StoryCraft TextGenerator._parse_response
  manim_charter Math-To-Manim prime/charter.py PRIME_SYSTEM_CHARTER
Upstream files are not modified. StoryCraft imports httpx (only used for its
own HTTP client); we inject a minimal stub module so its prompt/parse logic
runs without the dependency — the actual model call stays in relay.mjs.
"""
import importlib.util
import json
import sys
import types
from pathlib import Path

VENDOR = Path(__file__).resolve().parent / "vendor"


def load_module(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def storycraft_text_generator():
    # Minimal httpx stub: TextGenerator.__init__ builds httpx.Client; we never
    # call its HTTP path (relay.mjs calls DeepSeek), only prompt/parse logic.
    if "httpx" not in sys.modules:
        stub = types.ModuleType("httpx")

        class _Client:
            def __init__(self, *a, **k):
                pass

            def close(self):
                pass

        stub.Client = _Client
        sys.modules["httpx"] = stub
    # storycraft.core.logger imported by text_generator as a package path.
    sys.path.insert(0, str(VENDOR))
    return load_module(
        "storycraft.api.text_generator",
        VENDOR / "storycraft" / "api" / "text_generator.py",
    )


def main() -> int:
    req = json.load(sys.stdin)
    op, args = req.get("op"), req.get("args") or {}
    try:
        if op == "mastery":
            mod = load_module(
                "deeptutor_mastery", VENDOR / "deeptutor" / "learning" / "mastery.py"
            )
            attempts = [float(x) for x in (args.get("attempts") or [])][:200]
            out = {"mastery": mod.compute_mastery(attempts)}
        elif op == "story_prompt":
            mod = storycraft_text_generator()
            gen = mod.TextGenerator(api_key="", api_endpoint="", model="")
            out = {
                "prompt": gen._build_prompt(
                    str(args.get("idea") or "小兔子学数数")[:500],
                    str(args.get("character") or "小兔子")[:60],
                    max(1, min(30, int(args.get("num_scenes") or 7))),
                    bool(args.get("chinese_only", True)),
                )
            }
        elif op == "story_parse":
            mod = storycraft_text_generator()
            gen = mod.TextGenerator(api_key="", api_endpoint="", model="")
            out = {
                "parsed": gen._parse_response(
                    str(args.get("response") or "")[:60000],
                    max(1, min(30, int(args.get("num_scenes") or 7))),
                )
            }
        elif op == "manim_charter":
            mod = load_module(
                "prime_charter", VENDOR / "math-to-manim" / "prime" / "charter.py"
            )
            out = {"charter": mod.PRIME_SYSTEM_CHARTER}
        else:
            print(json.dumps({"error": f"unknown op {op}"}))
            return 2
    except Exception as exc:  # surface, never fake a result
        print(json.dumps({"error": f"{type(exc).__name__}: {exc}"}))
        return 1
    print(json.dumps(out, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
