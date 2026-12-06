/* utils.js
   Shared helpers, tabs list and global variables. Rarely needs changes. */
const S=supabase.createClient(SB_URL,SB_KEY);
const $=i=>document.getElementById(i);
const E=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const V=i=>$(i).value.trim(),N=i=>Number(V(i))||0;
const I=(id,p,t='text')=>`<input id="${id}" placeholder="${p}" type="${t}">`;
const B=(x,f)=>`<button onclick="${f}">${x}</button>`;
const T=(h,r)=>'<div class="t"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(y=>'<tr>'+y.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
const Q=async p=>{const r=await p;if(r.error){alert(r.error.message);return null}return r.data||[]};
const today=()=>new Date().toISOString().slice(0,10);
const SCH="Pransagar Girl's Model Mission (H.S)";
const loadStu=async()=>{if(!STU.length)STU=await Q(S.from('students').select('id,name,class,roll,monthly_fee').order('name'))||[]};
const OPT=a=>a.map(x=>`<option value="${E(x.id)} - ${E(x.name)}">`).join('');
const DL=()=>'<datalist id="dl">'+OPT(STU)+'</datalist><datalist id="dt">'+OPT(TL)+'</datalist>';
const LI=(id,p,l)=>`<input id="${id}" list="${l}" placeholder="${p}">`;
const pk=(a,v)=>{v=v.trim().toLowerCase();if(!v)return;const f=a.find(x=>(x.id+' - '+x.name).toLowerCase()==v||x.id.toLowerCase()==v||x.name.toLowerCase()==v);if(f)return f;const m=a.filter(x=>(x.id+' '+x.name).toLowerCase().includes(v));return m.length==1?m[0]:undefined};
const tabs={admin:['Home','Students','Teachers','Fees','Result','Routine','Logins'],teacher:['Home','Details','Salary','Attendance','Result','Students'],student:['Home','Details','Guardian','Fees','Result']};
let me=null,tab='Home',want='',LP='',SL=[],TL=[],STU=[],DUE=[],FS=null,FR=[],RL=[],SD=[],SDM='',RE=0;
const P={};
window.onafterprint=()=>document.body.classList.remove('pb');
function printBox(h){$('pb').innerHTML=h;document.body.classList.add('pb');window.print()}
