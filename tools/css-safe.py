"""Make a wp-css file safe for the site's Custom CSS box.

The Custom CSS plugin on our site strips anything that looks like an HTML tag (from a "<"
to the next ">") and removes backslashes when it saves. So:
  - comments never contain "<" (written as "up to 980px", "table" instead of "<table>")
  - content: values use the real character, never a backslash escape like "\2192".
Usage: python tools/css-safe.py wp-css/*.css   (checks and reports; exits 1 if a file is unsafe)
"""
import sys, re
bad = False
for f in sys.argv[1:]:
    s = open(f, encoding="utf-8").read()
    for n, line in enumerate(s.split("\n"), 1):
        if "<" in line or "\\" in line:
            print(f"{f}:{n}: {line.strip()[:100]}"); bad = True
print("UNSAFE: fix the lines above" if bad else "all files safe")
sys.exit(1 if bad else 0)
