import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {readFileSync} from 'node:fs'
const api={name:'seoul-rest-api',configureServer(server){server.middlewares.use('/api',(req,res)=>{const key=req.url.split('?')[0].replace(/^\//,'');const db=JSON.parse(readFileSync(new URL('./db.json',import.meta.url),'utf8'));res.setHeader('Content-Type','application/json');if(req.method!=='GET'||!Object.hasOwn(db,key)){res.statusCode=404;res.end(JSON.stringify({error:'Not found'}));return}res.end(JSON.stringify(db[key]))})}}
export default defineConfig({plugins:[react(),api]})
