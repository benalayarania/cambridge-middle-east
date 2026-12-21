import sys
from playwright.sync_api import sync_playwright
B="http://127.0.0.1:5173"
ROUTES=["/","/about","/services","/study-abroad","/language-courses","/training","/partners","/faq","/contact","/study-abroad/programmes"]
w,h=int(sys.argv[1]),int(sys.argv[2]); PFX=sys.argv[3] if len(sys.argv)>3 else ""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    c=b.new_context(viewport={"width":w,"height":h}); c.add_init_script("Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})")
    pg=c.new_page()
    pg.add_init_script("window.__ls=[];new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__ls.push([e.value, (e.sources||[]).map(s=>(s.node&&(s.node.nodeName+'.'+(s.node.className&&s.node.className.baseVal===undefined?String(s.node.className).slice(0,50):''))))])}).observe({type:'layout-shift',buffered:true})")
    for r in ROUTES:
        pg.goto(B+PFX+r,wait_until="networkidle"); pg.wait_for_timeout(600)
        H=pg.evaluate("document.body.scrollHeight"); y=0
        while y<H: pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(150); y+=h*0.7
        ls=pg.evaluate("window.__ls"); tot=sum(x[0] for x in ls)
        print(f"{r:28} CLS={tot:.3f}", [ (round(v,3),s[:2]) for v,s in sorted(ls,reverse=True)[:2]])
    b.close()
