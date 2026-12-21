import json
from playwright.sync_api import sync_playwright
B="http://127.0.0.1:5173"
res=[]
def check(n,c,x=""): res.append(bool(c)); print(("PASS" if c else "FAIL"),n,x)
ROUTES=["/","/about","/services","/study-abroad","/language-courses","/training","/partners","/faq","/contact","/study-abroad/programmes"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    def ctxp(w,h,reduce=False,mobile=False):
        c=b.new_context(viewport={"width":w,"height":h},has_touch=mobile,is_mobile=mobile,reduced_motion="reduce" if reduce else "no-preference")
        c.add_init_script("Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})")
        return c
    # CLS + animation counts, EN and AR, desktop + mobile
    for (w,h,mob) in [(1440,900,False),(390,800,True)]:
        for lang in ("","/ar"):
            c=ctxp(w,h,mobile=mob); pg=c.new_page(); errs=[]
            pg.on("pageerror",lambda e: errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" and "accounts.google" not in m.text else None)
            worst=0; maxanim=0
            pg.add_init_script("window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})")
            for r in ROUTES:
                u=B+lang+(r if r!="/" else ("" if lang else "/"))
                pg.goto(u,wait_until="networkidle"); pg.wait_for_timeout(600)
                H=pg.evaluate("document.body.scrollHeight"); y=0
                while y<H:
                    pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(120); y+=h*0.7
                    maxanim=max(maxanim,pg.evaluate("document.getAnimations().filter(a=>a.playState==='running'&&a.effect&&a.effect.target&&a.effect.target.closest&&a.effect.target.closest('.amb')).length"))
                worst=max(worst,pg.evaluate("window.__cls"))
            check(f"CLS ≤ 0.1 (good) on 10 routes ({w}px {lang or 'EN'})",worst<=0.1,f"worst={worst:.4f}")
            check(f"ambient animations running at once stay modest ({w}px {lang or 'EN'})",maxanim<=60,f"max={maxanim}")
            check(f"no console errors ({w}px {lang or 'EN'})",not errs,str(errs[:2])); c.close()
    # decorative layer is inert
    c=ctxp(1440,900); pg=c.new_page(); pg.goto(B+"/",wait_until="networkidle"); pg.evaluate("window.scrollTo(0,2200)"); pg.wait_for_timeout(600)
    info=pg.evaluate("""()=>{const a=[...document.querySelectorAll('.amb')]; return {n:a.length, hidden:a.every(x=>x.getAttribute('aria-hidden')==='true'), pe:a.every(x=>getComputedStyle(x).pointerEvents==='none'),
      behind:a.every(x=>getComputedStyle(x).zIndex==='-10'), timeline:document.getAnimations().some(x=>x.timeline&&x.timeline.constructor.name!=='DocumentTimeline')}}""")
    check("ambient layers present on Home",info['n']>=3,str(info['n']))
    check("ambient layers aria-hidden, pointer-events none, behind content",info['hidden'] and info['pe'] and info['behind'])
    check("scroll-linked drift uses a native scroll timeline (no JS listener)",info['timeline'])
    # clicks reach content through the layer
    ok=pg.evaluate("""()=>{const btn=[...document.querySelectorAll('a')].find(a=>/View all destinations|View partners|View training/.test(a.textContent)); if(!btn) return null; btn.scrollIntoView({block:'center',behavior:'instant'}); const r=btn.getBoundingClientRect(); const el=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return btn.contains(el)}""")
    check("buttons are clickable through the decorative layer",ok); c.close()
    # reduced motion
    c=ctxp(1440,900,reduce=True); pg=c.new_page(); pg.goto(B+"/",wait_until="networkidle"); pg.evaluate("window.scrollTo(0,1500)"); pg.wait_for_timeout(1200)
    n=pg.evaluate("document.getAnimations().filter(a=>a.playState==='running' && (a.effect?.target?.closest?.('.amb')||a.effect?.target?.closest?.('.plane-float'))).length")
    check("reduced motion: no ambient / plane animations",n==0,str(n))
    vis=pg.evaluate("(()=>{const i=document.querySelector('.plane-img'); const g=i?.closest('g[style]'); return g?getComputedStyle(g).opacity:null})()")
    check("reduced motion: plane still shown at rest",vis=="1",str(vis)); c.close()
    # plane: first visit flight then float; revisit settled; no overlap with text on mobile
    for (w,h,mob) in [(1440,900,False),(390,800,True),(820,1100,False)]:
        c=ctxp(w,h,mobile=mob); pg=c.new_page(); pg.goto(B+"/",wait_until="networkidle")
        y=pg.evaluate("document.querySelector('.plane-img').closest('svg').getBoundingClientRect().top+scrollY"); pg.evaluate(f"window.scrollTo(0,{y}-{h*0.4})"); pg.wait_for_timeout(9500)
        fl=pg.evaluate("document.querySelector('.plane-float')?.getAnimations().length")
        check(f"plane settles into CSS float ({w}px)",fl==1,str(fl))
        g=pg.evaluate("""()=>{const i=document.querySelector('.plane-img').getBoundingClientRect(); const texts=[...document.querySelectorAll('main section h2, main section p, main section a, main section button')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
          const hit=texts.filter(t=>!(i.right<t.left||i.left>t.right||i.bottom<t.top||i.top>t.bottom)).length; return {w:i.width,x:i.x,r:i.right,vw:innerWidth,hit}}""")
        check(f"plane smaller than before & inside the viewport ({w}px)",g['w']<=(86 if w>800 else 60) and g['r']<=g['vw']+2 and g['x']>=-2,str(g))
        check(f"plane at rest does not cover text/buttons ({w}px)",g['hit']==0,str(g['hit']))
        pg.reload(wait_until="networkidle"); pg.evaluate(f"window.scrollTo(0,{y}-{h*0.4})"); pg.wait_for_timeout(500)
        check(f"revisit: plane already at rest, no replay ({w}px)",pg.evaluate("!!document.querySelector('.plane-float')"))
        c.close()
    b.close()
print(sum(res),"/",len(res))
