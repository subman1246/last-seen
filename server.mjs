import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import mum from './api/mum.mjs';
const root=new URL('./',import.meta.url);
try{process.loadEnvFile(fileURLToPath(new URL('.env.local',root)))}catch(e){if(e.code!=='ENOENT')console.warn('Check .env.local')}
const mime={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',webp:'image/webp'};
const port=Number(process.env.PORT)||4173;
createServer(async(req,res)=>{
 try{
 let path=new URL(req.url,'http://localhost').pathname;
 if(path==='/api/mum')return await mum(req,res);
 if(path==='/')path='/index.html';
 if(!/^\/(index\.html|style\.css|game\.js|assets\/[a-z]+\.webp)$/.test(path))throw Error();
 const file=new URL('.'+path,root);
 const bytes=await readFile(file);
 res.writeHead(200,{'Content-Type':mime[path.split('.').pop()],'X-Content-Type-Options':'nosniff','Content-Length':bytes.byteLength,'Cache-Control':'no-cache'});
 res.end(bytes)
 }catch{res.writeHead(404);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('First Yes at http://127.0.0.1:'+port+' · '+(process.env.GEMINI_API_KEY||process.env.AI_API_KEY?'AI configured':'Offline story')));
