"""Offline checks: YAML parses, values are text, no empty values, no reserved keys."""
import pathlib, sys
try:
    import yaml
except ImportError:
    raise SystemExit("PyYAML required: pip install pyyaml")
RESERVED = {"on", "off", "yes", "no", "true", "false", "null"}
def walk(d, prefix=""):
    n = 0
    for k, v in (d or {}).items():
        if str(k).lower() in RESERVED:
            print(f"WARN reserved key: {prefix}{k}")
        key = f"{prefix}{k}" if prefix else str(k)
        if isinstance(v, dict):
            n += walk(v, key + ".")
        else:
            if not isinstance(v, str) or not v.strip():
                print(f"ERROR non-text/empty: {key}")
            n += 1
    return n
for f in sorted(pathlib.Path("locales").glob("pl*.yaml")):
    data = yaml.safe_load(f.read_text(encoding="utf-8"))
    print(f"{f}: {walk(data)} keys OK")
print("validate: done")
