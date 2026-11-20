"""Preset audit: list every Divi preset's real values per device from a saved page source.

Usage:  python tools/preset-audit.py wp-notes/phase2-sampler-source.html

Save the page source of the test page (View the page, Ctrl+U, Ctrl+A, Ctrl+C, paste into
wp-notes/<name>.html), then run this. It prints, for each preset in page order, the CSS
Divi generated for desktop, tablet (<=980px) and phone (<=767px), including hover.
A value that only appears under [phone] was set while the builder was in phone view.
"""
import re,sys,collections
s=open(sys.argv[1],encoding='utf-8').read()
css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',s,re.S))
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
# walk with media stack
out=collections.defaultdict(lambda: collections.defaultdict(list))
i=0;stack=[];buf=''
while i<len(css):
    c=css[i]
    if c=='{':
        head=buf.strip();buf=''
        if head.startswith('@'):
            stack.append(head)
        else:
            j=css.index('}',i); body=css[i+1:j]; i=j
            m=re.findall(r'preset--module--divi-([a-z-]+?)--([a-z0-9]+)',head)
            if m:
                dev='desktop'
                med=' '.join(stack)
                if '767' in med: dev='phone'
                elif '980' in med: dev='tablet'
                if ':hover' in head: dev+='-hover'
                key=m[0][0]+' '+m[0][1]
                sub=re.sub(r'\.preset--module--divi-[a-z-]+--[a-z0-9]+','',head.split(',')[0]).strip()[:70]
                out[key][dev].append((sub,body.strip()))
    elif c=='}':
        if stack: stack.pop()
        buf=''
    else: buf+=c
    i+=1
# order of appearance in HTML
order=[]
for m in re.finditer(r'preset--module--divi-([a-z-]+?)--([a-z0-9]+)',s.split('<body',1)[1]):
    k=m.group(1)+' '+m.group(2)
    if k not in order: order.append(k)
for k in order:
    print('#####',k)
    for dev in ['desktop','desktop-hover','tablet','tablet-hover','phone','phone-hover']:
        for sub,body in out[k].get(dev,[]):
            print(f'  [{dev}] {sub or "(module)"} :: {body[:400]}')
