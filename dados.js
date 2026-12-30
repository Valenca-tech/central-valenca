// Guarda tudo no próprio navegador. Quando o servidor existir, só este arquivo muda.
{
const CH='central-valenca-v1',COL=['contatos','posts','numeros','config'],ouv=[];
let S={};
const ler=()=>{try{const v=JSON.parse(localStorage.getItem(CH)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
const foto=c=>({docs:Object.keys(S).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.slice(c.length+1),data:()=>({...S[k]})}))});
const avisar=c=>ouv.filter(o=>!c||o[0]===c).forEach(o=>o[1](foto(o[0])));
const mudar=(c,f)=>{const n={...ler()};f(n);localStorage.setItem(CH,JSON.stringify(n));S=n;avisar(c)};
let ok=true;try{localStorage.setItem(CH+'-teste','1');localStorage.removeItem(CH+'-teste')}catch{ok=false}
if(ok){S=ler();
window.dados={
 collection:c=>({onSnapshot:f=>{ouv.push([c,f]);f(foto(c))}}),
 doc:p=>{const c=p.split('/')[0];return{set:async v=>mudar(c,n=>{n[p]=v}),update:async v=>mudar(c,n=>{n[p]={...n[p],...v}}),delete:async()=>mudar(c,n=>{delete n[p]})}},
 exportar:()=>JSON.stringify({app:CH,em:new Date().toISOString(),dados:S},null,1),
 importar:t=>{const j=JSON.parse(t);if(j.app!==CH||!j.dados||typeof j.dados!=='object')throw Error('arquivo');const E=Object.entries(j.dados).filter(([k,v])=>COL.includes(k.split('/')[0])&&k.split('/').length===2&&v&&typeof v==='object');mudar(null,n=>{for(const[k,v]of E)n[k]=v});return E.length}};
addEventListener('storage',e=>{if(e.key===CH){S=ler();avisar()}});
navigator.storage?.persist?.().catch(()=>{});
}}
