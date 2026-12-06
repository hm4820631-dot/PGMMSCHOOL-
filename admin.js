/* admin.js
   Admin: Routine upload and Create login. */
/* ADMIN: routine upload and logins */
P.adminRoutine=()=>{$('m').innerHTML='<h2>Upload routine</h2><select id="ok"><option>Class routine</option><option>Exam routine</option></select>'+I('ot','Title')+'<input id="of" type="file">'+B('Upload','upRoutine()')};
async function upRoutine(){
 const f=$('of').files[0];if(!f)return alert('Choose a file');
 const p=Date.now()+'-'+f.name.replace(/[^\w.]/g,'_');
 const u=await S.storage.from('routines').upload(p,f);if(u.error)return alert(u.error.message);
 if(await Q(S.from('routines').insert({kind:$('ok').value,title:V('ot')||f.name,path:p})))alert('Uploaded')}
P.adminLogins=async()=>{
 await loadStu();if(!TL.length)TL=await Q(S.from('teachers').select('*').order('name'))||[];
 $('m').innerHTML=DL()+`<h2>Create login</h2><div class="card">Add the student or teacher first. Their login ID is their Student ID or Teacher ID. Assistant admins sign in with an email.</div><select id="lr" onchange="$('le').setAttribute('list',this.value=='teacher'?'dt':'dl')"><option>student</option><option>teacher</option>${me.main?'<option value="admin">admin (assistant admin)</option>':''}</select>`+LI('le','Student / Teacher ID or name (admin: email)','dl')+I('lp','Password (min 6)')+B('Create login','mkLogin()')};
async function mkLogin(){
 const role=$('lr').value;let e=V('le'),id='';
 if(role!='admin'){const rec=pk(role=='teacher'?TL:STU,e);if(!rec)return alert('Choose the '+role+' from the list (ID or name)');id=rec.id;e=id.toLowerCase()+'@pgmm.school'}
 const r=await S.rpc('create_login',{p_email:e,p_password:V('lp'),p_role:role});
 if(r.error)return alert('Error: '+r.error.message);
 alert('Login created. '+(id?'Login ID: '+id:'Email: '+e));$('le').value=$('lp').value=''}
