import { useState, useRef } from "react";

/* ─── STYLES ─────────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Syne',sans-serif;background:#080d0a;}

.app{min-height:100vh;background:#080d0a;color:#deeae2;padding:28px 16px 80px;position:relative;overflow-x:hidden;}
.glow1{position:fixed;top:-180px;left:-180px;width:560px;height:560px;background:radial-gradient(circle,rgba(0,210,90,.08),transparent 70%);pointer-events:none;z-index:0;}
.glow2{position:fixed;bottom:-140px;right:-140px;width:480px;height:480px;background:radial-gradient(circle,rgba(30,130,255,.06),transparent 70%);pointer-events:none;z-index:0;}

.tabs{display:flex;gap:8px;max-width:1060px;margin:0 auto 32px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:6px;}
.tab{flex:1;padding:10px 6px;border:none;border-radius:10px;background:transparent;color:#6b8070;font-family:'Syne',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;letter-spacing:.3px;}
.tab.active{background:rgba(0,210,90,.14);color:#00d25a;border:1px solid rgba(0,210,90,.25);}
.tab:hover:not(.active){color:#b0c4ba;}

.header{text-align:center;margin-bottom:40px;}
.badge{display:inline-block;background:rgba(0,210,90,.1);border:1px solid rgba(0,210,90,.25);color:#00d25a;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:3px;padding:5px 14px;border-radius:100px;margin-bottom:16px;text-transform:uppercase;}
h1{font-size:clamp(26px,5.5vw,48px);font-weight:800;line-height:1.1;letter-spacing:-1px;}
h1 span{color:#00d25a;}
.sub{margin-top:8px;color:#4e6659;font-family:'DM Mono',monospace;font-size:12px;letter-spacing:1px;}

.wrap{max-width:1060px;margin:0 auto;position:relative;z-index:1;}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.full{grid-column:1/-1;}
@media(max-width:700px){.grid2{grid-template-columns:1fr;}}

.card{background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:18px;padding:24px;backdrop-filter:blur(8px);}
.card.green{background:rgba(0,210,90,.04);border-color:rgba(0,210,90,.18);}
.ctitle{font-size:10px;font-family:'DM Mono',monospace;letter-spacing:3px;text-transform:uppercase;color:#00d25a;margin-bottom:20px;display:flex;align-items:center;gap:8px;}
.ctitle.blue-t{color:#74c0fc;}
.ctitle::after{content:'';flex:1;height:1px;background:rgba(0,210,90,.18);}
.ctitle.blue-t::after{background:rgba(116,192,252,.18);}

.field{margin-bottom:16px;}
label{display:block;font-size:11px;font-family:'DM Mono',monospace;color:#4e6659;margin-bottom:6px;letter-spacing:1px;}
input,select{width:100%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:10px;padding:11px 14px;color:#deeae2;font-family:'DM Mono',monospace;font-size:14px;outline:none;transition:border-color .2s,background .2s;}
input:focus,select:focus{border-color:rgba(0,210,90,.45);background:rgba(0,210,90,.04);}
select option{background:#111a14;}
.pfx{position:relative;}
.pfx-label{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-family:'DM Mono',monospace;font-size:11px;color:#00d25a;pointer-events:none;}
.pfx input{padding-left:44px;}

.trow{display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.05);}
.trow:last-child{border-bottom:none;}
.tlabel{font-size:13px;color:#a0baa8;}
.tog{width:40px;height:21px;background:rgba(255,255,255,.09);border-radius:100px;position:relative;cursor:pointer;transition:background .2s;border:none;outline:none;flex-shrink:0;}
.tog.on{background:#00d25a;}
.tog::after{content:'';position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;background:#fff;border-radius:50%;transition:left .2s;box-shadow:0 1px 4px rgba(0,0,0,.3);}
.tog.on::after{left:21.5px;}

.btn{width:100%;padding:14px;background:#00d25a;color:#060d08;border:none;border-radius:11px;font-family:'Syne',sans-serif;font-weight:700;font-size:14px;letter-spacing:.5px;cursor:pointer;margin-top:6px;transition:opacity .2s,transform .1s;}
.btn:hover{opacity:.88;}
.btn:active{transform:scale(.98);}
.btn.sec{background:rgba(255,255,255,.07);color:#deeae2;border:1px solid rgba(255,255,255,.1);}
.btn.sec:hover{background:rgba(255,255,255,.1);}
.btn-row{display:flex;gap:10px;margin-top:10px;}
.btn-row .btn{margin-top:0;}

.brow{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.05);font-size:13px;}
.brow:last-child{border-bottom:none;}
.rlabel{color:#6b8070;font-family:'DM Mono',monospace;font-size:11px;}
.rval{font-family:'DM Mono',monospace;font-size:13px;color:#deeae2;}
.rval.red{color:#ff6b6b;}.rval.grn{color:#00d25a;}.rval.blu{color:#74c0fc;}

.net-box{display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding:18px 20px;background:rgba(0,210,90,.08);border:1px solid rgba(0,210,90,.28);border-radius:13px;}
.net-lbl{font-size:11px;font-family:'DM Mono',monospace;letter-spacing:2px;text-transform:uppercase;color:#00d25a;}
.net-val{font-size:26px;font-weight:800;color:#00d25a;letter-spacing:-1px;}
.cost-box{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:14px 20px;background:rgba(116,192,252,.06);border:1px solid rgba(116,192,252,.2);border-radius:13px;}
.cost-lbl{font-size:11px;font-family:'DM Mono',monospace;letter-spacing:2px;color:#74c0fc;}
.cost-val{font-size:20px;font-weight:700;color:#74c0fc;letter-spacing:-0.5px;}

.bars{margin-top:20px;}
.bar-lbl{display:flex;justify-content:space-between;font-family:'DM Mono',monospace;font-size:10px;color:#4e6659;margin-bottom:5px;}
.bar-track{height:7px;background:rgba(255,255,255,.06);border-radius:100px;overflow:hidden;margin-bottom:9px;}
.bar-fill{height:100%;border-radius:100px;transition:width .5s cubic-bezier(.4,0,.2,1);}
.bar-fill.g{background:#00d25a;}.bar-fill.r{background:#ff6b6b;}.bar-fill.o{background:#ffa94d;}.bar-fill.b{background:#74c0fc;}.bar-fill.p{background:#cc5de8;}
.eff{text-align:center;margin-top:14px;font-family:'DM Mono',monospace;font-size:11px;color:#4e6659;}
.eff span{color:#ffa94d;}

.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;}
@media(max-width:600px){.stat-grid{grid-template-columns:1fr 1fr;}}
.stat-box{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:13px;padding:16px;}
.stat-lbl{font-size:10px;font-family:'DM Mono',monospace;color:#4e6659;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;}
.stat-val{font-size:18px;font-weight:700;color:#deeae2;letter-spacing:-0.5px;}
.stat-val.grn{color:#00d25a;}.stat-val.red{color:#ff6b6b;}.stat-val.blu{color:#74c0fc;}

.emp-table{width:100%;border-collapse:collapse;font-family:'DM Mono',monospace;font-size:12px;}
.emp-table th{text-align:left;padding:8px 12px;color:#4e6659;font-size:10px;letter-spacing:2px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.07);}
.emp-table td{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.04);color:#deeae2;vertical-align:middle;}
.emp-table tr:hover td{background:rgba(255,255,255,.02);}
.badge-pill{display:inline-block;padding:2px 8px;border-radius:100px;font-size:10px;}
.pill-dept{background:rgba(116,192,252,.12);color:#74c0fc;}
.emp-actions{display:flex;gap:5px;flex-wrap:wrap;}
.icon-btn{padding:5px 9px;border:none;border-radius:7px;cursor:pointer;font-size:10px;font-family:'DM Mono',monospace;transition:opacity .2s;}
.icon-btn:hover{opacity:.75;}
.icon-btn.view-btn{background:rgba(0,210,90,.15);color:#00d25a;}
.icon-btn.slip-btn{background:rgba(116,192,252,.12);color:#74c0fc;}
.icon-btn.del-btn{background:rgba(255,107,107,.12);color:#ff6b6b;}

.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:100;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);}
.modal{background:#0e1a12;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:28px;max-width:780px;width:100%;max-height:90vh;overflow-y:auto;}
.modal-close{float:right;background:rgba(255,255,255,.08);border:none;color:#deeae2;padding:6px 12px;border-radius:8px;cursor:pointer;font-family:'DM Mono',monospace;font-size:12px;margin-bottom:16px;}

.payslip{background:#fff;color:#111;border-radius:12px;padding:30px;font-family:'DM Mono',monospace;}
.ps-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #e0ebe4;}
.ps-co h2{font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:#111;}
.ps-co p{font-size:10px;color:#777;margin-top:2px;}
.ps-meta{text-align:right;font-size:11px;color:#777;}
.ps-meta strong{display:block;font-size:13px;color:#111;}
.ps-emp{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px;padding:12px;background:#f8fbf9;border-radius:8px;}
.ps-ef label{font-size:9px;color:#999;letter-spacing:1px;text-transform:uppercase;}
.ps-ef p{font-size:12px;color:#111;font-weight:500;margin-top:1px;}
.ps-sec-title{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#999;margin-bottom:6px;padding-bottom:4px;border-bottom:1px solid #eee;}
.ps-row{display:flex;justify-content:space-between;padding:5px 0;font-size:11px;border-bottom:1px solid #f5f5f5;}
.ps-row:last-child{border-bottom:none;}
.ps-row.total{font-weight:700;background:#f0f8f2;padding:7px 8px;border-radius:5px;margin-top:3px;}
.ps-sec{margin-bottom:14px;}
.dc{color:#dc2626;}.cr{color:#16a34a;}
.ps-footer{margin-top:18px;padding-top:12px;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:flex-end;}
.ps-sig{font-size:10px;color:#999;}
.ps-sig p{margin-top:22px;border-top:1px solid #ccc;padding-top:3px;width:150px;}
.ps-net-box{text-align:right;}
.ps-net-box span{font-size:9px;color:#999;letter-spacing:1px;text-transform:uppercase;display:block;}
.ps-net-box strong{font-size:22px;font-family:'Syne',sans-serif;color:#16a34a;}

.empty{text-align:center;padding:40px 20px;color:#4e6659;font-family:'DM Mono',monospace;font-size:13px;}
.empty p{margin-top:6px;font-size:11px;}
`;

/* ─── CALCULATIONS ──────────────────────────────────────────────────────── */
function computePAYE(taxable) {
  const bands = [
    {limit:24000,rate:.10},{limit:8333,rate:.25},{limit:467667,rate:.30},
    {limit:300000,rate:.325},{limit:Infinity,rate:.35},
  ];
  let tax=0, rem=Math.max(0,taxable);
  for(const {limit,rate} of bands){
    if(rem<=0) break;
    const t=Math.min(rem,limit); tax+=t*rate; rem-=t;
  }
  return tax;
}
function computeNSSF(gross){
  const t1=Math.min(gross,7000)*.06;
  const t2=Math.max(0,Math.min(gross,36000)-7000)*.06;
  return Math.round(t1+t2);
}
function computeNHIF(gross){
  const b=[[5999,150],[7999,300],[11999,400],[14999,500],[19999,600],[24999,750],[29999,850],[34999,900],[39999,950],[44999,1000],[49999,1100],[59999,1200],[69999,1300],[79999,1400],[89999,1500],[99999,1600],[Infinity,1700]];
  return (b.find(([m])=>gross<=m)||[0,1700])[1];
}
function runPayroll(emp){
  const basic=emp.basic||0;
  const gross=basic+(emp.housing||0)+(emp.transport||0)+(emp.allowances||0);
  const nssfEmp=computeNSSF(basic);
  const nssfEmplr=nssfEmp;
  const nhif=computeNHIF(gross);
  const housingLevy=gross*.015;
  const housingLevyEmplr=gross*.015;
  const taxable=gross-nssfEmp;
  const rawPAYE=computePAYE(taxable);
  const personalRelief=emp.personalRelief!==false?2400:0;
  const insuranceRelief=Math.min(nhif*.15,416);
  const paye=Math.max(0,rawPAYE-personalRelief-insuranceRelief);
  const netPay=gross-nssfEmp-nhif-housingLevy-paye;
  const totalCost=gross+nssfEmplr+housingLevyEmplr;
  return{gross,nssfEmp,nssfEmplr,nhif,housingLevy,housingLevyEmplr,rawPAYE,personalRelief,insuranceRelief,paye,netPay,totalCost};
}

const fmt=(n)=>`KSh ${Math.round(n).toLocaleString("en-KE")}`;
const pct=(p,t)=>t>0?((p/t)*100).toFixed(1):"0.0";
const uid=()=>Math.random().toString(36).slice(2,9);
const DEPTS=["Engineering","Finance","HR","Operations","Sales","Marketing","IT","Admin","Other"];

/* ─── PAYSLIP ───────────────────────────────────────────────────────────── */
function Payslip({emp,res:d,company,onClose}){
  const ref=useRef();
  const month=new Date().toLocaleString("en-KE",{month:"long",year:"numeric"});

  const handlePrint=()=>{
    const win=window.open("","_blank");
    win.document.write(`<html><head><title>Payslip – ${emp.name}</title>
    <style>
      *{box-sizing:border-box;margin:0;padding:0;}
      body{font-family:'Courier New',monospace;background:#fff;padding:24px;}
      .ps{max-width:660px;margin:0 auto;padding:24px;border:1px solid #ddd;border-radius:6px;}
      .psh{display:flex;justify-content:space-between;margin-bottom:18px;padding-bottom:12px;border-bottom:2px solid #e0ebe4;}
      h2{font-size:18px;font-weight:800;}
      .meta{text-align:right;font-size:11px;color:#777;}
      .meta strong{display:block;font-size:13px;color:#111;}
      .emp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;padding:10px;background:#f9f9f9;border-radius:5px;}
      .ef label{font-size:9px;color:#aaa;letter-spacing:1px;text-transform:uppercase;}
      .ef p{font-size:12px;font-weight:500;margin-top:1px;}
      .st{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#aaa;margin-bottom:5px;padding-bottom:4px;border-bottom:1px solid #eee;}
      .row{display:flex;justify-content:space-between;padding:4px 0;font-size:11px;border-bottom:1px solid #f5f5f5;}
      .row:last-child{border-bottom:none;}
      .row.total{font-weight:700;background:#f0f8f2;padding:6px 7px;border-radius:4px;margin-top:2px;}
      .sec{margin-bottom:12px;}
      .dc{color:#dc2626;}.cr{color:#16a34a;}
      .footer{margin-top:16px;padding-top:10px;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:flex-end;}
      .sig{font-size:10px;color:#aaa;}
      .sig p{margin-top:20px;border-top:1px solid #ccc;padding-top:3px;width:140px;}
      .net-box{text-align:right;}
      .net-box span{font-size:9px;color:#aaa;letter-spacing:1px;text-transform:uppercase;display:block;}
      .net-box strong{font-size:20px;color:#16a34a;}
      @media print{body{padding:0;}button{display:none!important;}}
    </style></head><body>
    <div class="ps">
      <div class="psh">
        <div><h2>${company||"EMMANUELS COMPANY LIMITED"}</h2><p style="font-size:10px;color:#777;margin-top:2px;">Nairobi, Kenya · KRA PIN: P000000000A</p></div>
        <div class="meta"><strong>PAY SLIP</strong><p>${month}</p><p style="margin-top:3px;">Ref: PS-${(emp.id||"").slice(0,6).toUpperCase()}</p></div>
      </div>
      <div class="emp-grid">
        ${[["Employee Name",emp.name],["Employee ID",(emp.id||"").slice(0,8).toUpperCase()],["Department",emp.department||"—"],["Job Title",emp.title||"—"],["KRA PIN",emp.kraPin||"—"],["NSSF No.",emp.nssfNo||"—"]].map(([l,v])=>`<div class="ef"><label>${l}</label><p>${v}</p></div>`).join("")}
      </div>
      <div class="sec">
        <div class="st">Earnings</div>
        ${[[`Basic Salary`,emp.basic],[`House Allowance`,emp.housing],[`Transport Allowance`,emp.transport],[`Other Allowances`,emp.allowances]].filter(([,v])=>v>0).map(([l,v])=>`<div class="row"><span>${l}</span><span class="cr">${fmt(v)}</span></div>`).join("")}
        <div class="row total"><span>GROSS PAY</span><span>${fmt(d.gross)}</span></div>
      </div>
      <div class="sec">
        <div class="st">Deductions</div>
        <div class="row"><span>NSSF Employee (6%)</span><span class="dc">- ${fmt(d.nssfEmp)}</span></div>
        <div class="row"><span>NHIF / SHA</span><span class="dc">- ${fmt(d.nhif)}</span></div>
        <div class="row"><span>Housing Levy (1.5%)</span><span class="dc">- ${fmt(d.housingLevy)}</span></div>
        <div class="row"><span>PAYE Income Tax</span><span class="dc">- ${fmt(d.paye)}</span></div>
        <div class="row" style="font-size:10px;color:#999;"><span>  Personal Relief applied</span><span class="cr">+ ${fmt(d.personalRelief)}</span></div>
        <div class="row" style="font-size:10px;color:#999;"><span>  Insurance Relief applied</span><span class="cr">+ ${fmt(d.insuranceRelief)}</span></div>
        <div class="row total"><span>TOTAL DEDUCTIONS</span><span class="dc">- ${fmt(d.nssfEmp+d.nhif+d.housingLevy+d.paye)}</span></div>
      </div>
      <div class="sec">
        <div class="st">Employer Contributions (Reference)</div>
        <div class="row"><span>NSSF Employer (6%)</span><span>${fmt(d.nssfEmplr)}</span></div>
        <div class="row"><span>Housing Levy Employer (1.5%)</span><span>${fmt(d.housingLevyEmplr)}</span></div>
        <div class="row total"><span>Total Cost to Employer</span><span>${fmt(d.totalCost)}</span></div>
      </div>
      <div class="footer">
        <div class="sig"><p>Authorised Signatory</p></div>
        <div class="net-box"><span>NET PAY</span><strong>${fmt(d.netPay)}</strong></div>
      </div>
    </div>
    <script>window.onload=()=>setTimeout(()=>window.print(),300);<\/script>
    </body></html>`);
    win.document.close();
  };

  return(
    <div className="modal-bg" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕ Close</button>
        <div className="btn-row" style={{marginBottom:16,clearfix:"both"}}>
          <button className="btn" onClick={handlePrint}>🖨 Print / Save as PDF</button>
        </div>
        <div ref={ref} className="payslip">
          <div className="ps-header">
            <div className="ps-co"><h2>{company||"EMMANUELS COMPANY LIMITED"}</h2><p>Nairobi, Kenya · KRA PIN: P000000000A</p></div>
            <div className="ps-meta"><strong>PAY SLIP</strong><p>{month}</p><p style={{marginTop:4}}>Ref: PS-{(emp.id||"").slice(0,6).toUpperCase()}</p></div>
          </div>
          <div className="ps-emp">
            {[["Employee Name",emp.name],["Employee ID",(emp.id||"").slice(0,8).toUpperCase()],["Department",emp.department||"—"],["Job Title",emp.title||"—"],["KRA PIN",emp.kraPin||"—"],["NSSF No.",emp.nssfNo||"—"]].map(([l,v])=>(
              <div className="ps-ef" key={l}><label>{l}</label><p>{v}</p></div>
            ))}
          </div>
          <div className="ps-sec">
            <div className="ps-sec-title">Earnings</div>
            {[["Basic Salary",emp.basic],["House Allowance",emp.housing],["Transport Allowance",emp.transport],["Other Allowances",emp.allowances]].filter(([,v])=>v>0).map(([l,v])=>(
              <div className="ps-row" key={l}><span>{l}</span><span className="cr">{fmt(v)}</span></div>
            ))}
            <div className="ps-row total"><span>GROSS PAY</span><span>{fmt(d.gross)}</span></div>
          </div>
          <div className="ps-sec">
            <div className="ps-sec-title">Statutory Deductions</div>
            <div className="ps-row"><span>NSSF Employee (6%)</span><span className="dc">- {fmt(d.nssfEmp)}</span></div>
            <div className="ps-row"><span>NHIF / SHA</span><span className="dc">- {fmt(d.nhif)}</span></div>
            <div className="ps-row"><span>Affordable Housing Levy (1.5%)</span><span className="dc">- {fmt(d.housingLevy)}</span></div>
            <div className="ps-row"><span>PAYE Income Tax</span><span className="dc">- {fmt(d.paye)}</span></div>
            <div className="ps-row" style={{fontSize:10,color:"#999"}}><span>  Personal Relief</span><span className="cr">+ {fmt(d.personalRelief)}</span></div>
            <div className="ps-row" style={{fontSize:10,color:"#999"}}><span>  Insurance Relief (NHIF 15%)</span><span className="cr">+ {fmt(d.insuranceRelief)}</span></div>
            <div className="ps-row total"><span>TOTAL DEDUCTIONS</span><span className="dc">- {fmt(d.nssfEmp+d.nhif+d.housingLevy+d.paye)}</span></div>
          </div>
          <div className="ps-sec">
            <div className="ps-sec-title">Employer Contributions (For Reference)</div>
            <div className="ps-row"><span>NSSF Employer (6%)</span><span>{fmt(d.nssfEmplr)}</span></div>
            <div className="ps-row"><span>Housing Levy – Employer (1.5%)</span><span>{fmt(d.housingLevyEmplr)}</span></div>
            <div className="ps-row total"><span>Total Cost to Employer</span><span>{fmt(d.totalCost)}</span></div>
          </div>
          <div className="ps-footer">
            <div className="ps-sig"><p>Authorised Signatory</p></div>
            <div className="ps-net-box"><span>NET PAY</span><strong>{fmt(d.netPay)}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SINGLE CALCULATOR ─────────────────────────────────────────────────── */
function SingleCalc({company}){
  const [f,setF]=useState({basic:"",housing:"",transport:"",allowances:"",personalRelief:true,payPeriod:"monthly"});
  const [res,setRes]=useState(null);
  const [slip,setSlip]=useState(false);
  const sf=(k,v)=>setF(p=>({...p,[k]:v}));

  const calc=()=>{
    const div=f.payPeriod==="annual"?12:1;
    const emp={basic:(parseFloat(f.basic)||0)/div,housing:parseFloat(f.housing)||0,transport:parseFloat(f.transport)||0,allowances:parseFloat(f.allowances)||0,personalRelief:f.personalRelief};
    setRes(runPayroll(emp));
  };

  const empForSlip={id:"SINGLE001",name:"Employee",department:"—",title:"—",basic:(parseFloat(f.basic)||0)/(f.payPeriod==="annual"?12:1),housing:parseFloat(f.housing)||0,transport:parseFloat(f.transport)||0,allowances:parseFloat(f.allowances)||0};

  return(
    <div className="wrap">
      <div className="grid2">
        <div className="card">
          <div className="ctitle">Earnings</div>
          <div className="field">
            <label>Pay Period</label>
            <select value={f.payPeriod} onChange={e=>sf("payPeriod",e.target.value)}>
              <option value="monthly">Monthly</option>
              <option value="annual">Annual (÷12)</option>
            </select>
          </div>
          {[["basic","Basic Salary"],["housing","House Allowance"],["transport","Transport Allowance"],["allowances","Other Allowances"]].map(([k,l])=>(
            <div className="field" key={k}>
              <label>{l} (KSh)</label>
              <div className="pfx"><span className="pfx-label">KSh</span><input type="number" placeholder="0" value={f[k]} onChange={e=>sf(k,e.target.value)}/></div>
            </div>
          ))}
          <button className="btn" onClick={calc}>Calculate Net Pay</button>
        </div>

        <div className="card">
          <div className="ctitle">Reliefs & Options</div>
          <div className="trow"><span className="tlabel">Personal Relief (KSh 2,400/mo)</span><button className={`tog ${f.personalRelief?"on":""}`} onClick={()=>sf("personalRelief",!f.personalRelief)}/></div>
          <div className="trow"><span className="tlabel">NHIF Insurance Relief (15%)</span><button className="tog on" style={{pointerEvents:"none",opacity:.4}}/></div>
          <div className="trow"><span className="tlabel">Affordable Housing Levy (1.5%)</span><button className="tog on" style={{pointerEvents:"none",opacity:.4}}/></div>
          <div className="trow"><span className="tlabel">NSSF Act 2013 – Tier I & II (6%)</span><button className="tog on" style={{pointerEvents:"none",opacity:.4}}/></div>
          <div className="trow"><span className="tlabel">Employer NSSF Match (6%)</span><button className="tog on" style={{pointerEvents:"none",opacity:.4}}/></div>
          <div style={{marginTop:18,padding:"12px",background:"rgba(255,255,255,.03)",borderRadius:9,fontSize:11,fontFamily:"'DM Mono',monospace",color:"#4e6659",lineHeight:1.8}}>
            KRA 2024/25 bands: 10% · 25% · 30% · 32.5% · 35%<br/>Housing levy: 1.5% employee + 1.5% employer.<br/>Employer contributions shown below the breakdown.
          </div>
        </div>

        {res&&(
          <div className="card green full">
            <div className="ctitle">Employee Deductions</div>
            {[["GROSS PAY",fmt(res.gross),""],["NSSF Employee (6%)",fmt(res.nssfEmp),"red"],["NHIF / SHA",fmt(res.nhif),"red"],["Housing Levy (1.5%)",fmt(res.housingLevy),"red"],["PAYE – Gross Tax",fmt(res.rawPAYE),"red"],["Personal Relief",`+ ${fmt(res.personalRelief)}`,"grn"],["Insurance Relief",`+ ${fmt(res.insuranceRelief)}`,"grn"],["NET PAYE",fmt(res.paye),"red"]].map(([l,v,c])=>(
              <div className="brow" key={l}><span className="rlabel">{l}</span><span className={`rval ${c}`}>{c==="red"&&!v.startsWith("+") ? `− ${v}`:v}</span></div>
            ))}
            <div className="net-box"><span className="net-lbl">Net Pay / Month</span><span className="net-val">{fmt(res.netPay)}</span></div>

            <div className="ctitle blue-t" style={{marginTop:24}}>Employer Contributions</div>
            {[["NSSF Employer Match (6%)",fmt(res.nssfEmplr),"blu"],["Housing Levy – Employer (1.5%)",fmt(res.housingLevyEmplr),"blu"]].map(([l,v,c])=>(
              <div className="brow" key={l}><span className="rlabel">{l}</span><span className={`rval ${c}`}>{v}</span></div>
            ))}
            <div className="cost-box"><span className="cost-lbl">Total Cost to Employer</span><span className="cost-val">{fmt(res.totalCost)}</span></div>

            <div className="bars">
              {[{l:"Net Pay",cls:"g",v:res.netPay},{l:"PAYE",cls:"r",v:res.paye},{l:"NSSF Emp",cls:"o",v:res.nssfEmp},{l:"NHIF",cls:"b",v:res.nhif},{l:"Housing Levy",cls:"p",v:res.housingLevy}].map(({l,cls,v})=>(
                <div key={l}><div className="bar-lbl"><span>{l}</span><span>{pct(v,res.gross)}%</span></div><div className="bar-track"><div className={`bar-fill ${cls}`} style={{width:`${pct(v,res.gross)}%`}}/></div></div>
              ))}
            </div>
            <div className="eff">Effective tax rate: <span>{pct(res.paye,res.gross)}%</span> · Total deductions: <span>{fmt(res.nssfEmp+res.nhif+res.housingLevy+res.paye)}</span></div>
            <div className="btn-row" style={{marginTop:18}}><button className="btn" onClick={()=>setSlip(true)}>📄 View / Print Payslip</button></div>
          </div>
        )}
      </div>
      {slip&&res&&<Payslip emp={empForSlip} res={res} company={company} onClose={()=>setSlip(false)}/>}
    </div>
  );
}

/* ─── EMPLOYEES TAB ─────────────────────────────────────────────────────── */
function EmployeesTab({employees,setEmployees,company}){
  const blank={name:"",title:"",department:"Engineering",kraPin:"",nssfNo:"",basic:"",housing:"",transport:"",allowances:"",personalRelief:true};
  const [form,setForm]=useState(blank);
  const [adding,setAdding]=useState(false);
  const [viewEmp,setViewEmp]=useState(null);
  const [slipEmp,setSlipEmp]=useState(null);
  const sf=(k,v)=>setForm(p=>({...p,[k]:v}));

  const addEmp=()=>{
    if(!form.name||!form.basic)return;
    setEmployees(p=>[...p,{...form,id:uid(),basic:parseFloat(form.basic)||0,housing:parseFloat(form.housing)||0,transport:parseFloat(form.transport)||0,allowances:parseFloat(form.allowances)||0}]);
    setForm(blank); setAdding(false);
  };

  const totals=employees.reduce((a,e)=>{const r=runPayroll(e);return{gross:a.gross+r.gross,net:a.net+r.netPay,paye:a.paye+r.paye,cost:a.cost+r.totalCost};},{gross:0,net:0,paye:0,cost:0});

  return(
    <div className="wrap">
      {employees.length>0&&(
        <div className="stat-grid">
          {[["Employees",employees.length,""],["Total Gross",fmt(totals.gross),""],["Total Net Pay",fmt(totals.net),"grn"],["Total PAYE",fmt(totals.paye),"red"],["Employer Cost",fmt(totals.cost),"blu"],["Avg Net Pay",fmt(totals.net/employees.length),""]].map(([l,v,c])=>(
            <div className="stat-box" key={l}><div className="stat-lbl">{l}</div><div className={`stat-val ${c}`}>{v}</div></div>
          ))}
        </div>
      )}
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
        <button className="btn" style={{width:"auto",padding:"10px 22px"}} onClick={()=>setAdding(true)}>+ Add Employee</button>
      </div>
      <div className="card">
        <div className="ctitle">Employee Register</div>
        {employees.length===0?(
          <div className="empty">No employees yet.<p>Click "Add Employee" to get started.</p></div>
        ):(
          <div style={{overflowX:"auto"}}>
            <table className="emp-table">
              <thead><tr><th>Name</th><th>Dept</th><th>Gross</th><th>Net Pay</th><th>PAYE</th><th>Actions</th></tr></thead>
              <tbody>
                {employees.map(e=>{
                  const r=runPayroll(e);
                  return(
                    <tr key={e.id}>
                      <td><div style={{fontWeight:600}}>{e.name}</div><div style={{fontSize:10,color:"#4e6659",marginTop:2}}>{e.title||"—"}</div></td>
                      <td><span className="badge-pill pill-dept">{e.department}</span></td>
                      <td>{fmt(r.gross)}</td>
                      <td style={{color:"#00d25a"}}>{fmt(r.netPay)}</td>
                      <td style={{color:"#ff6b6b"}}>{fmt(r.paye)}</td>
                      <td><div className="emp-actions">
                        <button className="icon-btn view-btn" onClick={()=>{setViewEmp(e);setSlipEmp(null);}}>Breakdown</button>
                        <button className="icon-btn slip-btn" onClick={()=>{setSlipEmp(e);setViewEmp(null);}}>Payslip</button>
                        <button className="icon-btn del-btn" onClick={()=>setEmployees(p=>p.filter(x=>x.id!==e.id))}>Remove</button>
                      </div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {adding&&(
        <div className="modal-bg" onClick={e=>e.target===e.currentTarget&&setAdding(false)}>
          <div className="modal">
            <button className="modal-close" onClick={()=>setAdding(false)}>✕ Close</button>
            <div className="ctitle">Add New Employee</div>
            <div className="grid2">
              {[["name","Full Name"],["title","Job Title"],["kraPin","KRA PIN"],["nssfNo","NSSF Number"]].map(([k,l])=>(
                <div className="field" key={k}><label>{l}</label><input value={form[k]} onChange={e=>sf(k,e.target.value)} placeholder={l}/></div>
              ))}
              <div className="field"><label>Department</label><select value={form.department} onChange={e=>sf("department",e.target.value)}>{DEPTS.map(d=><option key={d}>{d}</option>)}</select></div>
            </div>
            <div className="grid2" style={{marginTop:8}}>
              {[["basic","Basic Salary"],["housing","House Allowance"],["transport","Transport Allowance"],["allowances","Other Allowances"]].map(([k,l])=>(
                <div className="field" key={k}><label>{l} (KSh)</label><div className="pfx"><span className="pfx-label">KSh</span><input type="number" value={form[k]} onChange={e=>sf(k,e.target.value)} placeholder="0"/></div></div>
              ))}
            </div>
            <div className="trow" style={{marginBottom:14}}><span className="tlabel">Apply Personal Relief</span><button className={`tog ${form.personalRelief?"on":""}`} onClick={()=>sf("personalRelief",!form.personalRelief)}/></div>
            <div className="btn-row"><button className="btn" onClick={addEmp}>Save Employee</button><button className="btn sec" onClick={()=>setAdding(false)}>Cancel</button></div>
          </div>
        </div>
      )}

      {/* Breakdown Modal */}
      {viewEmp&&(()=>{
        const r=runPayroll(viewEmp);
        return(
          <div className="modal-bg" onClick={e=>e.target===e.currentTarget&&setViewEmp(null)}>
            <div className="modal">
              <button className="modal-close" onClick={()=>setViewEmp(null)}>✕ Close</button>
              <div className="ctitle">{viewEmp.name} — Breakdown</div>
              {[["GROSS PAY",fmt(r.gross),""],["NSSF Employee (6%)",fmt(r.nssfEmp),"red"],["NHIF / SHA",fmt(r.nhif),"red"],["Housing Levy (1.5%)",fmt(r.housingLevy),"red"],["PAYE Gross Tax",fmt(r.rawPAYE),"red"],["Personal Relief",`+ ${fmt(r.personalRelief)}`,"grn"],["Insurance Relief",`+ ${fmt(r.insuranceRelief)}`,"grn"],["NET PAYE",fmt(r.paye),"red"]].map(([l,v,c])=>(
                <div className="brow" key={l}><span className="rlabel">{l}</span><span className={`rval ${c}`}>{c==="red"&&!v.startsWith("+")? `− ${v}`:v}</span></div>
              ))}
              <div className="net-box"><span className="net-lbl">Net Pay</span><span className="net-val">{fmt(r.netPay)}</span></div>
              <div className="ctitle blue-t" style={{marginTop:20}}>Employer Side</div>
              {[["NSSF Employer (6%)",fmt(r.nssfEmplr),"blu"],["Housing Levy Employer (1.5%)",fmt(r.housingLevyEmplr),"blu"]].map(([l,v,c])=>(
                <div className="brow" key={l}><span className="rlabel">{l}</span><span className={`rval ${c}`}>{v}</span></div>
              ))}
              <div className="cost-box"><span className="cost-lbl">Total Employer Cost</span><span className="cost-val">{fmt(r.totalCost)}</span></div>
              <button className="btn" style={{marginTop:16}} onClick={()=>{setSlipEmp(viewEmp);setViewEmp(null);}}>📄 Generate Payslip</button>
            </div>
          </div>
        );
      })()}

      {slipEmp&&(()=>{
        const r=runPayroll(slipEmp);
        return <Payslip emp={slipEmp} res={r} company={company} onClose={()=>setSlipEmp(null)}/>;
      })()}
    </div>
  );
}

/* ─── SETTINGS TAB ──────────────────────────────────────────────────────── */
function SettingsTab({company,setCompany}){
  const [val,setVal]=useState(company);
  return(
    <div className="wrap">
      <div className="grid2">
        <div className="card">
          <div className="ctitle">Company Info</div>
          <div className="field"><label>Company Name (on payslips)</label><input value={val} onChange={e=>setVal(e.target.value)} placeholder="Your Company Name"/></div>
          <button className="btn" onClick={()=>setCompany(val)}>Save Settings</button>
        </div>
        <div className="card">
          <div className="ctitle">KRA 2024/25 Tax Bands</div>
          {[["0 – 24,000","10%"],["24,001 – 32,333","25%"],["32,334 – 500,000","30%"],["500,001 – 800,000","32.5%"],["800,001 +","35%"]].map(([r,t])=>(
            <div className="brow" key={r}><span className="rlabel">{r}</span><span className="rval">{t}</span></div>
          ))}
          <div style={{marginTop:16,fontSize:11,fontFamily:"'DM Mono',monospace",color:"#4e6659",lineHeight:1.9}}>
            Personal Relief: KSh 2,400 / month<br/>
            Insurance Relief: 15% of NHIF (max KSh 416/mo)<br/>
            NSSF: 6% on Tier I (≤7,000) + 6% on Tier II (7,001–36,000)<br/>
            Housing Levy: 1.5% employee + 1.5% employer<br/>
            NHIF: KSh 150–1,700 based on gross salary band
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ROOT ──────────────────────────────────────────────────────────────── */
export default function App(){
  const [tab,setTab]=useState("single");
  const [employees,setEmployees]=useState([]);
  const [company,setCompany]=useState("EMMANUELS COMPANY LIMITED");

  const TABS=[{key:"single",label:"Single Calculator"},{key:"employees",label:`Employees (${employees.length})`},{key:"settings",label:"Settings"}];

  return(
    <>
      <style>{CSS}</style>
      <div className="app">
        <div className="glow1"/><div className="glow2"/>
        <div className="header">
          <div className="badge">Kenya Revenue Authority · 2024 / 25</div>
          <h1>Payroll <span>Calculator</span></h1>
          <p className="sub">PAYE · NSSF · NHIF · Housing Levy · Employer Contributions · Payslips</p>
        </div>
        <div className="wrap">
          <div className="tabs">
            {TABS.map(t=><button key={t.key} className={`tab ${tab===t.key?"active":""}`} onClick={()=>setTab(t.key)}>{t.label}</button>)}
          </div>
        </div>
        {tab==="single"    && <SingleCalc company={company}/>}
        {tab==="employees" && <EmployeesTab employees={employees} setEmployees={setEmployees} company={company}/>}
        {tab==="settings"  && <SettingsTab company={company} setCompany={setCompany}/>}
      </div>
    </>
  );
}
