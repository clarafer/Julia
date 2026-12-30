self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.mode!=='navigate'||req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith(fetch(req).catch(()=>new Response(
  '<!doctype html><html lang="pt-PT"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Júlia</title><body style="background:#fff0d4;color:#192b43;text-align:center;padding:15vh 8%;font:18px system-ui"><h1>Júlia</h1><p>Precisas de ligação à internet para abrir a Júlia.</p><a href="" style="color:#ac321f">Tentar novamente</a></body></html>',
  {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))
})
