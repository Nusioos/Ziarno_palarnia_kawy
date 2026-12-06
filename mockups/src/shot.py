from playwright.sync_api import sync_playwright
import os
pages=["index","menu","menu-modal","o-nas","kontakt"]
out="/home/claude/ziarno/mockupy"
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,suf in((1440,"desktop"),(390,"mobile")):
        pg=b.new_page(viewport={"width":w,"height":900})
        for n in pages:
            if n=="menu-modal" and suf=="mobile": pass
            pg.goto("file:///home/claude/ziarno/mockupy/src/"+n+".html")
            pg.screenshot(path=f"{out}/{n}-{suf}.png",full_page=True)
    b.close()
