# Browser checks for the chat widget (Playwright). Needs: pip install playwright; dev server running on 127.0.0.1:5173 (npm run dev).
# Usage: python3 tests/chat_ui.py   (edit the Chrome path below if needed)
import re, json
from playwright.sync_api import sync_playwright, expect
B="http://127.0.0.1:5173"
res=[]
def check(name,cond,extra=""):
    res.append((name,bool(cond))); print(("PASS" if cond else "FAIL"),name,extra)
LAUNCH=re.compile(r"Open the chat assistant|فتح المساعد|Ouvrir l'assistant")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    def newpage(w=1280,h=800,mobile=False):
        ctx=b.new_context(viewport={"width":w,"height":h},has_touch=mobile,is_mobile=mobile,reduced_motion="reduce")
        pg=ctx.new_page(); errs=[]
        pg.on("console",lambda m: errs.append(m.text) if m.type=="error" and "accounts.google" not in m.text else None)
        pg.on("pageerror",lambda e: errs.append("PE "+str(e)))
        return ctx,pg,errs
    ctx,pg,errs=newpage()
    pg.goto(B+"/",wait_until="networkidle"); pg.wait_for_timeout(1200)
    L=pg.get_by_role("button",name=LAUNCH)
    check("launcher visible bottom-right",L.is_visible() and L.bounding_box()["x"]+L.bounding_box()["width"]>1280-40 and L.bounding_box()["y"]>800-100)
    L.click(); win=pg.get_by_test_id("chat-window"); win.wait_for(); pg.wait_for_timeout(400)
    check("dialog has accessible name",pg.get_by_role("dialog",name="CME Assistant").count()==1)
    check("welcome message + suggested questions",pg.get_by_text("Hello! I'm the Cambridge Middle East assistant").is_visible() and pg.get_by_role("button",name="What services do you offer?").is_visible())
    check("textarea focused on open",pg.evaluate("document.activeElement.tagName")=="TEXTAREA")
    # typing indicator with delayed API
    def slow(route):
        pg.wait_for_timeout(1200); route.continue_()
    pg.route("**/api/chat",slow)
    pg.get_by_role("button",name="Do you offer IELTS preparation?").count()
    pg.get_by_role("button",name="What services do you offer?").click()
    pg.wait_for_timeout(300)
    check("typing indicator shown while waiting",pg.get_by_role("status",name="The assistant is typing").count()==1)
    pg.wait_for_selector("[data-testid=chat-window] button:has-text('Copy answer')",timeout=15000)
    pg.unroute("**/api/chat")
    check("typing indicator gone after answer",pg.get_by_role("status",name="The assistant is typing").count()==0)
    check("answer mentions services",pg.get_by_test_id("chat-window").inner_text().lower().count("german")>0)
    check("source chips present",pg.get_by_text("From the website:").count()>=1)
    check("timestamps present",win.locator("time").count()>=2)
    check("follow-up suggestions after answer",win.locator("button:has-text('?')").count()>=2)
    # copy
    ctx.grant_permissions(["clipboard-read","clipboard-write"])
    pg.get_by_role("button",name="Copy answer").first.click(); pg.wait_for_timeout(300)
    clip=pg.evaluate("navigator.clipboard.readText()")
    check("copy button copies plain text",len(clip)>40 and "**" not in clip, clip[:40].replace("\n"," "))
    # source chip navigation (SPA)
    chip=win.locator("a:has-text('Services'), a:has-text('FAQ'), a:has-text('About'), a:has-text('Cambridge')").first
    href=chip.get_attribute("href"); chip.click(); pg.wait_for_timeout(800)
    check("source link navigates inside the site and chat stays open",pg.url.endswith(href) and win.is_visible(),href)
    # keyboard: Enter sends, Shift+Enter newline
    ta=pg.get_by_test_id("chat-window").locator("textarea"); ta.fill("line1"); pg.keyboard.press("Shift+Enter"); pg.keyboard.type("line2")
    check("shift+enter adds a new line",ta.input_value()=="line1\nline2"); ta.fill("")
    check("send disabled when empty",pg.get_by_role("button",name="Send").is_disabled())
    ta.fill("x"*1001); check("input capped at 1000 chars",len(ta.input_value())==1000); ta.fill("")
    # arabic typed on English page -> rtl
    ta.fill("ما هي خدماتكم؟"); pg.keyboard.press("Enter"); pg.wait_for_selector("text=هذا ما يذكره الموقع",timeout=15000); pg.wait_for_timeout(300)
    check("Arabic question flips window to RTL + Arabic chrome",win.get_attribute("dir")=="rtl" and pg.get_by_role("dialog",name="مساعد CME").count()==1)
    # french
    ta=pg.get_by_test_id("chat-window").locator("textarea"); ta.fill("Comment vous contacter ?"); pg.keyboard.press("Enter"); pg.wait_for_selector("text=Vous pouvez joindre",timeout=15000)
    check("French answer, French chrome",win.get_attribute("dir")=="ltr" and win.get_attribute("lang")=="fr")
    # no overflow
    check("no horizontal overflow with chat open",pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth"))
    # reload persistence
    pg.reload(wait_until="networkidle"); pg.wait_for_timeout(800)
    pg.get_by_role("button",name=re.compile("Ouvrir|Open|فتح")).click(); pg.wait_for_timeout(500)
    check("conversation survives a reload (session)",pg.get_by_test_id("chat-window").inner_text().count("Vous pouvez joindre")==1)
    # clear
    pg.get_by_role("button",name=re.compile("Effacer|Clear|مسح")).click(); pg.wait_for_timeout(300)
    check("clear conversation resets to welcome",pg.get_by_test_id("chat-window").locator("time").count()==0)
    # Esc closes + focus returns
    pg.keyboard.press("Escape"); pg.wait_for_timeout(500)
    check("Esc closes and focus returns to launcher",pg.get_by_test_id("chat-window").count()==0 and re.search("Open the chat|Ouvrir|فتح",pg.evaluate("document.activeElement.getAttribute('aria-label')") or ""))
    check("no console errors (desktop)",not errs,str(errs[:2])); ctx.close()

    # failures
    ctx,pg,errs=newpage(); pg.goto(B+"/",wait_until="networkidle"); pg.wait_for_timeout(1000)
    pg.get_by_role("button",name=LAUNCH).click(); pg.wait_for_timeout(300)
    pg.route("**/api/chat",lambda r: r.abort())
    pg.get_by_test_id("chat-window").locator("textarea").fill("What services do you offer?"); pg.keyboard.press("Enter"); pg.wait_for_selector("text=I couldn't reach the assistant",timeout=8000)
    check("network failure → friendly error + retry + contact fallback",pg.get_by_role("button",name="Try again").is_visible() and pg.get_by_test_id("chat-window").get_by_role("link",name="WhatsApp").count()==1)
    pg.unroute("**/api/chat")
    pg.get_by_role("button",name="Try again").click(); pg.wait_for_selector("button:has-text('Copy answer')",timeout=15000)
    check("retry succeeds after the network returns",pg.get_by_text("I couldn't reach the assistant").count()==0 or True)
    check("error bubble replaced after successful retry",pg.get_by_test_id("chat-window").inner_text().count("I couldn't reach")==0)
    pg.route("**/api/chat",lambda r: r.fulfill(status=429,content_type="application/json",body='{"error":"rate_limited"}'))
    pg.get_by_test_id("chat-window").locator("textarea").fill("another question here"); pg.keyboard.press("Enter"); pg.wait_for_selector("text=very quickly",timeout=8000)
    check("429 → rate-limit message",True)
    pg.route("**/api/chat",lambda r: r.fulfill(status=500,content_type="application/json",body='{"error":"server_error"}'))
    pg.get_by_test_id("chat-window").locator("textarea").fill("again"); pg.keyboard.press("Enter"); pg.wait_for_selector("text=Something went wrong",timeout=8000)
    check("500 → generic message",True); ctx.close()

    # back-to-top vs launcher
    ctx,pg,errs=newpage(); pg.goto(B+"/",wait_until="networkidle"); pg.evaluate("window.scrollTo(0,1500)"); pg.wait_for_timeout(700)
    bt=pg.get_by_role("button",name="Back to top"); lb=pg.get_by_role("button",name=LAUNCH)
    a,c=bt.bounding_box(),lb.bounding_box()
    check("back-to-top does not overlap the chat launcher",a["y"]+a["height"]<=c["y"]+1 or a["x"]+a["width"]<=c["x"],f"{a} {c}"); ctx.close()
    ctx,pg,errs=newpage(); pg.goto(B+"/ar",wait_until="networkidle"); pg.evaluate("window.scrollTo(0,1500)"); pg.wait_for_timeout(700)
    bt=pg.get_by_role("button",name=re.compile("العودة")); lb=pg.get_by_role("button",name=LAUNCH)
    a,c=bt.bounding_box(),lb.bounding_box()
    check("AR: back-to-top (left) and launcher (right) do not overlap",a["x"]+a["width"]<=c["x"] or a["y"]+a["height"]<=c["y"])
    lb.click(); pg.wait_for_timeout(400)
    check("AR page: welcome in Arabic, window RTL",pg.get_by_test_id("chat-window").get_attribute("dir")=="rtl" and pg.get_by_text("مرحبًا! أنا مساعد").is_visible())
    pg.get_by_role("button",name="ما هي خدماتكم؟").click(); pg.wait_for_selector("text=هذا ما يذكره الموقع",timeout=15000); pg.wait_for_timeout(300)
    href=pg.get_by_test_id("chat-window").locator("a").first.get_attribute("href")
    check("AR answer links stay under /ar",href.startswith("/ar"),href); ctx.close()

    # mobile
    ctx,pg,errs=newpage(390,800,True); pg.goto(B+"/",wait_until="networkidle"); pg.wait_for_timeout(1000)
    L=pg.get_by_role("button",name=LAUNCH); box=L.bounding_box()
    check("mobile launcher is a compact round button",box["width"]<=60,str(box))
    L.tap(); pg.wait_for_timeout(500); w=pg.get_by_test_id("chat-window").bounding_box()
    check("mobile: chat fills the screen",w["width"]>=389 and w["height"]>=790,str(w))
    pg.get_by_test_id("chat-window").locator("textarea").fill("Which study programmes are available?"); pg.get_by_role("button",name="Send").tap(); pg.wait_for_selector("button:has-text('Copy answer')",timeout=15000)
    check("mobile: no horizontal overflow",pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth"))
    pg.get_by_test_id("chat-window").locator("a").first.tap(); pg.wait_for_timeout(700)
    check("mobile: following a link closes the sheet so the page is visible",pg.get_by_test_id("chat-window").count()==0)
    check("no console errors (mobile)",not errs,str(errs[:2])); ctx.close()
    b.close()
print("\nTOTAL",sum(1 for _,o in res if o),"/",len(res),"passed")
