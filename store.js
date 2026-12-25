// 이 기기에만 저장하는 저장소. 앱 화면 코드(index.html)는 이 파일을 통해 읽고 쓴다.
{
const KEY='planner-v1',L={}
const FIRST={terms:{t1:{start:'2027-03-02',end:''}},events:{
enroll:{title:'대학원 등록',start:'2027-02-10',end:'2027-02-12',time:'',endTime:'17:00',kind:0,place:'',memo:'2월 12일 오후 5시까지 등록을 마쳐야 해요.'},
ceremony:{title:'입학식과 오리엔테이션',start:'2027-02-20',end:'',time:'',endTime:'',kind:0,place:'',memo:''},
opening:{title:'1학기 개강',start:'2027-03-02',end:'',time:'',endTime:'',kind:0,place:'',memo:''}}}
const load=()=>{const s=localStorage.getItem(KEY);return s===null?structuredClone(FIRST):JSON.parse(s)}
const fire=c=>L[c]?.({docs:Object.entries(load()[c]||{}).map(([id,v])=>({id,data:()=>v})),metadata:{fromCache:false}})
const change=(p,f)=>{const[c,id]=p.split('/'),s=load();s[c]??={};f(s[c],id);try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){throw{code:'quota_exceeded'}}fire(c)}
const db={collection:c=>({onSnapshot(f,err){L[c]=f;setTimeout(()=>{try{fire(c)}catch(e){err(e)}})}}),
doc:p=>({set:async v=>change(p,(o,i)=>{o[i]=v}),update:async v=>change(p,(o,i)=>{if(!o[i])throw{code:'invalid_argument'};o[i]={...o[i],...v}}),delete:async()=>change(p,(o,i)=>{delete o[i]})})}
const downloads={async save({filename,data}){const type=filename.endsWith('.ics')?'text/calendar':'application/json',file=new File([data],filename,{type})
if(/iPhone|iPad/.test(navigator.userAgent)&&navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')throw{code:'declined'}}
const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}}
window.claude={use:async n=>({db,downloads})[n]||null}
addEventListener('storage',e=>{if(e.key===KEY)Object.keys(L).forEach(fire)})
navigator.storage?.persist?.().catch(()=>{})
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})
}
