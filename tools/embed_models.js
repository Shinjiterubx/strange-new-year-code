// Beágyazza a models/*.glb fájlokat az index.html-be (MDLI + MDLZ sorok).
// Használat a repó gyökeréből:  node tools/embed_models.js
// Csak a POSITION adatot és az anyagszíneket viszi át; a normálokat a játék számolja (flat shading).
// A játékban: GM("név") / MM("név") — a név a fájlnév "ps1_" előtag és ".glb" nélkül.
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const root=path.join(__dirname,'..');const dir=path.join(root,'models'),html=path.join(root,'index.html');
function mul(a,b){const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;}
function trs(n){if(n.matrix)return n.matrix;const t=n.translation||[0,0,0],q=n.rotation||[0,0,0,1],s=n.scale||[1,1,1];const[x,y,z,w]=q;
return[(1-2*(y*y+z*z))*s[0],(2*(x*y+z*w))*s[0],(2*(x*z-y*w))*s[0],0,(2*(x*y-z*w))*s[1],(1-2*(x*x+z*z))*s[1],(2*(y*z+x*w))*s[1],0,(2*(x*z+y*w))*s[2],(2*(y*z-x*w))*s[2],(1-2*(x*x+y*y))*s[2],0,t[0],t[1],t[2],1];}
const det=W=>W[0]*(W[5]*W[10]-W[6]*W[9])-W[4]*(W[1]*W[10]-W[2]*W[9])+W[8]*(W[1]*W[6]-W[2]*W[5]);
const CT={5126:[4,'readFloatLE'],5123:[2,'readUInt16LE'],5125:[4,'readUInt32LE'],5121:[1,'readUInt8']};
const idx={},chunks=[];let off=0;
const srgb=v=>Math.round(255*Math.min(1,Math.pow(Math.max(0,v),1/2.2)));
const Q=4095; // 12-bit-ish quantization over bbox (max model 3.7m -> ~1mm)
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.glb')).sort()){
 const b=fs.readFileSync(path.join(dir,f));const jl=b.readUInt32LE(12);const j=JSON.parse(b.slice(20,20+jl).toString());const bin=b.slice(20+jl+8);
 const rd=(ai)=>{const a=j.accessors[ai],bv=j.bufferViews[a.bufferView];const [sz,fn]=CT[a.componentType];const nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type];const st=bv.byteStride||sz*nc;const o=(bv.byteOffset||0)+(a.byteOffset||0);const r=[];for(let i=0;i<a.count;i++){const e=[];for(let c=0;c<nc;c++)e.push(bin[fn](o+i*st+c*sz));r.push(e);}return r;};
 const mats=(j.materials||[]).map(m=>{const c=(m.pbrMetallicRoughness||{}).baseColorFactor||[1,1,1,1];const e=m.emissiveFactor||[0,0,0];const em=e.some(x=>x>0.01);return {c:c.slice(0,3).map(srgb),e:em?1:0,a:(m.alphaMode==='BLEND'||c[3]<0.99)?1:0,n:m.name||''};});
 if(!mats.length)mats.push({c:[255,255,255],e:0,a:0,n:''});
 const T=[],parts=[];// triangles: [[p,p,p],mat]
 function walk(ni,W0){const n=j.nodes[ni];const W=mul(W0,trs(n));const flip=det(W)<0;
  if(n.mesh!=null){const t0=T.length;for(const p of j.meshes[n.mesh].primitives){if(p.mode!=null&&p.mode!==4)continue;const pos=rd(p.attributes.POSITION).map(([x,y,z])=>[W[0]*x+W[4]*y+W[8]*z+W[12],W[1]*x+W[5]*y+W[9]*z+W[13],W[2]*x+W[6]*y+W[10]*z+W[14]]);const mi=p.material!=null?p.material:0;
   const ind=p.indices!=null?rd(p.indices).map(e=>e[0]):pos.map((_,i)=>i);
   for(let k=0;k<ind.length;k+=3){const a=pos[ind[k]],bb=pos[ind[k+1]],c=pos[ind[k+2]];T.push([flip?[a,c,bb]:[a,bb,c],mi]);}}
   if(T.length>t0)parts.push([n.name||'',t0,T.length-t0]);}
  for(const c of n.children||[])walk(c,W);}
 const ID=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];for(const r of j.scenes[j.scene||0].nodes)walk(r,ID);
 const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const [tr] of T)for(const p of tr)for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],p[i]);mx[i]=Math.max(mx[i],p[i]);}
 const ext=Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]);const qs=ext/Q;
 const vmap=new Map(),V=[],I=[];let dropped=0;const tm=[];
 for(const [tr,mi] of T){const ids=tr.map(p=>{const q=p.map((v,i)=>Math.round((v-mn[i])/qs));const k=q.join(',')+'|'+mi;let id=vmap.get(k);if(id==null){id=V.length;vmap.set(k,id);V.push([q,mi]);}return id;});
  I.push(...ids);}
 const nv=V.length,nt=I.length/3;if(nv>65535)throw f;
 // planar: x,y,z as uint16 delta, mat uint8, indices high-water-mark coded as uint16 (hw - idx)
 const pb=Buffer.alloc(nv*6);for(let c=0;c<3;c++){let prev=0;for(let i=0;i<nv;i++){const v=V[i][0][c];pb.writeUInt16LE((v-prev+65536)&65535,(c*nv+i)*2);prev=v;}}
 const mb=Buffer.alloc(nv);V.forEach((v,i)=>mb[i]=v[1]);
 const ib=Buffer.alloc(nt*6);let hw=0;I.forEach((k,i)=>{ib.writeUInt16LE(hw-k,i*2);if(k===hw)hw++;});
 // note: k===hw means new vertex (code 0); vertices are emitted in first-use order so k<=hw always
 const buf=Buffer.concat([pb,mb,ib]);
 const key=f.replace(/^ps1_/,'').replace(/\.glb$/,'');
 idx[key]={o:off,v:nv,t:nt,b:[...mn.map(q=>+q.toFixed(4)),+qs.toPrecision(6)],m:mats.map(m=>[...m.c,m.e|(m.a<<1)]),n:mats.map(m=>m.n),p:parts.map(p=>p.join(':'))};
 chunks.push(buf);off+=buf.length;
}
const all=Buffer.concat(chunks);const z=zlib.deflateRawSync(all,{level:9});
let h=fs.readFileSync(html,'utf8');const nl=h.includes('\r\n')?'\r\n':'\n';
const a=h.indexOf('const MDLI='),b=h.indexOf('const MDLZ="');if(a<0||b<0)throw new Error('MDLI/MDLZ nem található az index.html-ben');
const e=h.indexOf('";',b)+2;h=h.slice(0,a)+'const MDLI='+JSON.stringify(idx)+';'+nl+'const MDLZ="'+z.toString('base64')+'";'+h.slice(e);
fs.writeFileSync(html,h);
console.log(Object.keys(idx).length+' modell beágyazva: '+Object.keys(idx).join(', '));console.log('nyers '+all.length+' B, tömörítve '+z.length+' B');
