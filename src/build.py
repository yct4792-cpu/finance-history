"""Build the page. Run: python3 -I build.py
Writes ../artifact.html (single file for the private claude.ai page) and ../app/ (installable phone app, for hosting)."""
import json, pathlib
from PIL import Image, ImageDraw
src = pathlib.Path(__file__).resolve().parent
out = src.parent
content = "".join((src/n).read_text() for n in ("history.js", "fed.js", "system.js"))
html = (src/"template.html").read_text().replace("__LAND__", (src/"land.txt").read_text().strip()).replace("__CONTENT__", content)
(out/"artifact.html").write_text(html)
app = out/"app"; app.mkdir(exist_ok=True)

def icon(size, pad, name):
    s = 1024
    im = Image.new("RGB", (s, s), "#14532d"); d = ImageDraw.Draw(im)
    a = int(s*pad); w = s-2*a
    X = lambda f: a+int(w*f); Y = X
    gold = "#f5d77a"; white = "#fbf9f3"
    d.polygon([(X(.5), Y(.1)), (X(.93), Y(.34)), (X(.07), Y(.34))], fill=gold)
    d.rectangle([X(.12), Y(.37), X(.88), Y(.43)], fill=white)
    for f in (.17, .36, .55, .74):
        d.rectangle([X(f), Y(.46), X(f+.09), Y(.76)], fill=white)
    d.rectangle([X(.12), Y(.79), X(.88), Y(.85)], fill=white)
    d.rectangle([X(.07), Y(.87), X(.93), Y(.93)], fill=gold)
    im.resize((size, size), Image.LANCZOS).save(app/name)
icon(192, .08, "icon-192.png"); icon(512, .08, "icon-512.png"); icon(512, .18, "icon-maskable.png"); icon(180, .08, "apple-touch-icon.png")

(app/"manifest.webmanifest").write_text(json.dumps({"name": "金融全史 Finance History", "short_name": "金融全史", "start_url": "./", "scope": "./",
    "display": "standalone", "background_color": "#f7f6f1", "theme_color": "#f7f6f1",
    "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
              {"src": "icon-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False))
import hashlib
ver = hashlib.sha1(html.encode()).hexdigest()[:8]
(app/"sw.js").write_text('''const C="finance-%s",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("finance-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));});
''' % ver)
head = '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" href="icon-192.png">'
sw = '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'
(app/"index.html").write_text(html.replace("<!--PWA-->", head).replace("<!--SW-->", sw))
print("built", len(html.encode()))
