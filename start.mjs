import fs from 'node:fs'
import crypto from 'node:crypto'
import zlib from 'node:zlib'
const b=fs.readFileSync('app.bin')
const d=crypto.createDecipheriv('aes-256-gcm',Buffer.from(process.env.APP_KEY,'hex'),b.subarray(0,12))
d.setAuthTag(b.subarray(12,28))
const files=JSON.parse(zlib.gunzipSync(Buffer.concat([d.update(b.subarray(28)),d.final()])))
fs.mkdirSync('public',{recursive:true})
for(let [f,v] of Object.entries(files))fs.writeFileSync(f==='server.mjs'?f:'public/'+f,Buffer.from(v,'base64'))
await import('./server.mjs')
