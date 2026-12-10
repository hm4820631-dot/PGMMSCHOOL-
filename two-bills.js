async function printBill(i){
 const x=FR[i];
 if(!x.received)return alert('No payment received for '+x.month+' yet. Use Pay first.');
 const g=(await Q(S.from('guardians').select('*').eq('student_id',FS.id)))?.[0]||{};
 const rec=x.receipt_no||'R'+Date.now().toString().slice(-8);
 const o={title:'FEE RECEIPT',rcpt:rec,date:x.paid_on||today(),amt:x.received,who:'Received by (school)',rows:[
  ['Student',E(FS.name)+' ('+E(FS.id)+')'],['Class / Roll',E(FS.class)+' / '+E(FS.roll)],
  ['Guardian',E(g.name||'-')],['Guardian phone',E(g.phone||'-')],
  ['Month',E(x.month)],['Amount (fee)',x.amount_due],
  ['Total payment',x.received],['Due this month',x.amount_due-x.received]]};
 printBox(twin(o,'Guardian','School'))}

function addPrintButtons(){
 document.querySelectorAll('button[onclick^="pay("]').forEach(b=>{
  if(b.dataset.pb)return;
  b.dataset.pb='1';
  const n=b.getAttribute('onclick').match(/pay\((\d+)\)/)[1];
  const p=document.createElement('button');
  p.className='s';
  p.textContent='Print bill';
  p.style.cssText='background:#c9a227;color:#0a1f44';
  p.setAttribute('onclick','printBill('+n+')');
  b.after(p);
 });
}
new MutationObserver(addPrintButtons).observe(document.body,{childList:true,subtree:true});
addPrintButtons();
