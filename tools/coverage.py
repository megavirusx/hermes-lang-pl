"""Compare pl.*.yaml against English reference catalogs from the Hermes repo."""
import argparse, pathlib, yaml
def flat(d, p="", o=None):
    o = {} if o is None else o
    for k, v in (d or {}).items():
        key = f"{p}{k}" if p else str(k)
        if isinstance(v, dict):
            flat(v, key + ".", o)
        else:
            o[key] = v
    return o
ap = argparse.ArgumentParser()
ap.add_argument("--en", required=True)
ap.add_argument("--pl", required=True)
a = ap.parse_args()
en = flat(yaml.safe_load(pathlib.Path(a.en).read_text(encoding="utf-8")))
pl = flat(yaml.safe_load(pathlib.Path(a.pl).read_text(encoding="utf-8")))
missing = sorted(set(en) - set(pl))
extra = sorted(set(pl) - set(en))
print(f"EN: {len(en)} | PL: {len(pl)} | coverage: {len(pl)/max(1,len(en))*100:.1f}%")
print(f"missing: {len(missing)} | extra (does nothing): {len(extra)}")
for k in missing[:50]:
    print("  MISSING", k)
for k in extra[:50]:
    print("  EXTRA", k)
