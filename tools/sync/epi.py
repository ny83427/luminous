"""Find the English epigraph for a chapter from Appendix 2.
Usage: python3 tools/sync/epi.py NNN [JING_REPO_PATH]
Prints: Chinese epigraph / matched classical row / English row. Take only the clause matching the Chinese epigraph."""
import sys,re,glob,os
try:
    import opencc; cc=opencc.OpenCC('s2t').convert
except ImportError:
    cc=lambda s:s
here=os.path.dirname(os.path.abspath(__file__)); lum=os.path.normpath(os.path.join(here,'..','..'))
jing=sys.argv[2] if len(sys.argv)>2 else os.path.join(os.path.dirname(lum),'jing')
src=open(glob.glob(os.path.join(jing,'正文','%s-*.md'%sys.argv[1]))[0]).read()
zh=re.search(r'^> (.+)$',src,re.M).group(1).strip()
app=open(glob.glob(os.path.join(lum,'text','090-*.md'))[0]).read()
rows=re.findall(r'<td class="yw">(.*?)</td><td class="yi">(.*?)(?:<div|</td>)',app)
t=cc(zh); clauses=[c for c in re.split(r'[，。；：、]',t) if len(c)>=3]
best=None
for yw,yi in rows:
    score=sum(1 for c in clauses if c in yw or c.replace('效','効') in yw)
    if score and (not best or score>best[0]): best=(score,yw,yi)
print(zh); print(best[1] if best else 'NOTFOUND'); print(best[2] if best else '')
