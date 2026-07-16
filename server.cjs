const http=require('http'),fs=require('fs'),path=require('path');
const ROOT='/Users/admin/Documents/LOW_TICKET/manifestacao';
http.createServer((req,res)=>{
  let p=decodeURIComponent((req.url||'/').split('?')[0]);
  if(p==='/')p='/index.html';
  const f=path.join(ROOT,p);
  fs.readFile(f,(e,data)=>{
    if(e){res.writeHead(404);res.end('404');return;}
    const ext=path.extname(f);
    const ct={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.json':'application/json'}[ext]||'text/plain';
    res.writeHead(200,{'Content-Type':ct});
    res.end(data);
  });
}).listen(5599,()=>console.log('manifestacao up on http://localhost:5599'));
