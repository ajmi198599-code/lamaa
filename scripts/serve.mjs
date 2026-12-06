import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const files={'/':'index.html','/index.html':'index.html','/src/styles.css':'src/styles.css','/src/app.mjs':'src/app.mjs','/src/config.mjs':'src/config.mjs','/src/booking.mjs':'src/booking.mjs','/src/i18n.mjs':'src/i18n.mjs'};
createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;const file=Object.hasOwn(files,path)?files[path]:null;if(!file){res.writeHead(404);return res.end('Not found')}try{const type=file.endsWith('.css')?'text/css':file.endsWith('.mjs')?'text/javascript':'text/html';res.writeHead(200,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(await readFile(new URL(file,root)))}catch{res.writeHead(500);res.end('Server error')}}).listen(4173,'127.0.0.1',()=>console.log('http://localhost:4173'));
