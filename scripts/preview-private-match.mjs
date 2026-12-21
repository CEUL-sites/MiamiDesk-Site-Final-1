import {createServer} from "vite";
import {fileURLToPath} from "node:url";
import {directory, examples, referralEvidence, searchExamples} from "./private-match-fixtures.mjs";

const root=fileURLToPath(new URL("../",import.meta.url));
const epoch=Date.now();
const records=examples(epoch);
const evidence=referralEvidence(epoch);
const server = await createServer({root,server:{host:"127.0.0.1",port:5237,strictPort:true,headers:{
 "Content-Security-Policy":"connect-src 'self' ws://127.0.0.1:5237; form-action 'self'; frame-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:;"
}},plugins:[{name:"mock-private-preview",configureServer(server){
 server.middlewares.use(async(req,res,next)=>{
   if(req.method==="GET"&&!req.url.startsWith("/.netlify/"))return next();
   res.setHeader("content-type","application/json");
   res.setHeader("cache-control","private, no-store");
   if(req.url==="/.netlify/functions/agent-inventory" && req.method==="POST"){
     let input="";
     try {
       for await(const chunk of req){input+=chunk;if(input.length>4096)throw new Error();}
       const query=JSON.parse(input);
       const now=Date.now();
       if(query.view==="confirm"){
         const recordsNow=directory(records,evidence,now,query.confirmed===true);
         return res.end(JSON.stringify({simulated:true,accepted:recordsNow.some(r=>r.ref===query.ref)}));
       }
       const matches=query.view==="referral"?directory(records,evidence,now,query.confirmed===true):searchExamples(query,records,now);
       return res.end(JSON.stringify({simulated:true,matches}));
     }catch{res.statusCode=400;return res.end("{}");}
   }
   req.resume();
   if(req.url==="/"||req.url.startsWith("/.netlify/functions/lead-")) res.end(JSON.stringify({accepted:true,preview:true}));
   else {res.statusCode=404;res.end("{}");}
 });
},transformIndexHtml(html){return html.replace("</body>", '<style>.match-head:before,.match-done:before{display:block;color:#734b16;font-size:12px;margin-bottom:8px;content:"PREVIEW · SIMULACIÓN · NO DATA SENT"}</style></body>')}}]});
await server.listen();server.printUrls();
