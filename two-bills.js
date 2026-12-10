alert('two-bills loaded');
function printReceipt(r) {
  const bill = (copy) => `
    <div class="bill">
      <div class="head"><img src="logo.png" height="60">
        <div><h2>Pransagar Girl's Model Mission (H.S)</h2>
        <small>P.G.M.M · Estd. 2024 · Pransagar, Gangarampur, Dakshin Dinajpur, 733140</small></div></div>
      <h3>FEE RECEIPT <small>${copy} copy</small></h3>
      <p>Receipt No: <b>${r.no}</b> &nbsp; Date: <b>${r.date}</b></p>
      <table>
        <tr><td>Student</td><td>${r.name} (${r.id})</td></tr>
        <tr><td>Class</td><td>${r.cls}</td></tr>
        <tr><td>Month</td><td>${r.month}</td></tr>
        <tr><td>Fee for the month</td><td>${r.fee}</td></tr>
        <tr><td>Paid now</td><td>${r.paidNow}</td></tr>
        <tr><td>Total paid</td><td>${r.totalPaid}</td></tr>
        <tr><td>Balance due</td><td>${r.balance}</td></tr>
      </table>
      <div class="sign"><span>Received by</span><span>Authorised signature</span></div>
    </div>`;
  const w = window.open('', '_blank');
  w.document.write(`<html><head><style>
    @page { size: A4; margin: 0; }
    body { margin: 0; font-family: Arial, sans-serif; }
    .bill { height: 148mm; width: 210mm; box-sizing: border-box;
            padding: 10mm 14mm; border: 1px solid #c8a84b;
            break-inside: avoid; page-break-inside: avoid; overflow: hidden; }
    .bill:first-child { border-bottom: 2px dashed #888; }
    .head { display: flex; gap: 12px; align-items: center; }
    h2 { margin: 0; font-size: 18px; } h3 { text-align: center; margin: 8px 0; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    td { border: 1px solid #c8a84b; padding: 5px 8px; }
    td:first-child { background: #faf1d6; font-weight: bold; width: 40%; }
    .sign { display: flex; justify-content: space-between; margin-top: 28px; font-size: 12px; }
  </style></head><body>${bill('Guardian')}${bill('School')}</body></html>`);
  w.document.close();
  w.onload = () => { w.focus(); w.print(); };
}
