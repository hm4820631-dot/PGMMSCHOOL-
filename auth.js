/* auth.js
   Home page, sign-in pages, login check and the top tab bar. */
/* LOGIN PAGE (ID or email + password) */
function home(){
 document.body.classList.add('lo');
 $('nav').innerHTML='';
 $('m').innerHTML='<div class="lcard"><h2 style="margin-top:14px">Login</h2>'+I('em','Your ID (admin: email)')+I('pw','Password','password')+B('Login','signIn()')+'</div>';
 $('em').setAttribute('autocapitalize','none');$('em').setAttribute('autocomplete','username');
 $('pw').onkeydown=e=>{if(e.key=='Enter')signIn()}}
async function signIn(){
 let u=V('em').toLowerCase();if(!u.includes('@'))u+='@pgmm.school';
 const r=await S.auth.signInWithPassword({email:u,password:$('pw').value});
 if(r.error)return alert(r.error.message=='Invalid login credentials'?'Wrong ID or password':r.error.message);
 init()}
async function init(){
 const{data:{session}}=await S.auth.getSession();
 if(!session){me=null;return home()}
 const em=session.user.email.toLowerCase();me=null;
 const a=await Q(S.from('admins').select('email,is_main'));
 const ad=(a||[]).find(x=>x.email.toLowerCase()==em);
 if(ad)me={role:'admin',main:ad.is_main};
 else{
  const loc=em.endsWith('@pgmm.school')?em.split('@')[0]:'';
  const t=await Q(loc?S.from('teachers').select('*').ilike('id',loc):S.from('teachers').select('*').eq('email',em));
  if(t&&t[0])me={role:'teacher',row:t[0]};
  else{const u=await Q(loc?S.from('students').select('*').ilike('id',loc):S.from('students').select('*').eq('email',em));if(u&&u[0])me={role:'student',row:u[0]}}
 }
 if(!me){alert('This account is not linked to any admin, teacher or student record.');await S.auth.signOut();return home()}
 if(want&&want!=me.role)alert('This is a '+me.role+' account. Opening the '+me.role+' area.');
 want='';tab='Home';show()}
function show(){
 document.body.classList.remove('pb','lo');
 $('nav').innerHTML=tabs[me.role].map(t=>`<button class="${t==tab?'on':''}" onclick="tab='${t}';show()">${t}</button>`).join('')+'<button onclick="S.auth.signOut().then(init)">Sign out</button>';
 (P[me.role+tab]||P[tab]||(()=>{$('m').innerHTML='<p>This section is not available. A file may be missing.</p>'}))()}
