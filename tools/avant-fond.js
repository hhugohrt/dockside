// Fond 16:9 : la photo entière, retournée, silhouette à gauche ; le dégradé rouge est prolongé à droite
const sharp=require(process.cwd()+'/devtech/node_modules/sharp'),S=process.argv[2];(async()=>{
const W=1920,H=1080,pw=1230,ph=H;const src=await sharp(S+'/../unsplash/silhouette.jpg').flop().extract({left:0,top:900,width:2800,height:Math.round(2800*ph/pw)}).resize(pw,ph).toBuffer();
// prolongement : reflet du bord, très flouté, qui s'assombrit vers la droite
const edge=await sharp(src).extract({left:pw-200,top:0,width:200,height:ph}).flop().resize(W-pw+260,ph,{fit:'fill'}).blur(60).toBuffer();
const strip=await sharp(src).extract({left:pw-40,top:0,width:40,height:ph}).resize(W-pw+260,ph,{fit:'fill'}).blur(50).toBuffer();
const dark=Buffer.from(`<svg width="${W-pw+260}" height="${ph}"><defs><linearGradient id="g"><stop offset=".2" stop-color="#14020a" stop-opacity="0"/><stop offset="1" stop-color="#14020a" stop-opacity=".55"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const right=await sharp(strip).composite([{input:dark}]).toBuffer();
const mask=Buffer.from(`<svg width="${pw}" height="${ph}"><defs><linearGradient id="g"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const left=await sharp(src).ensureAlpha().composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
const base=await sharp({create:{width:W,height:H,channels:3,background:'#5a0f20'}}).composite([{input:right,left:pw-260,top:0},{input:left,left:0,top:0}]).png().toBuffer();
// léger grain, pour éviter les bandes dans le dégradé
const n=Buffer.alloc(W*H*4);for(let i=0;i<W*H;i++){const v=Math.random()*255|0;n[i*4]=n[i*4+1]=n[i*4+2]=v;n[i*4+3]=9}
await sharp(base).composite([{input:n,raw:{width:W,height:H,channels:4},blend:'overlay'}]).jpeg({quality:94}).toFile(S+'/fond.jpg')})()
