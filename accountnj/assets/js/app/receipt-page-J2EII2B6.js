import{a as XLS820}from"./chunk-FHYZBT2Q.js";import{css762 as CS762,dd762 as DD762,sel762 as SL762,field762 as FD762,txt762 as TX762,chips762 as CH762}from"./ui-dd762.js";import{c as at,d as ot,e as rt}from"./chunk-J26HUKJ4.js";import"./chunk-IIDKIKVM.js";import{a as ct,b as F}from"./chunk-IOEZHYTZ.js";import{a as j,e as z}from"./chunk-ETXG4BWC.js";import{a as B}from"./chunk-6REVCVGI.js";import{k as it}from"./chunk-JXQJ6337.js";import{a as nt}from"./chunk-OWSY2KDQ.js";import{k as tt,v as st}from"./chunk-L5Z2NDJ3.js";import{j as E,k as X,f as MA660}from"./chunk-2B2FLIKC.js";import"./chunk-FHYZBT2Q.js";import"./chunk-LAFWE2EM.js";import"./chunk-Q7FMECGI.js";import{a as x}from"./chunk-UWAYW6DC.js";import{a as P,b as q,e as U,f as H}from"./chunk-OPGKUGLK.js";import{a as R}from"./chunk-YM5GFE6V.js";import{a as L}from"./chunk-GDT6F23K.js";import{a as k}from"./chunk-OFOOXWUM.js";import{b as XLJ734}from"./chunk-FHYZBT2Q.js";import{a as Q,d as Y,e as Z}from"./chunk-LNP7HEMP.js";import{a as u,c as N,e as i}from"./chunk-NQOCXXA2.js";import{G as et0}from"./chunk-6NADHKLT.js";import{m as V}from"./chunk-SGWIBJH6.js";
var VC943=(s)=>s==="VOID"||s==="VOID_RESET";/* V.943 (RUN-943) : สถานะใบเสร็จ ADVANCE ที่ถือว่า "ยกเลิก" — VOID_RESET = ยกเลิกจากการคืนค่ารอบเดิม (V.791) · VOID = ยกเลิกจากการแก้ไขใบเสร็จจนไม่เหลือรายการ (V.942) */
var dt=t=>V("njacc_list_receipts",t),lt=(t,e,r)=>V("njacc_void_receipt",{p_id:t,p_reason:e,p_request_id:r});var T=(t,e="-")=>{let r=t==null?"":String(t).trim();return i(r||e)},v=t=>{let e=Number(t);return Number.isFinite(e)?e:0},f=t=>Math.round((v(t)+Number.EPSILON)*100)/100,ut={user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6"/></svg>',tax:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.8" y="5" width="18.4" height="14" rx="2"/><circle cx="8.4" cy="11" r="2"/><path d="M5 16.4c.5-1.5 1.8-2.3 3.4-2.3s2.9.8 3.4 2.3M14.6 10h4.2M14.6 13.4h4.2"/></svg>',pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s6.4-6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 15 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.4"/></svg>',tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3.8h3.6l1.6 4-2.2 1.4a12 12 0 0 0 5.8 5.8l1.4-2.2 4 1.6V18a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 3 6a2 2 0 0 1 2-2.2z"/></svg>',rc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/></svg>',cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.4" y="5" width="17.2" height="16" rx="2"/><path d="M3.4 10h17.2M8 3v4M16 3v4"/></svg>',ref:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',abc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="2.4"/><path d="M8.6 15.4 12 8.6l3.4 6.8M9.8 13.2h4.4"/></svg>'},w=t=>`<span class="rcd-ic">${ut[t]||""}</span>`;function bt(t){let e=[],r=[];for(let s of t||[])String(s.charge_type||"SERVICE").toUpperCase()==="ADVANCE"?r.push(s):e.push(s);return{shown:e,excluded:r}}function pt(t){let e=v(t.total_amount);if(e<=0||t.subtotal===void 0||t.subtotal===null)return null;let r=f(e-v(t.wht_amount));return r<=0?null:{ratio:v(t.amount)/r,net:r}}function ht(t){let e=0,r=0,s=0,d=0,o=0,h=!1,m=new Set,c=new Map;for(let a of t){let S=v(a.amount);e=f(e+S);let _=pt(a);if(!_)continue;h=!0,o=f(o+v(a.total_amount)*_.ratio),r=f(r+v(a.subtotal)*_.ratio),s=f(s+v(a.vat_amount)*_.ratio);let O=f(v(a.wht_amount)*_.ratio);d=f(d+O),v(a.vat_rate)>0&&m.add(v(a.vat_rate));let D=Array.isArray(a.wht_breakdown)?a.wht_breakdown:null;if(D&&D.length)for(let C of D){let W=f(v(C.amount)*_.ratio);if(W===0)continue;let K=C.rate===null||C.rate===void 0||C.rate===""?null:v(C.rate);c.set(K,f((c.get(K)||0)+W))}else if(O!==0){let C=a.wht_rate===null||a.wht_rate===void 0||a.wht_rate===""?null:v(a.wht_rate);c.set(C,f((c.get(C)||0)+O))}}let n=m.size===1?[...m][0]:m.size===0?0:null,p=[...c.keys()],y=p.length===1&&p[0]!==null?p[0]:null;return{total:e,sub:r,vat:s,wht:d,hasTax:h,vatRate:n,whtRate:y,whtBy:c,grossTotal:h?o:e,received:e}}function mt(t){let{shown:e,excluded:r}=bt(t.invoices),s=ht(e),d=String(t.status||"").toUpperCase()==="VOID",o=e.length===0?"-":e.length===1?i(e[0].invoice_no||"-"):"Multiple (See Below) / \u0E2B\u0E25\u0E32\u0E22\u0E43\u0E1A (\u0E14\u0E39\u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07)",h=e.map((a,S)=>`<tr>
      <td class="rcd-no">${S+1}</td>
      <td class="rcd-inv">${T(a.invoice_no)}</td>
      <td class="rcd-dt">${a.invoice_date?N(a.invoice_date):"-"}</td>
      <td class="rcd-ds">${T(a.description,"-")}</td>
      <td class="r">${(()=>{let _=pt(a);return u(_?f(v(a.total_amount)*_.ratio):a.amount)})()}</td></tr>`).join("")||'<tr><td colspan="5" class="rcd-empty">\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</td></tr>',m=!s.hasTax||s.vatRate===null?"":`${s.vatRate} %`,c=!s.hasTax||s.whtRate===null?"":`${s.whtRate} %`,n=[...(s.whtBy||new Map).entries()],p=a=>a===null?"":" "+(Number.isInteger(a)?String(a):String(f(a)))+" %",y=s.hasTax?n.length===0?`<div class="rcd-sl rcd-sl-w"><span>Withholding Tax</span><span>${u(0)}</span></div>`:n.length===1?`<div class="rcd-sl rcd-sl-w"><span>Withholding Tax${i(p(n[0][0]))}</span>
                 <span>-${u(n[0][1])}</span></div>`:n.sort((a,S)=>(a[0]??1e9)-(S[0]??1e9)).map(([a,S])=>`<div class="rcd-sl rcd-sl-w">
                   <span>Withholding Tax${i(p(a))}</span><span>-${u(S)}</span></div>`).join("")+`<div class="rcd-sl rcd-sl-w"><span>Total Withholding Tax</span>
                   <span>-${u(s.wht)}</span></div>`:'<div class="rcd-sl rcd-sl-w"><span>Withholding Tax</span><span>-</span></div>',l=a=>s.hasTax?u(a):"-";return`
    <div class="rcd print-area${d?" rcd-void":""}">
      ${d?'<div class="rcd-badge">VOID / \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</div>':""}

      <header class="rcd-head">
        <div class="rcd-head-l">
          <img class="rcd-logo" src="${x.logo}" alt="N.J. Logistics">
          <div class="rcd-co">
            <div class="rcd-co-nm">${i(x.nameEn)}</div>
            <div class="rcd-co-ad">${i(x.address)}</div>
            <div class="rcd-co-tl">Tel. ${i(x.tel)} <i>|</i> Fax. ${i(x.fax)}
              <i>|</i> Tax ID ${i(x.taxId)}</div>
          </div>
        </div>
        <div class="rcd-head-r">
          <div class="rcd-title">RECEIPT /<br>\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19</div>
          <div class="rcd-sub">TAX INVOICE / \u0E43\u0E1A\u0E01\u0E33\u0E01\u0E31\u0E1A\u0E20\u0E32\u0E29\u0E35</div>
        </div>
      </header>

      <section class="rcd-cards">
        <div class="rcd-card">
          <div class="rcd-card-t">${w("user")}CUSTOMER / \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32</div>
          <div class="rcd-card-b">
            <div class="rcd-f">${w("user")}<div class="rcd-fb">
              <label>Customer Name / \u0E0A\u0E37\u0E48\u0E2D\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32:</label>
              <div class="v v-b">${T(t.customer_name)}</div></div></div>
            <div class="rcd-f">${w("tax")}<div class="rcd-fb rcd-2col">
              <div><label>Tax ID / \u0E40\u0E25\u0E02\u0E1B\u0E23\u0E30\u0E08\u0E33\u0E15\u0E31\u0E27\u0E1C\u0E39\u0E49\u0E40\u0E2A\u0E35\u0E22\u0E20\u0E32\u0E29\u0E35:</label>
                <div class="v v-b">${T(t.customer_tax_id)}</div></div>
              <div><label>Branch / \u0E2A\u0E32\u0E02\u0E32:</label>
                <div class="v v-b">${T(t.customer_branch_code)}</div></div>
            </div></div>
            <div class="rcd-f">${w("pin")}<div class="rcd-fb">
              <label>Address / \u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48:</label>
              <div class="v">${T(t.customer_address,"")}</div></div></div>
            <div class="rcd-f rcd-f-last">${w("tel")}<div class="rcd-fb">
              <label>Tel. / \u0E42\u0E17\u0E23.:</label>
              <div class="v v-b">${T(t.customer_phone)}</div></div></div>
          </div>
        </div>
        <div class="rcd-card">
          <div class="rcd-card-t">${w("rc")}RECEIPT DETAILS / \u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08</div>
          <div class="rcd-card-b">
            <div class="rcd-f">${w("rc")}<div class="rcd-fb rcd-kv">
              <label>Receipt No. / \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08:</label>
              <div class="v v-b v-lg">${T(t.receipt_no)}</div></div></div>
            <div class="rcd-f">${w("cal")}<div class="rcd-fb rcd-kv">
              <label>Receipt Date / \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2D\u0E2D\u0E01\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08:</label>
              <div class="v v-b v-lg">${N(t.receipt_date)}</div></div></div>
            <div class="rcd-f rcd-f-last">${w("ref")}<div class="rcd-fb">
              <label>Invoice Reference / \u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49:</label>
              <div class="v v-b v-md">${o}</div></div></div>
          </div>
        </div>
      </section>

      <section class="rcd-tblwrap">
        <div class="rcd-tbl-t">INVOICE REFERENCE / \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</div>
        <table class="rcd-tbl">
          <colgroup><col class="w-no"><col class="w-inv"><col class="w-dt">
            <col class="w-ds"><col class="w-amt"></colgroup>
          <thead><tr>
            <th class="c">No.</th>
            <th>Invoice No. /<small>\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</small></th>
            <th>Invoice Date /<small>\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</small></th>
            <th>Description /<small>\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</small></th>
            <th class="r">Amount (THB) /<small>\u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E07\u0E34\u0E19 (\u0E1A\u0E32\u0E17)</small></th>
          </tr></thead>
          <tbody>${h}</tbody>
          <tfoot><tr class="rcd-trow">
            <td colspan="4" class="r">Total Amount / \u0E23\u0E27\u0E21\u0E40\u0E07\u0E34\u0E19\u0E15\u0E32\u0E21\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</td>
            <!-- FIX: \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19 GROSS \u0E43\u0E2B\u0E49\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C Amount \u0E02\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E25\u0E30\u0E41\u0E16\u0E27
                 \u0E02\u0E2D\u0E07\u0E40\u0E14\u0E34\u0E21\u0E43\u0E0A\u0E49 S.total \u0E0B\u0E36\u0E48\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E07\u0E34\u0E19\u0E2A\u0E14\u0E17\u0E35\u0E48\u0E23\u0E31\u0E1A\u0E08\u0E23\u0E34\u0E07 (\u0E2B\u0E31\u0E01 WHT \u0E41\u0E25\u0E49\u0E27)
                 -> \u0E41\u0E16\u0E27\u0E23\u0E27\u0E21 1,605.00 \u0E41\u0E15\u0E48 Footer \u0E42\u0E0A\u0E27\u0E4C 1,560.00 \u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19\u0E40\u0E2D\u0E07
                 S.grossTotal = \u03A3 (invoice.total_amount \xD7 ratio) \u0E02\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07
                 = \u0E1C\u0E25\u0E23\u0E27\u0E21 Amount \u0E02\u0E2D\u0E07\u0E41\u0E16\u0E27\u0E40\u0E1B\u0E4A\u0E30 \u0E46
                 *** AMOUNT RECEIVED \u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07\u0E22\u0E31\u0E07\u0E40\u0E1B\u0E47\u0E19 Net Cash \u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21 \u0E44\u0E21\u0E48\u0E41\u0E15\u0E30 *** -->
            <td class="r rcd-trow-g">${u(s.grossTotal)}</td>
          </tr></tfoot>
        </table>
        ${r.length?`<div class="rcd-note">* \u0E44\u0E21\u0E48\u0E23\u0E27\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2A\u0E33\u0E23\u0E2D\u0E07\u0E08\u0E48\u0E32\u0E22 (Advance) \u0E08\u0E33\u0E19\u0E27\u0E19
          ${r.length} \u0E43\u0E1A \u2014 \u0E2D\u0E2D\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23 Advance \u0E41\u0E22\u0E01\u0E15\u0E48\u0E32\u0E07\u0E2B\u0E32\u0E01</div>`:""}
      </section>

      <section class="rcd-mid">
        <div class="rcd-words">
          <div class="rcd-w-t">${w("abc")}<span>Amount in words / \u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E07\u0E34\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23</span></div>
          <div class="rcd-w-v">(${i(nt(s.received))})</div>
        </div>
        <div class="rcd-sum">
          <div class="rcd-sl"><span>SubTotal${m?" "+m:""}</span><span>${l(s.sub)}</span></div>
          <div class="rcd-sl"><span>VAT${m?" "+m:""}</span><span>${l(s.vat)}</span></div>
          <div class="rcd-sl rcd-sl-m"><span>Total</span><span>${u(s.grossTotal)}</span></div>
          ${y}
          <div class="rcd-sl rcd-sl-g"><span>AMOUNT RECEIVED /<i>\u0E22\u0E2D\u0E14\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E2A\u0E38\u0E17\u0E18\u0E34</i></span>
            <span>${u(s.received)}</span></div>
        </div>
      </section>
      <div class="rcd-edge"></div>
    </div>`}function vt(t,{print:e=!1}={}){let r=document.createElement("div");r.innerHTML=mt(t);let s=document.createElement("div");s.innerHTML=`<div class="mf-left"></div><div class="mf-right">
      <button class="btn btn-print" id="rcd-print">\u{1F5A8} Print Receipt</button>
      <button class="btn btn-o" data-close>\u2715 \u0E1B\u0E34\u0E14</button></div>`,Q({title:"\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E23\u0E31\u0E1A\u0E40\u0E07\u0E34\u0E19 "+(t.receipt_no||""),body:r,footer:s,fullscreen:!0,wide:!0}),s.querySelector("#rcd-print").onclick=()=>window.print(),e&&setTimeout(()=>window.print(),60)}function G(t){vt(t)}var b={customer:"",from:"",to:"",page:1,size:20},I="pending",A=()=>String(L.profile&&L.profile.role)==="SUPER_ADMIN",J=null,$={customer:"",q:"",page:1,size:20},g={charge:"SERVICE",group:"NJ",queue:"receipt_active"},ft=()=>({view:E("view",g.charge,g.group),create:E("create",g.charge,g.group),edit:E("edit",g.charge,g.group),export:E("export",g.charge,g.group)});async function gt(t){X998R()/* V.998 */,await tt(),t.classList.add("nsv864")/* V.864 */,t.classList.add("rcp898"),ST898()/* V.898 */,t.innerHTML=`
    <div class="page-head"><div class="page-title"><span class="dot"></span><h2>\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30 / \u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08</h2></div>
      ${E("receive_payment")?'<button class="btn btn-p" id="rc-new">+ \u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19</button>':""}</div>
    
    ${at(g.charge,g.group,ft(),"receipt")}
    <div class="rep-tabs">
      <button class="rep-tab ${I==="pending"?"active":""}" data-rtab="pending">\u0E23\u0E2D\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30</button>
      <button class="rep-tab ${I==="cx941"?"active":""}" data-rtab="cx941" style="--bg535:#FFE4E6;--b535:#FDA4AF;--fg535:#BE123C;--on535:#E11D48">ยกเลิก<span class="n941"></span></button>
      <button class="rep-tab ${I==="drf931"?"active":""}" data-rtab="drf931" style="--bg535:#FFEFD0;--b535:#F5A623;--fg535:#B45309;--on535:#D97706">ฉบับร่าง (DRAFT)<span class="n931"></span></button>
      <button class="rep-tab ${I==="issued"?"active":""}" data-rtab="issued">\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E17\u0E35\u0E48\u0E2D\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27</button>
      <button class="rep-tab ${I==="sub925"?"active":""}" data-rtab="sub925" style="--bg535:#F3EEFF;--b535:#D5C6FB;--fg535:#5B21B6;--on535:#6D28D9">รายการย่อยชำระ<span class="n925"></span></button>
    </div>${SW837(t)}
    <div id="rc-pending" ${I==="pending"?"":"hidden"}>
      ${A()?`<div id="rp-kpi" class="mt-2"><div class="kpi-row">${'<div class="kpi"><div class="skel"></div></div>'.repeat(6)}</div></div>`:'<div id="rp-kpi" hidden style="display:none"></div>'}
      <!-- Main List Container \u0E40\u0E14\u0E35\u0E22\u0E27 \u2014 Filter + Table + Empty State + Total + Pagination -->
      <div class="ch-panel">
      <div class="fbar">
        <input class="inp" data-pf="q" value="${i($.q)}" placeholder="\u0E04\u0E49\u0E19\u0E2B\u0E32 INVOICE / \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32 / \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19" title="\u0E04\u0E49\u0E19\u0E2B\u0E32 INVOICE NO. / \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32 / \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19 / Customer Job No. / Case / \u0E40\u0E25\u0E02\u0E43\u0E1A\u0E02\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32 (\u0E40\u0E15\u0E47\u0E21\u0E2B\u0E23\u0E37\u0E2D\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19)">${FI678($,"pf")}
        <button class="btn btn-o btn-sm" id="rp-go">\u0E04\u0E49\u0E19\u0E2B\u0E32</button><button type="button" class="btn btn-o btn-sm clr797" id="rp-clr797" title="คืนค่าตัวกรองทั้งหมดเป็นค่าเริ่มต้น">ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" id="rp-rf881" title="โหลดรายการล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า / แท็บ / ระบบ เดิม)">⟳ รีเฟรช</button>${XB734("rp-xl734")}${XB1006()/* V.1006 */}</div>
      ${RB795()}<div class="card mt-2" id="rp-pgn"></div>
      <div class="tbl-wrap lp-scroll"><table class="tbl"><thead><tr>
        ${RH795()}${RH522}
        ${A()?'<th class="center">\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23</th>':""}
      </tr></thead><tbody id="rp-tbody"><tr><td colspan="${A()?20:19}" class="load-row"><div class="spin"></div></td></tr></tbody>
      </table></div>
      </div>
    </div>
    <div id="rc-drf931" class="p931" ${I==="drf931"?"":"hidden"}></div><div id="rc-cx941" class="p942x" ${I==="cx941"?"":"hidden"}></div>
    <div id="rc-sub925" class="p836" ${I==="sub925"?"":"hidden"}></div>
    <div id="rc-issued" ${I==="issued"?"":"hidden"}>
    <div class="ch-panel">
    <div class="fbar">
      <input class="inp" data-f="q" value="${i(b.q||"")}" placeholder="เลขใบเสร็จ / JOB No. / INVOICE NJ / Customer / วันที่" title="ค้นหา เลขใบเสร็จ / JOB No. / INVOICE NJ / Customer / วันที่ออก (dd/mm/yyyy) / เลขใบขนสินค้า (เต็มหรือบางส่วน)"><select class="sel" data-f="customer">${st(b.customer)}</select>
      <input class="inp" type="date" data-f="from" value="${b.from}">
      <input class="inp" type="date" data-f="to" value="${b.to}">
      ${FI678(b,"f")}
      <button class="btn btn-o btn-sm" id="rc-go">\u0E04\u0E49\u0E19\u0E2B\u0E32</button><button type="button" class="btn btn-o btn-sm clr797" id="rc-clr797" title="คืนค่าตัวกรองทั้งหมดเป็นค่าเริ่มต้น">ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" id="rc-rf881" title="โหลดรายการล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า / แท็บ / ระบบ เดิม)">⟳ รีเฟรช</button>${XB734("rc-xl811")}${XB857()}</div>
    <div id="rc-sum811" class="sum811"></div><div class="card mt-2" id="rc-pgn"></div>
    <div class="tbl-wrap lp-scroll"><table class="tbl"><thead><tr>
      ${MQ849() ? RH811 : RH849}
    </tr></thead><tbody id="rc-tbody"><tr><td colspan="21" class="load-row"><div class="spin"></div></td></tr></tbody>
    </table></div>
    </div>
    </div>`,ct(t),FZ983(t)/* V.983 */;let e=t.querySelector(".ch-tools");e&&ot(e);(()=>{if(!document.getElementById("rc502-css")){let s=document.createElement("style");s.id="rc502-css";s.textContent=".rc502-hide{display:none!important}.rep-tabs.rc502-tabs{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px}.rep-tabs.rc502-tabs>#rc-new{margin-left:auto}.rc502 [data-colmg]{display:none!important}/* V.916 */.rcp898 .fbar .ch-tools.mk916{display:inline-flex!important;align-items:center!important;gap:0!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;width:auto!important;min-height:0!important;flex:0 0 auto}.rcp898 .fbar .ch-tools.mk916 .tool-menu{position:relative;display:inline-flex}.rcp898 .fbar .ch-tools.mk916 .tool-menu>.tool-drop{right:auto;left:0}.rcp898 .fbar .rc502-hide{display:none!important}.rcp898 .fbar .btn:not(.rc502-hide),.rcp898 .fbar .ch-tools.mk916 .tool-menu>.btn{height:40px!important;min-height:40px!important;border-radius:8px!important;border:1px solid transparent!important;color:#fff!important;font-weight:700!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px;white-space:nowrap}.rcp898 .fbar .btn:not(.rc502-hide) svg,.rcp898 .fbar .ch-tools.mk916 .tool-menu>.btn svg{color:#fff!important}.rcp898 .fbar #rp-go,.rcp898 .fbar #rc-go{background:#1D4ED8!important;border-color:#1D4ED8!important}.rcp898 .fbar .clr797{background:#DC2626!important;border-color:#DC2626!important}.rcp898 .fbar .rf881{background:#0284C7!important;border-color:#0284C7!important}.rcp898 .fbar .xl734{background:#16A34A!important;border-color:#16A34A!important}.rcp898 .fbar [data-colmg]{background:#F97316!important;border-color:#F97316!important}.rcp898 .fbar .ch-tools.mk916 [data-menu=maersk]{background:#0D9488!important;border-color:#0D9488!important}.rcp898 .fbar .ch-tools.mk916 .tool-drop .tool-item{color:#0f172a!important}";document.head.appendChild(s)}let ph=t.querySelector(".page-head"),tb=t.querySelector(".rep-tabs"),nb=t.querySelector("#rc-new");e&&(()=>{/* V.899 : \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E0B\u0E48\u0E2D\u0E19\u0E1B\u0E38\u0E48\u0E21 MAERSK \u2014 \u0E04\u0E07\u0E0B\u0E48\u0E2D\u0E19\u0E1B\u0E38\u0E48\u0E21\u0E2D\u0E37\u0E48\u0E19\u0E43\u0E19\u0E41\u0E16\u0E1A\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E21\u0E37\u0E2D\u0E15\u0E32\u0E21\u0E40\u0E14\u0E34\u0E21 */let mk899=e.querySelector('.tool-menu [data-menu="maersk"]'),kp899=mk899&&mk899.closest(".tool-menu");if(!kp899){e.classList.add("rc502-hide");return}e.classList.remove("rc502-hide");[...e.children].forEach(c899=>{c899===kp899?c899.classList.remove("rc502-hide"):c899.classList.add("rc502-hide")});kp899.addEventListener("click",ev900=>{ev900.target.closest&&ev900.target.closest('[data-menu="maersk"]')&&setTimeout(()=>UP900(t),0)});t.addEventListener("change",ev901=>{let x901=ev901.target;x901&&x901.matches&&(x901.matches('select.sel797')||x901.matches('[data-pf^="f678_"]')||x901.matches('[data-f^="f678_"]'))&&setTimeout(()=>UP900(t),0)});t.addEventListener("input",ev901=>{let x901=ev901.target;x901&&x901.matches&&x901.matches('select.sel797')&&setTimeout(()=>UP900(t),0)});UP900(t)/* V.900 · V.901 : อัปเดตสถานะทันทีเมื่อ Dropdown ลูกค้าเปลี่ยน */;MV916(t)/* V.916 */})();ph&&ph.classList.add("rc502-hide");tb&&(tb.classList.add("rc502-tabs"),nb&&tb.appendChild(nb));t.addEventListener("click",function(ev916){ev916.target&&ev916.target.closest&&ev916.target.closest("[data-rtab]")&&setTimeout(function(){MV916(t)},0)})/* V.916 : สลับแท็บแล้วปุ่ม MAERSK ตามไปอยู่แถวปุ่มของแท็บนั้น */;t.querySelectorAll("#rc-pending,#rc-issued").forEach(x=>x.classList.add("rc502"))})();let r={...g,scope:null,mode:"receipt",importMode:"accounting",filters:{},refresh:()=>{I==="pending"?M(t):o()}};t.dataset.chPage="finance-receipt",NK586(t,()=>t.dataset.chPage==="finance-receipt",()=>r.refresh()),t.__njToolClick&&t.removeEventListener("click",t.__njToolClick),t.__njToolClick=c=>{if(t.dataset.chPage!=="finance-receipt")return;let n=c.target.closest("[data-tool]");if(!n)return;if(n.dataset.tool==="export-soa"){SOA900(t);return}/* V.900 */rt(n.dataset.tool,r)},t.addEventListener("click",t.__njToolClick),t.querySelector(".rep-tabs").addEventListener("click",c=>{let n=c.target.closest("[data-rtab]");!n||n.dataset.rtab===I||(I=n.dataset.rtab,SEL795.clear(),BAD795.clear(),gt(t))});let s=t.querySelector('[data-pf="q"]');s&&(t.querySelector("#rp-go").onclick=()=>{$.q=s.value.trim(),FR678(t,"pf",$),$.page=1,M(t)},XR734(t),UPB820(t),XD1006(t)/* V.1006 */,FK678(t.querySelector("#rc-pending .fbar"),"#rp-go")),I==="pending"&&M(t);I==="sub925"&&SB925(t)/* V.925 */;I==="cx941"?CX942(t):NC942(t)/* V.942 */;I==="drf931"?DF931(t,X998K?(X998K=0,!0):void 0)/* V.998 : คงคำค้นจาก "ไปที่รายการ" */:NC931(t)/* V.931 */;RT830(t,()=>M(t),()=>I)/* V.826 */;RT1011(t,()=>I)/* V.1011 */;let d=t.querySelector("#rc-new");d&&d.remove();t.__ld811=()=>o();/* V.837 */async function o(){let c=P("receipts");try{let n=await L835({company_group:"NJ",q:b.q||null,customer_id:b.customer||null,from:b.from||null,to:b.to||null,page:b.page,size:b.size,...FP678(b),sort853:"rcp"/* V.859 */})/* V.830 */;if(!q("receipts",c))return;BV800(t);let p=t.querySelector("#rc-tbody"),y=n.rows||[];SM811(t,n),p.innerHTML=y.length?y.map((o849,i849)=>RI811(o849,i849,(b.page-1)*b.size)).join(""):'<tr><td colspan="8" class="empty">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08</td></tr>',B(t.querySelector("#rc-pgn"),{page:b.page,size:b.size,total:n.total||0},({page:l,size:a})=>{b.page=l,b.size=a,o()},{lp:!0}),F(),t.__njCols&&t.__njCols.issued(),SY857(t,n)/* V.859 */}catch(n){if(!q("receipts",c))return;R(n);let p=t.querySelector("#rc-tbody");p&&p.querySelector(".spin")&&(p.innerHTML='<tr><td colspan="21" class="empty">\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 <button type="button" class="btn btn-sm btn-o" data-ld-retry>\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button></td></tr>',p.querySelector("[data-ld-retry]").onclick=()=>{p.innerHTML='<tr><td colspan="21" class="load-row"><div class="spin"></div></td></tr>',o()})}}RC762(t)/* V.762 */,AP797(t),OP797(t)/* V.797 */,LS801(t)/* V.801 */,RB811(t),XR811(t)/* V.811 */,XR857(t)/* V.858 */,FK678(t.querySelector("#rc-issued .fbar"),"#rc-go"),t.querySelector("#rc-go").onclick=()=>{t.querySelectorAll("[data-f]").forEach(c=>b[c.dataset.f]=c.value),b.page=1,o()};function h(){let c=t.querySelector("#rp-tbody");z({table:c&&c.closest("table"),modeKey:"FINANCE_RECEIPT_PENDING",host:t.querySelector("#rc-pending .fbar")})}function m(){let c=t.querySelector("#rc-tbody");z({table:c&&c.closest("table"),modeKey:MQ849()?"FINANCE_RECEIPT_ISSUED811":"FINANCE_RECEIPT_ISSUED849"/* V.849 */,host:t.querySelector("#rc-issued .fbar")})}RA795(t,()=>(M(t),OP797(t,!0))),t.__njCols={pending:h,issued:m},h(),m(),t.querySelector("#rc-tbody").addEventListener("click",async c=>{let n=c.target.closest("[data-print]");if(n){G(JSON.parse(n.dataset.print));return}let p=c.target.closest("[data-void]");if(p){let y=await Z("Void \u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08 "+p.dataset.no+" (\u0E08\u0E30 Void \u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E14\u0E49\u0E27\u0E22)");if(!y)return;try{await U("void-rc-"+p.dataset.void,()=>lt(p.dataset.void,y,H())),k("Void \u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27 \u2014 \u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30\u0E02\u0E2D\u0E07 INVOICE \u0E16\u0E39\u0E01\u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E2B\u0E21\u0E48","ok"),o()}catch(l){R(l)}}}),o()}async function M(t){let e=t.querySelector("#rp-tbody");if(!e)return;J=t;let r=P("rc-pending");try{let s=await et({company_group:"NJ",q:$.q||null,customer_id:$.customer||null,page:$.page,size:$.size,...FP678($)});if(!q("rc-pending",r))return;KP530(t,s);RA795(t,()=>(M(t),OP797(t,!0)));let d=s&&s.rows||[];BV800(t),e.innerHTML=d.map(o=>`<tr data-inv="${i(o.invoice_id)}" data-job800="${i(o.job_id||"")}">
      ${RC795(o)}${RR522(o)}
      ${A()?(o.src823?'<td class="center"><span class="t-3">-</span></td>':`<td class="center"><button type="button" class="btn btn-sm un678" data-backacc
            data-inv="${i(o.invoice_id)}" data-job="${i(o.job_id||"")}" data-no="${i(o.invoice_no||"")}"
            title="\u0E22\u0E49\u0E2D\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B ACCOUNTING &gt; SERVICE \u0E42\u0E14\u0E22\u0E43\u0E0A\u0E49\u0E40\u0E25\u0E02 INVOICE \u0E40\u0E14\u0E34\u0E21"
            >UNPOST</button></td>`):""}
    </tr>`).join("")||`<tr><td colspan="${A()?20:19}" class="empty">\u0E44\u0E21\u0E48\u0E21\u0E35\u0E07\u0E32\u0E19\u0E23\u0E2D\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30</td></tr>`,e.addEventListener("click",wt),RS795(t),B(t.querySelector("#rp-pgn"),{page:s.page,size:s.size,total:s.total},({page:o,size:h})=>{$.page=o,$.size=h,M(t)},{lp:!0}),F(),t.__njCols&&t.__njCols.pending()}catch(s){if(!q("rc-pending",r))return;R(s);let d=t.querySelector("#rp-tbody");if(d&&d.querySelector(".spin")){let o=d.querySelector("td")?d.querySelector("td").colSpan:8;d.innerHTML=`<tr><td colspan="${o}" class="empty">\u0E42\u0E2B\u0E25\u0E14\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 <button type="button" class="btn btn-sm btn-o" data-ld-retry>\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button></td></tr>`,d.querySelector("[data-ld-retry]").onclick=()=>{d.innerHTML=`<tr><td colspan="${o}" class="load-row"><div class="spin"></div></td></tr>`,M(t)}}}}async function wt(t){let e=t.target.closest("[data-backacc]");if(!e)return;if(t.preventDefault(),t.stopPropagation(),!A()){k("\u0E40\u0E09\u0E1E\u0E32\u0E30 SUPER_ADMIN \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19","err");return}let r=e.dataset.inv;if(!r){k("\u0E44\u0E21\u0E48\u0E1E\u0E1A INVOICE \u0E02\u0E2D\u0E07\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49","err");return}let s=e.dataset.no||"";if(await Y("\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A ACCOUNTING","\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E22\u0E49\u0E2D\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B ACCOUNTING \u0E43\u0E0A\u0E48\u0E2B\u0E23\u0E37\u0E2D\u0E44\u0E21\u0E48?"+(s?"<br>\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 INVOICE <b>"+i(s)+"</b> \u0E08\u0E30\u0E16\u0E39\u0E01\u0E43\u0E0A\u0E49\u0E15\u0E48\u0E2D <b>\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02\u0E43\u0E2B\u0E21\u0E48</b>":"")+"<br>\u0E1B\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07 : <b>ACCOUNTING &gt; SERVICE</b>"+"<br><span class=\"t-xs t-3\">INVOICE คงสถานะ POST — ต้องการแก้ไขให้กด UNPOST ใน ACCOUNTING — SERVICE</span>","\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A"))try{await U("backacc-"+r,()=>FB809(r,"\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E08\u0E32\u0E01 FINANCE \u0E44\u0E1B ACCOUNTING \u0E42\u0E14\u0E22 SUPER_ADMIN",H())),k("ย้อนกลับ ACCOUNTING — SERVICE แล้ว — INVOICE เลขเดิม คงสถานะ POST · แก้ไขให้กด UNPOST ใน ACCOUNTING — SERVICE","ok"),J&&M(J)}catch(o){R(o)}}
/* \u2550\u2550\u2550 V.522 FINANCE \u2014 RECEIPT (\u0E23\u0E2D\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30) : \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D/\u0E25\u0E33\u0E14\u0E31\u0E1A/\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19 ACCOUNTING \u2014 SERVICE (\u0E15\u0E32\u0E21\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07\u0E08\u0E23\u0E34\u0E07) + Due Date / \u0E04\u0E07\u0E04\u0E49\u0E32\u0E07 \u0E02\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30 \u00B7 \u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u2550\u2550\u2550 */
var KP522 = new Set(["\u0E19\u0E32\u0E22", "\u0E19\u0E32\u0E07", "\u0E19\u0E32\u0E07\u0E2A\u0E32\u0E27", "\u0E19.\u0E2A.", "\u0E19.\u0E2A", "mr", "mr.", "mrs", "mrs.", "ms", "ms.", "miss"]);
function KN522(t) {
  let e = String(t ?? "").trim().split(/\s+/).filter(Boolean);
  for (; e.length > 1 && KP522.has(e[0].toLowerCase()); ) e.shift();
  return e[0] || "-";
}
var RH522 =
  '<th>INVOICE NJ</th><th>DATE</th><th>\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32</th><th>\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17 INVOICE</th><th>Customer Job No.</th>' +   /* V.828 : Checkbox → INVOICE NJ → DATE → ลูกค้า → บริษัท INVOICE → คอลัมน์อื่นตามเดิม · ซ่อนเลขที่งาน (แสดงผลเท่านั้น) */
  '<th>\u0E40\u0E25\u0E02\u0E43\u0E1A\u0E02\u0E19\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32</th><th>Invoice \u0E15\u0E49\u0E19\u0E17\u0E32\u0E07 (Source)</th><th>House B/L No.</th><th>Master B/L No.</th>' +
  '<th class="r">Service charge</th><th class="r">Advance</th><th class="r">VAT 7%</th><th class="r">Amount</th><th class="r">WHT 3%</th>' +
  '<th class="r" title="Net Payable = Gross \u2212 WHT">Total Amount</th><th>\u0E0A\u0E37\u0E48\u0E2D USER</th><th>Billing Note no.</th><th class="nowrap">Case\u200B</th>';   /* V.826 (RUN-830) : + Case ต่อจาก Billing Note no. */   /* V.678 : ไม่แสดง Due Date / คงค้าง (FINANCE — RECEIPT) */
/* ═══ V.916 · FINANCE — RECEIPT : ย้ายปุ่ม MAERSK เดิมไปอยู่ขวาของปุ่ม "คอลัมน์" ในแถวเดียวกับ EXPORT EXCEL
   · ย้ายทั้งกล่อง .ch-tools (ปุ่ม + Dropdown + ตัวรับ Event เดิมที่ผูกไว้กับกล่อง) จึงไม่กระทบการทำงานและไม่เกิดปุ่มซ้ำ
   · ปุ่มอื่นในกล่องยังถูกซ่อนตามเดิม (rc502-hide) · ปุ่ม "คอลัมน์" ถูกวางเข้าแถวแบบไม่พร้อมกัน จึงเฝ้าดูและจัดตำแหน่งซ้ำ ═══ */
function MV916(root) {
  try {
    var mk = root.querySelector('.tool-menu [data-menu="maersk"]'), box = mk && mk.closest(".ch-tools");
    if (!box) return;
    var pane = root.querySelector("#rc-pending:not([hidden])") || root.querySelector("#rc-issued:not([hidden])") || root;
    var bar = pane.querySelector(".ch-panel .fbar") || pane.querySelector(".fbar");
    if (!bar) return;
    box.classList.add("mk916"); box.classList.remove("rc502-hide");
    var put = function () {
      var col = bar.querySelector("[data-colmg]");
      if (col) { if (col.nextElementSibling !== box) col.insertAdjacentElement("afterend", box); }
      else if (box.parentNode !== bar) bar.appendChild(box);
    };
    put();
    if (!bar.__mk916) {
      bar.__mk916 = 1;
      var mo = new MutationObserver(function () { put(); });
      mo.observe(bar, { childList: !0 }); setTimeout(function () { mo.disconnect(); }, 20000);
    }
  } catch (e916) {}
}
function RE522(v, w) {
  return `<td class="ellip" style="max-width:${w}px" title="${i(v || "")}">${i(v || "-")}</td>`;
}
/* ═══ V.826 (RUN-830) FINANCE → RECEIPT (รอรับชำระ) : คอลัมน์ "Case" ต่อจาก "Billing Note no."
   ค่า = case_no จาก njacc_receipt_pending (njacc_jobs.case_no ของ job_id ของแถว — MAERSK → Bulk Case บันทึกค่านี้) · ไม่มี JOB / ไม่มีค่า = "-"
   หน้าเปิดอยู่ : Realtime njacc:jobs (job_changed · กลไกเดิมของระบบ) → JOB ในหน้าที่แสดงเปลี่ยน = โหลดรายการเดิมใหม่ (คงหน้า / ตัวกรอง / รายการที่เลือก) · แท็บซ่อน = โหลดเมื่อกลับมา
   ไม่เปลี่ยน EXPORT EXCEL / PDF / ใบเสร็จ / ยอดเงิน · ชื่อใน Layout = "Case" + U+200B (เหมือน ACCOUNTING V.825 · Layout ที่บันทึกไว้แทรกต่อจาก Billing Note no.) ═══ */
function CS830(o) { let c = o && o.case_no != null ? String(o.case_no).trim() : ""; return `<td class="nowrap" data-l="Case">${c ? i(c) : "-"}</td>`; }
function RT830(t, reload, tab) {
  if (!t || t.__rt830) return; t.__rt830 = 1; let tm = null, pend = !1;
  let off = () => { window.removeEventListener("njacc:jobs-changed", on); document.removeEventListener("visibilitychange", vis); };
  let go = () => { tm = null; if (!t.isConnected) { off(); return; } if (tab() !== "pending") return; if (document.hidden) { pend = !0; return; } try { reload(); } catch (e) {} };
  let on = (ev) => {
    if (!t.isConnected) { off(); return; }
    let ids = (ev && ev.detail && Array.isArray(ev.detail.ids) && ev.detail.ids.length) ? ev.detail.ids.map(String) : ["*"];
    if (!ids.includes("*")) { let have = new Set([...t.querySelectorAll("#rp-tbody tr[data-job800]")].map((r) => r.dataset.job800).filter(Boolean)); if (!ids.some((x) => have.has(x))) return; }
    tm || (tm = setTimeout(go, 1500));
  };
  let vis = () => { if (!document.hidden && pend) { pend = !1; go(); } };
  window.addEventListener("njacc:jobs-changed", on); document.addEventListener("visibilitychange", vis);
}
function RR522(o) {
  let net = o.net_payable != null ? o.net_payable : Number(o.total_amount) - Number(o.wht_amount);
  return (
    `<td class="nowrap col-inv">${o.invoice_no ? `<span class="t-b">${i(o.invoice_no)}</span>` : '<span class="t-3">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01 INV</span>'}${o.source_invoice_no ? `<div class="inv-src" title="\u0E40\u0E25\u0E02 Invoice \u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A\u0E40\u0E14\u0E34\u0E21/\u0E15\u0E49\u0E19\u0E17\u0E32\u0E07">SRC: ${i(o.source_invoice_no)}</div>` : ""}${S997(o)}${o.src823 ? `<div>${BG823(o)}</div>` : ""}</td>` +   /* V.828 : INVOICE NJ (ป้าย EXCEL / รอตรวจสอบ ย้ายจากคอลัมน์เลขที่งาน) */
    `<td class="nowrap">${o.invoice_date ? N(o.invoice_date) : ""}</td>` +   /* V.828 : DATE = วันที่ INVOICE NJ (INVOICE ในระบบ = invoice_date · นำเข้า Excel = คอลัมน์ Date) · ไม่มี = ว่าง */
    RE522(o.customer_name, 180) + RE522(o.company_invoice, 130) + RE522(o.customer_job_no, 120) +
    RE522(o.customs_declaration_no, 130) + RE522(o.source_invoice_no, 120) + RE522(o.house_bl_no, 130) + RE522(o.master_bl_no, 130) +
    `<td class="r">${u(o.service_amount)}</td><td class="r">${u(o.advance_amount)}</td><td class="r">${u(o.vat_amount)}</td>` +
    `<td class="r">${u(o.subtotal)}</td><td class="r">${u(o.wht_amount)}</td>` +
    `<td class="r t-b" title="Gross ${u(o.total_amount)} \u2212 WHT ${u(o.wht_amount)}">${u(net)}</td>` +
    `<td class="nowrap" title="\u0E1C\u0E39\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19">${i((o.created_by_nickname&&String(o.created_by_nickname).trim())||KN522(o.created_by_name))}</td>` +
    (o.billing_note_no ? `<td class="nowrap t-b">${i(o.billing_note_no)}</td>` : '<td class="nowrap">-</td>') +
    CS830(o) +   /* V.826 (RUN-830) : Case */
    ""   /* V.678 : Due Date / คงค้าง ไม่แสดง */
  );
}


/* ═══ V.678 FINANCE — RECEIPT / ADVANCE : หน้ารายงาน (อ่านอย่างเดียว · UNPOST เท่านั้น) + ช่องค้นหา ลูกค้า / บริษัท / INVOICE NO. / Customer Job No. ═══ */
var FL678 = [["f678_customer", "ลูกค้า"], ["f678_company", "บริษัท"], ["f678_invoice", "INVOICE NO."], ["f678_cjob", "Customer Job No."]];
function FI678(st, at) { ST678(); return FL678.map(([k, l]) => (k === "f678_customer" || k === "f678_company") ? SE797(st, at, k) /* V.797 */ : `<input class="inp inp678" data-${at}="${k}" value="${i((st && st[k]) || "")}" placeholder="${l}" title="ค้นหา ${l} (บางส่วนของข้อความได้)">`).join(""); }
function FR678(t, at, st) { t.querySelectorAll(`[data-${at}^="f678_"]`).forEach((x) => { st[x.getAttribute("data-" + at)] = x.value.trim(); }); }
function FP678(st) { let o = {}; FL678.forEach(([k]) => { let v = String((st && st[k]) || "").trim(); if (!v) return; if (k === "f678_customer" || k === "f678_company") { if (v.slice(0, 2) === "n:") { o[k === "f678_customer" ? "f833_customer_names" : "f833_company_names"] = [v.slice(2)]; return; } let a = v.split(",").map((x) => x.trim()).filter(Boolean); a.length && (o[k === "f678_customer" ? "f797_customer_ids" : "f797_company_ids"] = a); } else o[k] = v; }); return o; }   /* V.797 : Dropdown = id ตรงตัว · V.829 (RUN-833) : "n:" = ชื่อตรงตัว (INVOICE ในระบบ + รายการ UPLOAD EXCEL) */
function FK678(bar, go) { bar && bar.addEventListener("keydown", (e) => { if (e.key !== "Enter" || !e.target.classList.contains("inp678")) return; e.preventDefault(); let b = bar.querySelector(go); b && b.click(); }); }
function ST678() { try { if (document.getElementById("st678-css")) return; let s = document.createElement("style"); s.id = "st678-css";
  s.textContent = ".fbar .inp678{width:150px;min-width:120px;flex:0 1 150px}.rc502 tbody tr,.rc502 tbody td{cursor:default!important}.btn.un678{background:#DC2626!important;color:#fff!important;border-color:#DC2626!important;font-weight:700}.btn.un678:hover:not(:disabled){background:#B91C1C!important;border-color:#B91C1C!important}"; document.head.appendChild(s); } catch (e) {} }
var KP530=(t,s)=>{let g=t.querySelector("#rp-kpi");if(!g)return;if(!A()||!(s&&s.kpi)){g.innerHTML="";g.hidden=!0;g.style.display="none";return}g.hidden=!1;g.style.display="";/* V.819 (RUN-824) : การ์ดสรุปยอดเฉพาะ SUPER_ADMIN · Server ส่ง kpi เฉพาะ SUPER_ADMIN */let k=s&&s.kpi||{},c=x=>(Number(x)||0).toLocaleString("th-TH"),m=x=>u(Number(x)||0);g.innerHTML='<div class="kpi-row">'+[["Total Job",c(k.total_job),"var(--blue-600)",""],["Total Over Due",c(k.total_overdue),"var(--red-600)","INVOICE \u0E17\u0E35\u0E48\u0E40\u0E25\u0E22\u0E27\u0E31\u0E19\u0E04\u0E23\u0E1A\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E0A\u0E33\u0E23\u0E30 (Due Date) \u0E41\u0E25\u0E30\u0E22\u0E31\u0E07\u0E21\u0E35\u0E22\u0E2D\u0E14\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07"],["Service Charge",m(k.service_charge),"var(--acc-service)",""],["Advance Charge",m(k.advance_charge),"var(--acc-advance)",""],["VAT",m(k.vat),"var(--purple-600)",""],["Total Amount",m(k.total_amount),"var(--green-600)","Total Amount = \u0E22\u0E2D\u0E14\u0E2A\u0E38\u0E17\u0E18\u0E34\u0E2B\u0E25\u0E31\u0E07\u0E2B\u0E31\u0E01 WHT (Net Payable) \u0E02\u0E2D\u0E07 INVOICE \u0E17\u0E35\u0E48\u0E23\u0E2D\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30"]].map(([l,v,cc,ti])=>`<div class="kpi" style="--kpi-c:${cc}" title="${ti}"><div class="lb">${l}</div><div class="v">${v}</div></div>`).join("")+"</div>"};
/* ═══ V.803 · RESET SEARCH เมื่อสลับโหมด (FINANCE — RECEIPT) : เข้าจากโหมดอื่น = ค่าค้นหา / Dropdown / วันที่ ทุกช่องของทั้ง 2 แถบ = ค่าเริ่มต้น + หน้า 1 (ไม่แตะจำนวนต่อหน้า / แถบ / รายการที่เลือก) · สลับแถบในหน้าเดิม = gt() เดิม ไม่ล้าง ═══ */
function RN803(t) { try { if (L.rs803) [$, b].forEach((st) => Object.keys(st).forEach((k) => { k !== "size" && (st[k] = k === "page" ? 1 : ""); })); } catch (e) {} return gt(t); }
export{RN803 as render,AX1011 as cancelTab1011/* V.1011 */};
/* ═══ V.844 (RUN-844) · เลือกเอกสาร SERVICE / ADVANCE / ทั้งคู่ + ออก ADVANCE ที่ค้างจากใบ RCP เดิม ═══ */
function MD844(docs, m) { let a = (docs || []).some((d) => d.kind === "ADV"), s = (docs || []).some((d) => d.kind !== "ADV"); return a && s && (m === "S" || m === "A") ? m : "B"; }
function FD844(docs, m) { return m === "S" ? docs.filter((d) => d.kind !== "ADV") : m === "A" ? docs.filter((d) => d.kind === "ADV") : docs; }
function ST844() {
  if (document.getElementById("st844-css")) return;
  let s = document.createElement("style"); s.id = "st844-css";
  s.textContent = ".sw844{display:inline-flex;gap:0;margin-left:12px;border:1px solid #fff;border-radius:6px;overflow:hidden;vertical-align:middle}.sw844 button{border:0;background:transparent;color:#fff;font-size:12px;font-weight:700;padding:5px 10px;cursor:pointer}"
    + ".sw844 button.on{background:#fff;color:#12305f}.ch844{position:fixed;z-index:3400;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.25);padding:4px;display:grid;gap:2px;min-width:170px}"
    + ".ch844 button{border:0;background:#fff;text-align:left;padding:8px 10px;border-radius:6px;font-size:13px;font-weight:600;color:#0f172a;cursor:pointer}.ch844 button:hover{background:#eff6ff}"
    + ".btn.ia844{display:block;margin-top:4px;background:#ea580c!important;border:1px solid #ea580c!important;color:#fff!important;font-weight:700;font-size:12px;height:28px;padding:0 10px;border-radius:6px}"
    + ".ia844-t td,.ia844-t th{font-size:12.5px}.ia844-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 10px}.ia844-k>div{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px}"
    + ".ia844-k span{display:block;font-size:11.5px;color:#64748b;font-weight:600}.ia844-k b{font-size:14px;color:#0f172a}@media (max-width:640px){.btn.ia844{display:none!important}.ia844-k{grid-template-columns:1fr 1fr}}";
  document.head.appendChild(s);
}
function SW844(all, md, go) {   /* แถบเลือกเอกสารในหน้า PREVIEW (เฉพาะเมื่อมีทั้ง SERVICE และ ADVANCE) */
  let w = document.getElementById("pv813"); if (!w || !(all.some((d) => d.kind === "ADV") && all.some((d) => d.kind !== "ADV"))) return; ST844();
  let t = w.querySelector(".pv813-t"); if (!t) return;
  let b = document.createElement("span"); b.className = "sw844"; b.setAttribute("role", "group"); b.setAttribute("aria-label", "เลือกเอกสาร");
  b.innerHTML = [["B", "SERVICE + ADVANCE"], ["S", "เฉพาะ SERVICE"], ["A", "เฉพาะ ADVANCE"]].map(([v, l]) => `<button type="button" data-m844="${v}" class="${v === md ? "on" : ""}">${l}</button>`).join("");
  b.onclick = (ev) => { let x8 = ev.target.closest && ev.target.closest("[data-m844]"); x8 && x8.dataset.m844 !== md && go(x8.dataset.m844); };
  t.appendChild(b);
}
function CH844(b, key, fn) {   /* ปุ่ม PRINT / SAVE PDF ในแถว : มีทั้ง RCP + ADV = เลือกก่อน */
  let ps = String(key || "").split(",").filter(Boolean), A8 = ps.filter((z) => /^x?adv:/.test(z)), S8 = ps.filter((z) => !/^x?adv:/.test(z));
  if (!A8.length || !S8.length) { fn(key); return; }
  ST844(); let old = document.querySelector(".ch844"); old && old.remove();
  let m = document.createElement("div"); m.className = "ch844"; m.setAttribute("role", "menu");
  m.innerHTML = '<button type="button" data-c844="B">SERVICE + ADVANCE</button><button type="button" data-c844="S">เฉพาะ SERVICE</button><button type="button" data-c844="A">เฉพาะ ADVANCE</button>';
  document.body.appendChild(m); let r = b.getBoundingClientRect(); m.style.top = Math.min(window.innerHeight - 130, r.bottom + 4) + "px"; m.style.left = Math.max(8, Math.min(window.innerWidth - 190, r.left)) + "px";
  let close = () => { m.remove(); document.removeEventListener("mousedown", out, !0); document.removeEventListener("keydown", esc, !0); };
  let out = (ev) => { m.contains(ev.target) || close(); }, esc = (ev) => { ev.key === "Escape" && close(); };
  setTimeout(() => { document.addEventListener("mousedown", out, !0); document.addEventListener("keydown", esc, !0); }, 0);
  m.onclick = (ev) => { let c = ev.target.closest && ev.target.closest("[data-c844]"); if (!c) return; let v = c.dataset.c844; close(); fn(v === "S" ? S8.join(",") : v === "A" ? A8.join(",") : key); };
}
async function IA844(t, rid) {   /* ออก ADVANCE ที่ค้างของใบ RCP เดิม (ระบบเก่า) — ยืนยันครั้งเดียว = ADV ต่อลูกค้า 1 ใบ · ไม่ออก SERVICE ซ้ำ · Server ตรวจ / ล็อก / กันซ้ำ */
  ST844(); ST814();
  let st = { h: null, pv: null, busy: !1, req: RQ795(), done: null };
  let body = document.createElement("div"); body.className = "rcp795-m";
  body.innerHTML = `<div id="ia844-form"><div class="rcp795-f"><label>วันที่ใบรับเงินสำรองจ่าย <span class="req">*</span><input type="date" class="inp" id="ia844-date" value="${TD795()}" min="2026-11-01"></label>`
    + `<label>วิธีรับชำระ <span class="req">*</span><select class="sel" id="ia844-method">${PM795.map((p) => `<option value="${p[0]}">${i(p[1])} (${i(p[2])})</option>`).join("")}</select></label></div>`
    + `<div id="ia844-sum" class="rcp795-sum"><div class="load-row"><div class="spin"></div></div></div></div><div id="ia844-doc" hidden></div>`;
  let foot = document.createElement("div"); foot.className = "rcp795-foot";
  foot.innerHTML = '<button class="btn btn-o" data-close>ยกเลิก</button><button class="btn btn-o" id="ia844-pv" disabled>👁 PREVIEW ADVANCE</button><button class="btn btn-p" id="ia844-ok" disabled>✅ ยืนยันออก ADVANCE</button>';
  Q({ title: "ออก ADVANCE ที่ค้าง — ใบรับเงินสำรองจ่าย (ADV)", body, footer: foot, fullscreen: !0, wide: !0 });
  let q = (s) => body.querySelector(s) || foot.querySelector(s), sum = q("#ia844-sum"), pf = q("#ia844-form"), pd = q("#ia844-doc");
  let back = () => { pd.hidden = !0; pd.innerHTML = ""; pf.hidden = !1; };
  let showDocs = async (docs, o) => { pf.hidden = !0; pd.hidden = !1; pd.innerHTML = '<div class="load-row"><div class="spin"></div></div>'; await RW795(docs, Object.assign({ back }, o), pd); };
  let G = () => (st.pv && st.pv.groups || []).filter((g) => g.adv), bad = () => G().some((g) => g.customer_status && g.customer_status !== "OK");
  let nI = () => G().reduce((s, g) => s + Number(g.adv.count || 0), 0), tot = () => G().reduce((s, g) => s + C795(g.adv.total), 0) / 100;
  let sync = () => { let ok = !!st.pv && G().length > 0 && !st.busy && !st.done; q("#ia844-pv").disabled = !ok; q("#ia844-ok").disabled = !ok || bad() || !q("#ia844-date").value || !q("#ia844-method").value; };
  let draw = () => {
    let h = st.h, er = (st.pv && st.pv.errors) || [], gs = G();
    sum.innerHTML = `<div class="ia844-k"><div><span>SERVICE RECEIPT (เดิม · ไม่เปลี่ยน)</span><b>${i(h.receipt_no)}</b></div><div><span>CUSTOMER</span><b>${i(h.customer_name || "-")}</b></div>`
      + `<div><span>INVOICE ที่พร้อมออก ADVANCE</span><b>${N811(nI())} รายการ</b></div><div><span>ยอด ADVANCE รวม</span><b>${M795(tot())}</b></div></div>`
      + `<div class="rcp795-hd">ใบรับเงินสำรองจ่ายที่จะออก : ADVANCE (ADV) <b>${gs.length}</b> ฉบับ (ต่อลูกค้า 1 ใบ) · INVOICE ใน ${i(h.receipt_no)} ทั้งหมด ${N811(h.item_count)} · ไม่มียอด ADVANCE ${N811(h.no_adv)}`
      + ((h.adv_done || []).length ? ` · ออก ADV ไปแล้ว : ${i(h.adv_done.join(", "))}` : "") + `</div>`
      + (er.length ? `<div class="rcp795-err"><b>ออกไม่ได้ ${er.length} รายการ :</b><ul>${er.map((e) => `<li>${i(e.invoice_no || "")} — ${i(e.reason || "")}</li>`).join("")}</ul></div>` : "")
      + (!gs.length ? '<div class="rcp795-err">ไม่มี ADVANCE ที่ค้างออกสำหรับใบเสร็จนี้</div>' : "")
      + gs.map((g, n) => `<div class="rcp795-g"><div class="rcp795-gh"><b>${i(g.customer_name || "-")}</b>${g.customer_status && g.customer_status !== "OK" ? ` <span class="rcp795-err" style="display:inline-block;padding:2px 8px">ยังไม่ได้ยืนยัน CUSTOMER</span> <button type="button" class="btn btn-sm cu836" data-c844u='${i(JSON.stringify(g.customer_keys || [g.customer_key]))}'>ตรวจสอบ / แก้ไข CUSTOMER</button>` : ""}</div>`
        + `<table class="tbl rcp795-t ia844-t"><thead><tr><th>No.</th><th>Invoice</th><th>Invoice Date</th><th class="r">Advance Amount</th></tr></thead><tbody>`
        + (g.adv.items || []).map((z, j) => `<tr><td>${j + 1}</td><td>${i(z.invoice_no)}</td><td>${D795(z.invoice_date)}</td><td class="r">${M795(z.amount)}</td></tr>`).join("")
        + `<tr class="t-b"><td colspan="3" class="r">รวม ${N811(g.adv.count)} INVOICE</td><td class="r">${M795(g.adv.total)}</td></tr></tbody></table></div>`).join("");
    sum.querySelectorAll("[data-c844u]").forEach((b) => { b.onclick = async () => { try { let m = await import("./adv-legacy-L836.js"); (await m.cust836(JSON.parse(b.dataset.c844u), {})) && load(); } catch (e) { k("เปิดหน้าต่าง CUSTOMER ไม่สำเร็จ — " + (e && e.message || e), "err"); } }; });
    sync();
  };
  let load = async () => {
    try {
      st.h = await V("njacc_rcp844_adv_ids", { p: { id: rid } });
      let ids = st.h.rx_ids || [];
      st.pv = ids.length ? await V("njacc_rcp835_preview", { p: { rx_ids: ids } }) : { errors: [], groups: [] };
      let pm = q("#ia844-method"); pm && st.h.payment_method && !pm.dataset.set && (pm.value = st.h.payment_method, pm.dataset.set = "1");
      draw();
    } catch (e) { sum.innerHTML = `<div class="rcp795-err">${i(/PGRST202|schema cache|Could not find the function/i.test(String(e && e.message || e)) ? "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-844)" : RE795(e))}</div>`; sync(); }
  };
  let docsS = (d, m) => { let I = IS795(x); return G().map((g, n) => ({ kind: "ADV", pk: "A" + n, receipt_no: "SAMPLE", receipt_date: d, payment_method: m, issuer: I, credit: g.adv.credit, status: "ACTIVE",
    customer: { name: g.customer_name, tax_id: g.customer_tax_id, branch_code: g.customer_branch, address: g.customer_address },
    items: (g.adv.items || []).map((z, j) => ({ no: j + 1, invoice_no: z.invoice_no, invoice_date: z.invoice_date, description: "Advance Charge", amount: z.amount })), total: g.adv.total })); };
  let issue = async () => {
    if (st.busy || st.done) return null; let d = q("#ia844-date").value, m = q("#ia844-method").value;
    if (!d || !m) { k("กรุณาเลือกวันที่และวิธีรับชำระ", "err"); return null; }
    if (bad()) { k("กรุณาตรวจสอบ / ยืนยัน CUSTOMER ก่อนออก ADVANCE", "err"); return null; }
    st.busy = !0; sync(); let ok = q("#ia844-ok"); ok.textContent = "กำลังบันทึก…";
    try {
      let exp = (st.pv.groups || []).flatMap((g) => (g.all || []).map((z) => ({ invoice_amount: z.invoice_amount, wht_amount: z.wht_amount, received: z.received, adv_amount: z.adv_amount, invoice_no: z.invoice_no, rx823_id: z.rx823_id, customer_key: z.customer_key || g.customer_key, cust_ver: z.cust_ver })));
      if (exp.some((z) => Number(z.received) || Number(z.invoice_amount))) throw new Error("พบยอด SERVICE ที่ยังไม่ออกในรายการ — กรุณาออกจากแท็บ รอรับชำระ");   /* ปุ่มนี้ออกเฉพาะ ADVANCE */
      let r = await V("njacc_rcp835_issue", { p: { request_id: st.req, invoice_ids: [], rx_ids: exp.map((z) => z.rx823_id), receipt_date: d, payment_method: m, issuer: IS795(x), expected: exp, link_rcp: { id: rid } } });
      let advs = (r && r.advs) || []; if (!advs.length || (r.receipts || []).length) throw new Error("Database ไม่ยืนยันผลการออก ADVANCE");
      st.done = advs; ok.textContent = "✅ ออกแล้ว";
      sum.innerHTML = `<div class="rcp795-okbox" id="ia844-done"><b>✅ ออก ADVANCE สำเร็จ ${advs.length} ฉบับ</b> — ${advs.map((a) => `<b>${i(a.receipt_no)}</b> (${N811(a.count)} INVOICE · ${M795(a.total)})`).join(" · ")} · คู่กับ ${i(st.h.receipt_no)} (SERVICE ไม่เปลี่ยน)</div>`
        + `<div style="margin-top:8px"><button type="button" class="btn btn-p" id="ia844-open">📄 ดู / พิมพ์ / ดาวน์โหลด (เลือก SERVICE / ADVANCE / ทั้งคู่)</button></div>`;
      q("#ia844-open").onclick = () => openD();
      k("ออก ADVANCE " + advs.map((a) => a.receipt_no).join(", ") + " แล้ว", "ok");
      try { t.isConnected && t.__ld811 && t.__ld811(); OP797(t, !0); } catch (e) {}
      return advs;
    } catch (e) {
      let msg = RE795(e); k("ออก ADVANCE ไม่สำเร็จ — " + msg, "err"); ok.textContent = "✅ ยืนยันออก ADVANCE"; st.busy = !1;
      if (/NJACC_RCP_(CHANGED|INVALID)|NJACC_CUST836/.test(String(e && e.message || e))) { st.req = RQ795(); await load(); sum.insertAdjacentHTML("afterbegin", `<div class="rcp795-err">${i(msg)}</div>`); }
      return null;
    } finally { st.busy = !1; sync(); }
  };
  let openD = async (pr, md) => { try { let docs = await RL795(["xl:" + rid + st.done.map((a) => ",xadv:" + a.id).join("")]); await showDocs(docs, { sample: !1, m844: md || "A" });
      if (pr) { let dd = FD844(docs, MD844(docs, md || "A")); (await PX869(dd, FX814(dd), null, !1)) || RX795(dd.map((d) => RF795(d, !1)).join(""), FX814(dd)); } }   /* V.870 */
    catch (e) { back(); k("เปิดเอกสารไม่สำเร็จ — " + RE795(e), "err"); } };
  q("#ia844-date").onchange = sync; q("#ia844-method").onchange = sync;
  q("#ia844-pv").onclick = async () => { let d = q("#ia844-date").value, m = q("#ia844-method").value; if (!st.pv || !d || !m) { k("กรุณาเลือกวันที่และวิธีรับชำระ", "err"); return; }
    let after = async (pr) => { if (!(await ASK814(`ออกใบรับเงินสำรองจ่าย ADVANCE (ADV) <b>${G().length} ฉบับ</b> · ${N811(nI())} INVOICE · ${M795(tot())}<br>ออกเลข ADV จริงจากตัวนับกลาง และล็อกข้อมูลทันที · SERVICE ${i(st.h.receipt_no)} ไม่เปลี่ยน`))) return; let r = await issue(); r && (await openD(pr, "A")); };
    await showDocs(docsS(d, m), { sample: !0, commit: () => after(!1), printX: () => after(!0) }); };
  q("#ia844-ok").onclick = async () => {
    let yes = await new Promise((res) => { let old = pf.querySelector(".rcp795-ask"); old && old.remove(); let a = document.createElement("div"); a.className = "rcp795-ask";
      a.innerHTML = `<div>ออกใบรับเงินสำรองจ่าย ADVANCE (ADV) <b>${G().length} ฉบับ</b> · ${N811(nI())} INVOICE · ยอดรวม <b>${M795(tot())}</b><br>ระบบจะออกเลข ADV จริงจากตัวนับกลาง และล็อกข้อมูลทันที · SERVICE ${i(st.h.receipt_no)} ไม่ออกซ้ำ / ไม่เปลี่ยน</div><div style="margin-top:8px;display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn btn-o" data-n>ยกเลิก</button><button type="button" class="btn btn-p" data-y id="ia844-yes">ยืนยัน</button></div>`;
      sum.insertAdjacentElement("beforebegin", a); a.querySelector("[data-n]").onclick = () => { a.remove(); res(!1); }; a.querySelector("[data-y]").onclick = () => { a.remove(); res(!0); }; });
    yes && (await issue());
  };
  await load();
}

/* ═══ V.843 · ใบเสร็จที่ออกแล้ว : ยอดของใบเสร็จแถวนั้น — Service ก่อน VAT / Advance / Vat 7% / Total Amount / Tax (3%) / Payment Received
   ใบ ADVANCE ที่คู่กับ RCP จะไม่มีแถวของตัวเอง (V.841) → รวมยอดในแถว RCP ครั้งเดียว ไม่นับซ้ำ ═══ */
function VL843(o, adv) {
  o = o || {};
  let num = (x) => (x == null || x === "" || !isFinite(Number(x)) ? null : Number(x));
  let advv = num(o.adv_total) || 0;   /* V.849 : SERVICE + ADVANCE ที่ผูก INVOICE ชุดเดียวกัน = 1 แถว (ยอด ADV ของใบคู่อยู่ในแถวเดียวกัน · ไม่มีแถว ADV ซ้ำ) */
  if (adv) return { svc: 0, advv, vat: 0, tot: advv, tax: 0, pay: advv };
  let inv = num(o.invoice_amount) || 0, tax = num(o.wht_amount) || 0, svc = num(o.service_amount);
  let vat = svc == null ? null : Math.round((inv - svc) * 100) / 100;
  return { svc, advv, vat, tot: Math.round((inv + advv) * 100) / 100, tax, pay: Math.round(((num(o.total) != null ? num(o.total) : inv - tax) + advv) * 100) / 100 };
}
function A843(v) { return v == null ? "-" : M795(v); }
function ST843() {
  if (document.getElementById("st843-css")) return;
  let s = document.createElement("style"); s.id = "st843-css";
  s.textContent = "@media (min-width:641px){table:has(>#rc-tbody) thead th{text-align:center!important}table:has(>#rc-tbody) thead th.col-act{text-align:center!important}"
    + "#rc-tbody td.r,#rc-tbody td.m843{text-align:right!important;font-variant-numeric:tabular-nums;white-space:nowrap}#rc-tbody td.c811{text-align:left!important}}"
    + "@media (max-width:640px){tr.r811 td.m843{display:none!important}}";   /* Mobile : การ์ดเดิม (ไม่เพิ่มบรรทัดยอด) */
  document.head.appendChild(s);
}

/* ═══ V.842 · ใบเสร็จที่ออกแล้ว : ปุ่มคอลัมน์จัดการ (รายการ / แก้ไข / PREVIEW / PRINT / SAVE PDF) เท่ากัน 92 × 36 · เฉพาะ Desktop (≥ 641px) ═══ */
function ST842() {
  if (document.getElementById("st842-css")) return;
  let s = document.createElement("style"); s.id = "st842-css";
  s.textContent = "@media (min-width:641px){#rc-tbody td.col-act{white-space:nowrap!important}"
    + "#rc-tbody td.col-act>.btn{display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;width:92px!important;min-width:92px!important;max-width:92px!important;height:36px!important;min-height:36px!important;"
    + "padding:0!important;margin:0 6px 0 0!important;font-size:12px!important;font-weight:600!important;line-height:1!important;border-radius:6px!important;vertical-align:middle;white-space:nowrap;overflow:hidden}"
    + "#rc-tbody td.col-act>.btn:last-child{margin-right:0!important}"
    + "#rc-tbody td,table:has(>#rc-tbody) thead th{padding-left:7px!important;padding-right:7px!important}table:has(>#rc-tbody) thead th{white-space:normal!important;line-height:1.25}}";   /* ให้ปุ่ม 5 ปุ่มอยู่ครบในจอ 1600px โดยไม่ต้องเลื่อน */
  document.head.appendChild(s);
}

/* ═══ V.841 (RUN-841) · ใบเสร็จที่ออกแล้ว : สถานะเอกสาร SERVICE (RCP) / ADVANCE (ADV) ═══ */
function SS841(o, adv) {
  ST842();
  let b = (t, c, tt) => `<span class="bdg795" style="${c}" title="${i(tt || t)}">${t}</span>`, need = Number(o.adv_need) || 0, an = String(o.adv_no || "");
  let s = adv ? b("ออก ADVANCE แล้ว", "background:#dcfce7;color:#166534", "RECEIPT ADVANCE " + (o.receipt_no || ""))
    : an && !need ? b("ออกครบ 2 ประเภท", "background:#dcfce7;color:#166534", "SERVICE " + (o.receipt_no || "") + " · ADVANCE " + an)
    : need ? b("ค้าง ADVANCE", "background:#ffedd5;color:#9a3412", "ยังไม่ออกใบรับเงินสำรองจ่าย " + need.toLocaleString("th-TH") + " INVOICE — ออกได้ที่แท็บ รอรับชำระ")
    : b("ออกใบเสร็จแล้ว", "", "SERVICE " + (o.receipt_no || ""));
  if (!adv && need && o.kind === "XLS" && CAN795()) s += `<button type="button" class="btn btn-sm ia844" data-ia844="${i(o.receipt_id || "")}" title="ออกใบรับเงินสำรองจ่าย (ADV) ที่ค้างของ ${i(o.receipt_no || "")} — ไม่ออก SERVICE ซ้ำ">ออก ADVANCE</button>`;   /* V.844 */
  if (!adv && (an || need)) s += `<div style="font-size:11px;color:#475569;margin-top:2px;white-space:normal">SERVICE ${i(o.receipt_no || "")} · ADVANCE ${an ? i(an) : "ยังไม่ออก"}${an && need ? " · ค้าง " + need.toLocaleString("th-TH") + " INVOICE" : need ? " (" + need.toLocaleString("th-TH") + " INVOICE)" : ""}</div>`;
  return s;
}

/* ═══ V.838 (RUN-838) · ระบบเก่า : ป้ายสถานะ SERVICE / ADVANCE ต่อแถว (เฉพาะกรณีออกไปแล้วบางส่วน / ADVANCE อย่างเดียว) ═══ */
function BS838(o) {
  let z = o && o.rx838; if (!z) return "";
  let tag = (t, tt, c) => `<span class="b838" style="display:inline-block;margin:2px 0 0 4px;padding:0 6px;border-radius:999px;font-size:10.5px;font-weight:700;${c}" title="${i(tt)}">${t}</span>`;
  let ok = "background:#dcfce7;color:#166534", wait = "background:#ffedd5;color:#9a3412", hold = "background:#ede9fe;color:#6d28d9";
  let s = "";
  if (z.svc_st === "DONE") s += tag("SERVICE ออกแล้ว", "SERVICE ออกใบเสร็จแล้ว (" + (z.svc_no || "-") + ")", ok);
  if (z.svc_st === "HOLD") s += tag("SERVICE รอตรวจสอบ", z.svc_no || "", hold);
  if (z.adv_st === "DONE") s += tag("ADVANCE ออกแล้ว", "ADVANCE ออกใบรับเงินสำรองจ่ายแล้ว (" + (z.adv_no || "-") + ")", ok);
  if (z.adv_st === "HOLD") s += tag("ADVANCE รอตรวจสอบ", z.adv_no || "", hold);
  if (s && z.svc_st === "NEED") s += tag("ค้าง SERVICE", "ออกได้เฉพาะ SERVICE ที่ค้าง", wait);
  if (s && z.adv_st === "NEED") s += tag("ค้าง ADVANCE", "ออกได้เฉพาะ ADVANCE ที่ค้าง", wait);
  if (!s && z.svc_st === "NONE" && z.adv_st === "NEED") s += tag("ADVANCE อย่างเดียว", "SERVICE = 0 · ออกใบรับเงินสำรองจ่าย ADVANCE (ADV) 1 ใบ", wait);
  return s;
}

/* ═══ V.837 (RUN-837) · FINANCE → RECEIPT : แท็บย่อย "ระบบใหม่ (ACCOUNTING) | ระบบเก่า (UPLOAD EXCEL)" ใต้แท็บรอรับชำระ / ใบเสร็จที่ออกแล้ว (รูปแบบเดียวกับ FINANCE → ADVANCE)
   ส่ง src837 ('ACC' | 'XLS') ให้ RPC เดิม (njacc_receipt_pending / njacc_rcp835_list / njacc_receipt_opts797 · Server กรอง · ไม่นับยอดซ้ำ) · สลับ = ล้าง Checkbox / ตัวกรองลูกค้า-บริษัท แล้วโหลดใหม่
   ระบบใหม่ = รายการ / สูตร / RPC ออกใบเสร็จ ACCOUNTING เดิม · ระบบเก่า = รายการ UPLOAD EXCEL · ปุ่ม UPLOAD EXCEL เฉพาะระบบเก่า (SUPER_ADMIN)
   ใบเสร็จที่ออกแล้ว (ระบบเก่า) : รายการ | แก้ไข | PREVIEW | PRINT | SAVE PDF — แก้ไข (SUPER_ADMIN) = adv-legacy-L836.js edit837 (VOID ใบเดิม + ออกใบใหม่ · RUN-837) ═══ */
/* V.997 (RUN-997) : ค้นด้วยเลข JOB ย่อยของใบแจ้งหนี้รวม — ฐานข้อมูลส่ง sub997 (เลข JOB ย่อย) / sub997_inv (เลขใบแจ้งหนี้รวม) มากับแถวที่พบ · แสดงผลเท่านั้น */
function S997(o, inv) { return o && o.sub997 ? `<div class="sub997" data-sub997 style="margin-top:2px;font-size:11.5px;font-weight:700;color:#1d4ed8;white-space:normal" title="คำค้นเป็นเลข JOB ย่อยของใบแจ้งหนี้รวม${o.sub997_inv ? " " + i(o.sub997_inv) : ""}">พบจาก JOB ย่อย: ${i(o.sub997)}${inv && o.sub997_inv ? ` <span style="font-weight:600;color:#475569">(INVOICE NJ ${i(o.sub997_inv)})</span>` : ""}</div>` : ""; }
/* V.998 (RUN-998) : รับคำค้น + แท็บจากปุ่ม "ไปที่รายการ" ของการค้นหาข้ามโหมด (DOCUMENT) — ครั้งเดียว · ภายใน 2 นาที · ไม่เรียกธุรกรรมใด */
var X998K = 0;
function X998R() {
  try {
    let v = JSON.parse(sessionStorage.getItem("nj-xs998-go") || "null");
    if (!v || v.to !== "receipt") return;
    sessionStorage.removeItem("nj-xs998-go");
    if (!(Date.now() - Number(v.at || 0) < 120000) || !v.q) return;
    SRC837 = "ACC";
    if (v.tab === "drf931") { I = "drf931"; DQ931.q = String(v.q); DQ931.page = 1; X998K = 1; }
    else if (v.tab === "issued") { I = "issued"; b.q = String(v.q); b.page = 1; }
    else if (v.tab === "cx941") { I = "cx941"; Object.assign(X942, { q: String(v.q), cust: "", comp: "", inv: "", cjob: "", page: 1 }); }   /* V.1013 : Global Search → FINANCE — RECEIPT > ยกเลิก */
    else { I = "pending"; $.q = String(v.q); $.page = 1; }
  } catch (e) {}
}
var SRC837 = "ACC";
function et(p) { return et0(Object.assign({}, p, { src837: SRC837 })); }   /* njacc_receipt_pending + แท็บย่อย */
function ST837R() {
  if (document.getElementById("st837r")) return;
  let s = document.createElement("style"); s.id = "st837r";
  s.textContent = ".sw837{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 4px;font-size:13px}.sw837>span{font-weight:700;color:#475569}"
    + ".sw837 button[data-sw837]{height:36px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:1px solid #17365D;background:#fff;color:#17365D;border-radius:6px;padding:0 14px;font-weight:700;cursor:pointer;font-size:13px;white-space:nowrap;line-height:1}.sw837 button[data-sw837].on{background:#17365D;color:#fff;border-color:#17365D}"
    + ".btn.hd837{background:#fff!important;border:1px solid #7c3aed!important;color:#6d28d9!important;font-weight:700;white-space:nowrap;margin-left:auto}"
    + ".btn.ed837{background:#fff!important;border:1px solid #b45309!important;color:#b45309!important;font-weight:700;margin-right:4px}.btn.ed837:hover{background:#fffbeb!important}.rp837{display:block;font-size:11px;color:#64748b;font-weight:600}"
    + '[data-src837="ACC"] #rp-up820{display:none!important}[data-src837="XLS"] #rc-issued select[data-f="customer"],[data-src837="XLS"] #rc-issued .u762-f:has(select[data-f="customer"]){display:none!important}'
    + "@media (max-width:640px){.sw837 button[data-sw837]{flex:1 1 0}.btn.hd837{margin-left:0;flex:1 1 100%}}";
  document.head.appendChild(s);
}
function SW837(t) {   /* แถบย่อย (สร้างใหม่ทุกครั้งที่วาดหน้า) */
  ST837R(); t.dataset.src837 = SRC837;
  if (!t.__sw837) {
    t.__sw837 = 1;
    t.addEventListener("click", (ev) => {
      let bt = ev.target.closest && ev.target.closest("[data-sw837],[data-h837]"); if (!bt || !t.contains(bt)) return;
      ev.preventDefault();
      if (bt.dataset.sw837) {
        if (SRC837 === bt.dataset.sw837) return;
        SRC837 = bt.dataset.sw837; SEL795.clear(); BAD795.clear();   /* Checkbox ของระบบก่อนหน้า = ล้าง */
        ["f678_customer", "f678_company"].forEach((k) => { $[k] = ""; b[k] = ""; }); b.customer = ""; $.customer = ""; $.page = 1; b.page = 1;   /* Dropdown ลูกค้า / บริษัท = ข้อมูลของระบบที่เลือก */
        gt(t); return;
      }
      import("./adv-legacy-L836.js").then((m) => m.holds837("RCP", { onDone: () => { t.isConnected && (I === "pending" ? M(t) : t.__ld811 && t.__ld811()); HC837(t); } })).catch((e) => k("เปิดรายการไม่สำเร็จ — " + (e && e.message || e), "err"));
    });
  }
  setTimeout(() => HC837(t), 0);
  return '<div class="sw837" role="tablist">' + [["ACC", "ระบบใหม่"], ["XLS", "ระบบเก่า"]].map(([v, l]) =>
    `<button type="button" role="tab" data-sw837="${v}" class="${v === SRC837 ? "on" : ""}" aria-selected="${v === SRC837}">${l}</button>`).join("")
    + (SRC837 === "XLS" && A() ? '<button type="button" class="btn btn-sm hd837" data-h837 title="INVOICE ที่นำออกจากใบเสร็จ — ตรวจสอบการรับชำระก่อนคืนเข้ารอรับชำระ (SUPER_ADMIN)">รอตรวจสอบการรับชำระ</button>' : "") + "</div>";
}
function HC837(t) {   /* จำนวน INVOICE รอตรวจสอบการรับชำระ (ระบบเก่า · SUPER_ADMIN) */
  let hb = t && t.querySelector("[data-h837]"); if (!hb) return;
  import("./adv-legacy-L836.js").then((m) => m.hcount837("RCP")).then((c) => { hb.isConnected && (hb.textContent = "รอตรวจสอบการรับชำระ (" + Number(c || 0).toLocaleString("th-TH") + ")"); }).catch(() => {});
}
function ED837(t, id, kind) {   /* แก้ไขใบเสร็จ : PREVIEW / PDF = Template RECEIPT เดิม (RW795 / RL795) · V.932 : ทุกระบบ (kind = RCP / ADV = ระบบใหม่ · XLS / XADV = ระบบเก่า) */
  kind = kind || "XLS";
  let src = kind === "ADV" || kind === "XADV" ? "ADV" : "RCP", key = (x) => (kind === "XLS" ? "xl:" : kind === "XADV" ? "xadv:" : kind === "ADV" ? "adv:" : "") + x;
  import("./adv-legacy-L836.js").then((m) => m.edit837({ src, id, sys: kind === "RCP" || kind === "ADV" ? "ACC" : "XLS", x932: !0,
    pv: (docs, o, h) => RW795(src === "ADV" ? docs.map((d) => Object.assign(d, { kind: "ADV", status: d.status || "ACTIVE" })) : docs, o, h), load: (x) => RL795([key(x)]), print: (x, b) => RPR795(key(x), b),
    onDone: () => { t.isConnected && t.__ld811 && t.__ld811(); OP797(t, !0); HC837(t); } })).catch((e) => k("เปิดหน้าต่างแก้ไขไม่สำเร็จ — " + (e && e.message || e), "err"));
}

/* V.586 · ชื่อเล่น USER เปลี่ยน (Realtime "njacc:nick" → window "njacc:nick-changed") : โหลดรายการหน้าปัจจุบันใหม่เฉพาะเมื่อหน้านี้ยังเปิดอยู่ (ไม่ดึงข้อมูลอื่นเพิ่ม) */
function NK586(el,ok,fn){try{el.__nk586&&window.removeEventListener("njacc:nick-changed",el.__nk586);let tm=0,h=el.__nk586=()=>{if(!el.isConnected||!ok()){window.removeEventListener("njacc:nick-changed",h);return}clearTimeout(tm);tm=setTimeout(()=>{try{el.isConnected&&ok()&&fn()}catch(e){}},400)};window.addEventListener("njacc:nick-changed",h)}catch(e){}}

/* \u2550\u2550\u2550 V.660 FINANCE \u2192 \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A ACCOUNTING : \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27\u0E40\u0E1B\u0E34\u0E14\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E41\u0E01\u0E49\u0E44\u0E02 JOB \u0E40\u0E14\u0E34\u0E21\u0E02\u0E2D\u0E07 ACCOUNTING \u2014 SERVICE / ADVANCE \u0E17\u0E31\u0E19\u0E17\u0E35 (\u0E14\u0E49\u0E27\u0E22 JOB ID \u0E08\u0E23\u0E34\u0E07) \u00B7 \u0E43\u0E0A\u0E49 UNPOST_TO_DRAFT \u0E40\u0E14\u0E34\u0E21 \u2550\u2550\u2550 */
function GO660(job, charge, allowed) {
  let c = String(charge || "").toUpperCase() === "ADVANCE" ? "ADVANCE" : "SERVICE";
  if (!job) return false;
  try { if (typeof allowed === "function" && !allowed("ACCOUNTING")) return false; } catch { return false; }
  try { sessionStorage.setItem("nj-acc-open660", JSON.stringify({ jobId: String(job), charge: c, at: Date.now() })); } catch { return false; }
  location.hash = "#/accounting/" + c.toLowerCase();
  return true;
}

/* ═══ V.734 FINANCE — RECEIPT / ADVANCE : EXPORT EXCEL (ข้อมูลครบทุกหน้า ตามตัวกรอง / การเรียงปัจจุบัน · อ่านอย่างเดียว ไม่แก้ข้อมูล) ═══ */
var XI734 = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="m9 12 4 5M13 12l-4 5"/></svg>';
function XS734() { try { if (document.getElementById("xl734-css")) return; let s = document.createElement("style"); s.id = "xl734-css";
  s.textContent = ".btn.xl734{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#16a34a!important;border:1px solid #15803d!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.xl734:hover:not(:disabled){background:#15803d!important}.btn.xl734:disabled{opacity:.6;cursor:wait}";
  document.head.appendChild(s); } catch (e) {} }
function XB734(id) { XS734(); return `<button type="button" class="btn btn-sm xl734" id="${id}" title="ส่งออกข้อมูลทุกหน้าตามตัวกรองปัจจุบันเป็นไฟล์ Excel">${XI734}EXPORT EXCEL</button>`; }
async function XW734(base, cols, rows) {
  let EX = await XLJ734(), wb = new EX.Workbook(), ws = wb.addWorksheet(base.replace(/^FINANCE_/, ""), { views: [{ state: "frozen", ySplit: 1 }] });
  let TH = { style: "thin", color: { argb: "FFD9E2EC" } }, BD = { top: TH, left: TH, bottom: TH, right: TH }, W = cols.map((c) => Math.max(10, String(c[0]).length + 4)), hr = ws.getRow(1);
  cols.forEach((c, j) => { let x = hr.getCell(j + 1); x.value = c[0]; x.font = { bold: !0, color: { argb: "FFFFFFFF" } }; x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF17365D" } }; x.border = BD; x.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; });
  hr.height = 30;
  rows.forEach((r, i) => { let row = ws.getRow(i + 2); cols.forEach((c, j) => { let x = row.getCell(j + 1), v = c[1](r), t = c[2], L;
    if (t === "int") { let n = Number(v); if (v == null || v === "" || !Number.isFinite(n)) { x.value = "-"; } else { x.value = n; x.numFmt = "0"; } x.alignment = { horizontal: "center", vertical: "middle" }; L = 12; }   /* V.811 : จำนวน (เต็มหน่วย) */
    else if (t === "num") { let n = Number(v); if (v == null || v === "" || !Number.isFinite(n)) { x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; } else { x.value = Math.round(n * 100) / 100; x.numFmt = "#,##0.00"; x.alignment = { horizontal: "right", vertical: "middle" }; } L = 15; }
    else if (t === "date") { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); if (m) { x.value = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); x.numFmt = "dd/mm/yyyy"; } else x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; L = 13; }
    else { let s = v == null ? "" : String(v).replace(/\s+/g, " ").trim(); x.value = s || "-"; x.alignment = { vertical: "middle", horizontal: s ? "left" : "center" }; L = String(x.value).length + 3; }
    x.border = BD; W[j] = Math.min(60, Math.max(W[j], L)); }); });
  W.forEach((w, j) => { ws.getColumn(j + 1).width = w; });
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, rows.length + 1), column: cols.length } };
  let d = new Date(), p = (n) => String(n).padStart(2, "0"), fn = base + "_" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + ".xlsx";
  let buf = await wb.xlsx.writeBuffer(), url = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), a = document.createElement("a");
  a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e3);
  return fn;
}
async function XF734(fetchPage, max) {   /* ดึงทุกหน้า (ไม่ขึ้นกับหน้าที่เปิด) · กันข้อมูลซ้ำด้วย key */
  let all = [], seen = new Set(), page = 1, total = null;
  for (; page <= 2000; page++) {
    let r = await fetchPage(page, max), rows = (r && r.rows) || [];
    total == null && (total = Number(r && r.total) || 0);
    rows.forEach((x) => { let k = x.__k734; if (k == null || !seen.has(k)) { k != null && seen.add(k); all.push(x); } });
    if (!rows.length || page * max >= total) break;
  }
  return { rows: all, total: total || 0 };
}
function XR734(t) {   /* RECEIPT (รอรับชำระ) : คอลัมน์ / ลำดับเดียวกับตาราง (RH522 / RR522) · ไม่รวมคอลัมน์จัดการ · ตัวกรองที่ค้นหาแล้ว ($) */
  let b = t.querySelector("#rp-xl734"); if (!b || b.__xl734) return; b.__xl734 = 1;
  b.onclick = async () => {
    if (b.disabled) return; b.disabled = !0; let lb = b.innerHTML; b.textContent = "กำลังส่งออก…";
    try {
      let f = { company_group: "NJ", q: $.q || null, customer_id: $.customer || null, ...FP678($) };
      let r = await XF734(async (pg, sz) => { let x = await et(Object.assign({}, f, { page: pg, size: sz })); ((x && x.rows) || []).forEach((o) => { o.__k734 = o.invoice_id || o.rx823_id || null; });   /* V.818 */ return x; }, 200);
      let cols = [["INVOICE NJ", (o) => o.invoice_no || "ยังไม่ออก INV"], ["DATE", (o) => o.invoice_date, "date"], ["ลูกค้า", (o) => o.customer_name], ["บริษัท INVOICE", (o) => o.company_invoice],   /* V.828 : ลำดับเดียวกับรายงาน · ไม่ส่งออกเลขที่งาน · DATE = วันที่ INVOICE NJ */
        ["Customer Job No.", (o) => o.customer_job_no], ["เลขใบขนสินค้า", (o) => o.customs_declaration_no], ["Invoice ต้นทาง (Source)", (o) => o.source_invoice_no], ["House B/L No.", (o) => o.house_bl_no], ["Master B/L No.", (o) => o.master_bl_no],
        ["Service charge", (o) => o.service_amount, "num"], ["Advance", (o) => o.advance_amount, "num"], ["VAT 7%", (o) => o.vat_amount, "num"], ["Amount", (o) => o.subtotal, "num"], ["WHT 3%", (o) => o.wht_amount, "num"],
        ["Total Amount", (o) => (o.net_payable != null ? o.net_payable : Number(o.total_amount) - Number(o.wht_amount)), "num"], ["ชื่อ USER", (o) => (o.created_by_nickname && String(o.created_by_nickname).trim()) || KN522(o.created_by_name)], ["Billing Note no.", (o) => o.billing_note_no], ["Case", (o) => o.case_no]];   /* V.828 (RUN-832) : + Case */
      let fn = await XW734("FINANCE_RECEIPT", cols, r.rows);
      k("ส่งออก Excel " + r.rows.length.toLocaleString("th-TH") + " รายการแล้ว (" + fn + ")", "ok");
    } catch (e) { k("ส่งออก Excel ไม่สำเร็จ — " + (e && e.message || e), "err"); }
    b.disabled = !1; b.innerHTML = lb;
  };
}
/* ═══ V.762 · FINANCE → RECEIPT (รอออกใบเสร็จ / ใบเสร็จที่ออกแล้ว) : แถบค้นหาใช้ Component กลาง (ui-dd762.js) — หัวข้อเหนือช่อง · Dropdown ค้นหาได้ · × · ป้ายสรุป
   ค้นหาเมื่อกดปุ่ม "ค้นหา" / Enter เหมือนเดิม · × / ป้าย = ล้างแล้วค้นหาใหม่ · ตัวเลือกลูกค้า = รายชื่อเดิมของหน้า ═══ */
function RC762(t) {
  try {
    CS762();
    let LB = { q: "ค้นหาทั่วไป", customer: "ลูกค้า", from: "วันที่เริ่มต้น", to: "วันที่สิ้นสุด", f678_customer: "ค้นหาลูกค้า", f678_company: "ค้นหาบริษัท", f678_invoice: "INVOICE NO.", f678_cjob: "Customer Job No." };
    [["#rc-pending .fbar", "#rp-go", "pf"], ["#rc-issued .fbar", "#rc-go", "f"]].forEach(([s, g, at]) => {
      let bar = t.querySelector(s), go = t.querySelector(g); if (!bar || bar.__rc762) return; bar.__rc762 = 1; bar.classList.add("u762-bar");
      let F = [], apply = () => { go && !go.disabled && go.click(); };
      [...bar.children].forEach((el) => {
        let k = el.dataset && el.dataset[at]; if (!k) return;
        let lb = LB[k] || el.placeholder || k;
        if (el.tagName === "SELECT") { FD762(el, lb); F.push(SL762(el, { label: lb, after: (w) => w === "clear" && apply() })); }
        else { let d = el.type === "date"; FD762(el, lb, d ? "u762-d" : k === "q" ? "u762-w" : "u762-t"); F.push(TX762(el, lb, d)); }
      });
      let ch = CH762(bar, () => F, apply);
      go && go.addEventListener("click", () => { F.forEach((f) => f && f.sync && f.sync()); ch.refresh(); });
    });
  } catch (e) { try { console.warn("RC762", e); } catch (_) {} }
}

/* ═══ V.795 · FINANCE → RECEIPT : เลือกรายการ + ใบเสร็จรับเงิน / RECEIPT (RCPYYMM-##### · RUN-795) — รูปแบบ / FLOW เดียวกับ FINANCE — ADVANCE (V.788 – V.791)
   เลือก : Checkbox หน้าแถว + หัวตาราง (เลือกทั้งหน้า) · คงรายการที่เลือกเมื่อเปลี่ยนหน้า / ค้นหา (Map ตาม INVOICE · ไม่ซ้ำ) · จำนวน + ยอดรับสุทธิรวม · ล้างรายการที่เลือก · เปลี่ยนแถบ = ล้าง
   ยอด (สูตรเดิมของ INVOICE NJ · Service เท่านั้น ไม่รวม Advance) : Invoice Amount = Service + VAT · Withholding Tax = WHT เดิม · Payment Received = Invoice Amount − WHT (Server คำนวณ / ตรวจซ้ำ)
   ออกใบเสร็จ : วันที่ใบเสร็จ + วิธีรับชำระ → ตรวจที่ Server (njacc_rcp795_preview) 1 ใบต่อลูกค้า → ดูตัวอย่าง (SAMPLE · ไม่ออกเลข) → ยืนยัน (njacc_rcp795_issue : ออกเลข + บันทึก + PAID + ล็อก ในธุรกรรมเดียว)
   แถบใบเสร็จที่ออกแล้ว : 1 แถวต่อ INVOICE (คอลัมน์เดียวกับรอรับชำระ) · สถานะ "ออกใบเสร็จแล้ว" + เลข RCP · PREVIEW / PRINT / SAVE PDF ตาม ID ใบเสร็จ (สำเนาที่บันทึก · เลขเดิม)
   PDF : A4 แนวตั้ง · ฟอนต์ฝัง "NJ PDF" (V.766)
   V.796 : ตาราง 5 คอลัมน์ No. / Invoice / Invoice Date / Description (SERVICE CHARGE) / Amount Charge (= Payment Received) + TOTAL · Withholding Tax (7%) = round(Invoice Amount × 7%, 2) ราย INVOICE
           กล่องสรุป Invoice Amount / Withholding Tax (7%) / Payment Received · "เลือกทั้งหมด" = ทุกหน้าตามผลค้นหาปัจจุบัน (ไม่ใช่เฉพาะหน้าที่แสดง) · สูงสุด 3,000 Invoice ต่อครั้ง ═══ */
var SEL795 = new Map(), ROW795 = new Map(), CTX795 = null, BAD795 = new Map();   /* V.828 : BAD795 = เลือกแล้วแต่ยังไม่พร้อมออกใบเสร็จ (key → {no, why}) */
var PM795 = [["TRANSFER", "โอนเงิน", "Bank Transfer"], ["CASH", "เงินสด", "Cash"], ["CHEQUE", "เช็ค", "Cheque"], ["OTHER", "อื่น ๆ", "Other"]];
function PML795(k) { let r = PM795.find((x) => x[0] === k); return r ? r[2] : String(k || ""); }
function M795(v) { let x = Number(v); return isFinite(x) ? x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"; }
function C795(v) { return Math.round(Number(v || 0) * 100); }
function D795(v) { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
function TD795() { try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); } catch (e) { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); } }
function W795(v) {   /* จำนวนเงินเป็นคำ (อังกฤษ) : Baht + Satang — ตรงยอดถึงสตางค์ */
  let c = Math.round(Number(v || 0) * 100), b = Math.floor(c / 100), s = c % 100;
  let O = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  let T = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  let h = (n) => { let r = []; if (n >= 100) { r.push(O[Math.floor(n / 100)] + " Hundred"); n %= 100; } if (n >= 20) { r.push(T[Math.floor(n / 10)] + (n % 10 ? "-" + O[n % 10] : "")); } else if (n > 0) r.push(O[n]); return r.join(" "); };
  let w = (n) => { if (n === 0) return "Zero"; let S = [[1e9, "Billion"], [1e6, "Million"], [1e3, "Thousand"]], r = []; S.forEach(([d, l]) => { if (n >= d) { r.push(h(Math.floor(n / d)) + " " + l); n %= d; } }); if (n > 0) r.push(h(n)); return r.join(" "); };
  return w(b) + " Baht" + (s ? " and " + w(s) + " Satang" : "") + " Only";
}
var HO795 = /\s*\(?\s*head\s*office\s*\)?\s*[.,]?\s*$/i;
function NM795(v) {   /* ชื่อลูกค้า : "...LTD.HEAD OFFICE" → "...LTD. (HEAD OFFICE)" · ไม่มีคำว่า HEAD OFFICE = ชื่อเดิม (ไม่เติมเอง) */
  let s = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); if (!HO795.test(s)) return s;
  let b = s; for (let k = 0; k < 5 && HO795.test(b); k++) b = b.replace(HO795, "");
  b = b.replace(/\s+[.,]+$/, "").trim(); return b ? b + " (HEAD OFFICE)" : s;
}
function IS795(I) { I = I || {}; return Object.assign({}, I, { nameEn: String(I.nameEn || "").replace(HO795, "").trim(), address: String(I.address || "").replace(HO795, "").trim(), branch: "0000", head_office: !0 }); }
function CO795(I) { let nm = String(I && I.nameEn || "").replace(HO795, "").trim(); return nm + (I && I.head_office === false ? "" : " (HEAD OFFICE)"); }
function BR795(v) { let s = v == null ? "" : String(v).trim(); return s || "-"; }   /* ข้อความ — รักษาศูนย์นำหน้า */
function CR795(c) { if (!c || typeof c !== "object") return "-"; if (c.mixed) return "ตามใบแจ้งหนี้"; if (c.days === null || c.days === undefined || c.days === "") return "-"; let k = Number(c.days); return isFinite(k) ? k + " Days" : "-"; }
function CAN795() { try { return !!(E("receive_payment") || /^(SUPER_ADMIN|ADMIN)$/.test(String(L.profile && L.profile.role || ""))); } catch (e) { return !1; } }
function AM795(o) {   /* ยอดต่อ INVOICE (สตางค์) — แสดงผลเท่านั้น · Server เป็นผู้คำนวณจริง */
  let sv = C795(o && o.service_amount), a = sv + Math.round(sv * 7 / 100), w = Math.round(sv * 3 / 100);   /* V.839 : VAT 7% / WHT 3% ของ SERVICE ก่อน VAT (ปัดราย INVOICE) */
  return { inv: a, wht: w, rcv: a - w };
}
function OK795(o) {
  if (!CAN795()) return "ไม่มีสิทธิ์ออกใบเสร็จ";
  if (o && o.src823) {   /* V.830 (RUN-835) : FLOW B — รายการ UPLOAD EXCEL ออกใบเสร็จได้ (rx823_id · RPC แยก) · ตรวจข้อมูลเบื้องต้น (Server ตรวจซ้ำ) */
    if (o.rx823_reason) return "รอตรวจสอบ — " + o.rx823_reason + " (ห้ามออกใบเสร็จ)";
    if (!o.rx823_id) return "ไม่พบรายการ UPLOAD EXCEL";
    if (!String(o.invoice_no || "").trim()) return "ไม่พบเลข INVOICE NJ";
    if (!o.invoice_date) return "ไม่มีวันที่ INVOICE";
    if (!String(o.customer_name || "").trim()) return "ไม่มีชื่อลูกค้า";
    if (!String(o.company_invoice || "").trim()) return "ไม่มีบริษัท INVOICE";
    let z8 = o.rx838;   /* V.838 (RUN-838) : สถานะ SERVICE / ADVANCE แยกกัน (Server) */
    if (z8) return z8.reason ? String(z8.reason) : (z8.svc_st === "NEED" || z8.adv_st === "NEED" ? "" : "ไม่มียอดที่ค้างออกใบเสร็จ");
    let a8 = AM795(o); if ((a8.inv <= 0 || a8.rcv <= 0) && !(C795(o.advance_amount) > 0)) return "ไม่มียอด Service / ADVANCE";
    return "";
  }
  let no = String(o && o.invoice_no || "").trim();
  if (!o || !o.invoice_id || !no || /^DRAFT-/i.test(no)) return "ไม่พบเลข INVOICE NJ — ออกใบเสร็จไม่ได้";
  if (String(o.payment_status || "UNPAID").toUpperCase() !== "UNPAID") return "รับชำระแล้ว / บางส่วน";
  let a = AM795(o); if ((a.inv <= 0 || a.rcv <= 0) && !(C795(o.advance_amount) > 0)) return "ไม่มียอด Service / ADVANCE";   /* V.838 : ADVANCE อย่างเดียว = ออก ADV (Server ตรวจซ้ำ) */
  if ((a.inv <= 0 || a.rcv <= 0) && o.rx838 && o.rx838.adv_st === "DONE") return "ออก RECEIPT ADVANCE แล้ว (ไม่มียอด Service)";
  return "";
}
function RH795() { ST795(); return '<th class="center col-sel rcp795-th" data-col-req="1" data-col-key="_rcp795" data-col-export="no" title="เลือกทั้งหมด — ทุกหน้าตามผลค้นหาปัจจุบัน (ยกเลิก = ล้างรายการที่เลือกทั้งหมด)"><input type="checkbox" class="rcp795-cb" id="rcp795-all" aria-label="เลือกทั้งหมดทุกหน้าตามผลค้นหา"></th>'; }
function RC795(o) {
  let id = String(o && o.invoice_id || "") || (o && o.rx823_id ? "rx:" + o.rx823_id : ""); id && ROW795.set(id, o);   /* V.828 : รายการ UPLOAD EXCEL = key rx:<id> */
  let why = OK795(o);
  why ? SEL795.delete(id) : BAD795.delete(id);
  return `<td class="center col-sel rcp795-td"><input type="checkbox" class="rcp795-cb${why ? " rcp795-nr" : ""}" data-rcp="${i(id)}"${SEL795.has(id) || BAD795.has(id) ? " checked" : ""}${why ? ` title="ยังไม่พร้อมออกใบเสร็จ — ${i(why)}"` : ""} aria-label="เลือก ${i(o.invoice_no || "")}"></td>`;   /* V.828 : Checkbox ทุกรายการ (ไม่แสดง – แทน) */
}
/* ═══ V.969 · FINANCE → RECEIPT : ปุ่ม PASTE — วางเลข INVOICE NJ หลายรายการ แล้วค้นหา + ติ๊กเลือกอัตโนมัติ
   ใช้กลไกเดิมทั้งหมด : et() (ใส่ src837 ของแท็บให้เอง จึงไม่ปะปนระบบใหม่/เก่า) · SEL795 / ROW795 / BAD795
   OK795() ตรวจเงื่อนไขออกใบเสร็จเดิม · RS795() sync แถบสรุปเดิม
   ค้นหาทุกหน้าจากรายการรอออกใบเสร็จของแท็บปัจจุบัน (ไม่ผูกกับหน้าที่เปิดอยู่และไม่ผูกกับช่องค้นหาบนจอ)
   ไม่สร้าง Receipt · ไม่ POST · ไม่แตะข้อมูล INVOICE / เลข RECEIPT / ยอดเงินใด ๆ ═══ */
var MAX969 = 3000;
function ST969() {
  if (document.getElementById("st969-css")) return;
  let s = document.createElement("style"); s.id = "st969-css";
  s.textContent = ".btn.rcp969-btn{background:#DC2626!important;border:1px solid #DC2626!important;color:#fff!important;font-weight:700}"
    + ".btn.rcp969-btn:hover{background:#B91C1C!important;border-color:#B91C1C!important}"
    + ".ov969{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:18px}"
    + ".bx969{background:#fff;border-radius:14px;width:min(760px,100%);max-height:min(88vh,860px);display:flex;flex-direction:column;box-shadow:0 18px 50px rgba(15,23,42,.3)}"
    + ".bx969 .hd{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #E2E8F0;font-weight:700;font-size:16px;color:#0F172A}"
    + ".bx969 .bd{padding:14px 18px;overflow:auto;flex:1 1 auto}"
    + ".bx969 .ft{display:flex;gap:8px;align-items:center;padding:12px 18px;border-top:1px solid #E2E8F0;flex-wrap:wrap}"
    + ".bx969 textarea{width:100%;min-height:190px;box-sizing:border-box;border:1px solid #CBD5E1;border-radius:10px;padding:10px 12px;font:13px/1.6 ui-monospace,Menlo,Consolas,monospace;resize:vertical}"
    + ".n969{font-size:12.5px;color:#64748B;line-height:1.6;margin:6px 0 0}"
    + ".sm969{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0}"
    + ".sm969 span{border:1px solid #E2E8F0;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600;background:#F8FAFC;color:#334155}"
    + ".sm969 span.g{border-color:#86EFAC;background:#F0FDF4;color:#166534}.sm969 span.d{border-color:#FCA5A5;background:#FEF2F2;color:#991B1B}"
    + ".sm969 span.w{border-color:#FCD34D;background:#FFFBEB;color:#92400E}"
    + ".ls969{margin:12px 0 0}.ls969 h4{margin:0 0 5px;font-size:13px;font-weight:700;color:#334155}"
    + ".ls969 textarea{min-height:88px;background:#F8FAFC}"
    + ".pg969{font-size:13px;color:#475569;font-weight:600}";
  document.head.appendChild(s);
}
function PK969(raw) {   /* แยกเลข : Enter / Tab / Comma / ช่องว่าง · ตัดช่องว่างเกิน · ตัดซ้ำ (ไม่สนตัวพิมพ์) */
  let out = [], seen = new Set();
  String(raw || "").split(/[\r\n\t,;]+|\s{2,}/).forEach((p) => {
    String(p).trim().split(/\s+/).forEach((w) => {
      let v = w.trim(); if (!v) return;
      let k = v.toUpperCase(); if (seen.has(k)) return;
      seen.add(k); out.push(v);
    });
  });
  return out;
}
async function RUN969(t, nos, ui) {
  /* ค้นหาทุกหน้าของแท็บปัจจุบัน แล้วจับคู่แบบตรงทั้งเลข (ไม่สนตัวพิมพ์ใหญ่เล็ก) */
  let want = new Map();              /* UPPER -> เลขตามที่ผู้ใช้วาง */
  nos.forEach((v) => want.set(v.toUpperCase(), v));
  let hit = new Map(), total = null, seen = 0, pages = 0;
  for (let pg = 1; pg <= 100; pg++) {
    ui.prog("กำลังค้นหา… หน้า " + pg + " · อ่านแล้ว " + seen.toLocaleString("th-TH") + (total != null ? " / " + total.toLocaleString("th-TH") : ""));
    let r = await et({ company_group: "NJ", page: pg, size: 200 }), rows = (r && r.rows) || [];
    total == null && (total = Number(r && r.total) || 0); seen += rows.length; pages = pg;
    rows.forEach((o) => {
      let no = String((o && o.invoice_no) || "").trim().toUpperCase(); if (!no || !want.has(no) || hit.has(no)) return;
      hit.set(no, o);
    });
    if (!rows.length || pg * 200 >= total || hit.size === want.size) break;
  }
  /* ติ๊กเลือก — เงื่อนไขเดิมของ OK795 ทุกประการ · ไม่เลือกซ้ำ · ไม่แตะรายการนอกชุดที่วาง */
  let okN = 0, bad = [], n0 = SEL795.size;
  hit.forEach((o, no) => {
    let id = String((o && o.invoice_id) || "") || (o && o.src823 && o.rx823_id ? "rx:" + o.rx823_id : "");
    if (!id) { bad.push([want.get(no), "ไม่พบรหัสรายการ"]); return; }
    ROW795.set(id, o);
    let why = OK795(o);
    if (why) { bad.push([want.get(no), why]); return; }
    SEL795.has(id) || SEL795.set(id, o);
    okN++;
  });
  let miss = [];
  want.forEach((v, k) => { hit.has(k) || miss.push(v); });
  t.querySelectorAll("#rp-tbody .rcp795-cb[data-rcp]").forEach((x) => { x.checked = SEL795.has(x.dataset.rcp) || BAD795.has(x.dataset.rcp); });
  RS795(t);
  return { pasted: nos.length, found: hit.size, picked: okN, added: SEL795.size - n0, miss: miss, bad: bad, pages: pages, scanned: seen };
}
function OV969(t) {
  ST969();
  let ov = document.createElement("div"); ov.className = "ov969";
  ov.innerHTML = '<div class="bx969" role="dialog" aria-modal="true">'
    + '<div class="hd">📋 PASTE — วางเลข INVOICE NJ หลายรายการ</div>'
    + '<div class="bd"><textarea id="pa969" placeholder="วางเลข INVOICE NJ ที่นี่ เช่น&#10;NJL2610-00002&#10;NJL2610-00003&#10;NJL2610-00004" spellcheck="false"></textarea>'
    + '<p class="n969">คั่นด้วย Enter / Tab / Comma หรือวางจาก Excel ได้โดยตรง · ตัดช่องว่างเกินและเลขซ้ำให้อัตโนมัติ · รองรับถึง ' + MAX969.toLocaleString("th-TH") + ' เลขต่อครั้ง'
    + '<br>ค้นหาจากรายการรอออกใบเสร็จของแท็บที่เปิดอยู่ทุกหน้า (ไม่จำกัดเฉพาะหน้าที่แสดง) · การวางและติ๊กเลือกไม่สร้างใบเสร็จและไม่ POST</p>'
    + '<div id="rs969"></div></div>'
    + '<div class="ft"><span class="pg969" id="pg969">ยังไม่ได้วางเลข</span>'
    + '<span style="flex:1 1 auto"></span>'
    + '<button type="button" class="btn btn-sm btn-o" id="cl969">ปิด</button>'
    + '<button type="button" class="btn btn-sm rcp969-btn" id="go969">🔍 ค้นหาและเลือกอัตโนมัติ</button></div></div>';
  document.body.appendChild(ov);
  let ta = ov.querySelector("#pa969"), pg = ov.querySelector("#pg969"), rs = ov.querySelector("#rs969"), go = ov.querySelector("#go969");
  let close = () => { ov.remove(); document.removeEventListener("keydown", esc, !0); };
  let esc = (e) => { e.key === "Escape" && close(); };
  document.addEventListener("keydown", esc, !0);
  ov.addEventListener("click", (e) => { e.target === ov && close(); });
  ov.querySelector("#cl969").onclick = close;
  let count = () => { let n = PK969(ta.value).length;
    pg.textContent = n ? "วางแล้ว " + n.toLocaleString("th-TH") + " เลข (ตัดซ้ำแล้ว)" : "ยังไม่ได้วางเลข";
    go.disabled = !n; };
  ta.addEventListener("input", count); count();
  setTimeout(() => ta.focus(), 30);
  go.onclick = async function () {
    let nos = PK969(ta.value);
    if (!nos.length) return;
    if (nos.length > MAX969) { rs.innerHTML = '<div class="sm969"><span class="d">วางเกิน ' + MAX969.toLocaleString("th-TH") + ' เลข — กรุณาแบ่งเป็นหลายครั้ง</span></div>'; return; }
    go.disabled = !0; ov.querySelector("#cl969").disabled = !0;
    let E = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    try {
      let r = await RUN969(t, nos, { prog: (m) => { pg.textContent = m; } });
      pg.textContent = "ค้นหาจบ · อ่าน " + r.scanned.toLocaleString("th-TH") + " รายการ (" + r.pages + " หน้า)";
      let h = '<div class="sm969">'
        + '<span>วางทั้งหมด : ' + r.pasted.toLocaleString("th-TH") + ' เลข</span>'
        + '<span>ค้นพบ : ' + r.found.toLocaleString("th-TH") + ' เลข</span>'
        + '<span class="g">เลือกสำเร็จ : ' + r.picked.toLocaleString("th-TH") + ' เลข</span>'
        + '<span class="' + (r.miss.length ? "d" : "") + '">ไม่พบ : ' + r.miss.length.toLocaleString("th-TH") + ' เลข</span>'
        + '<span class="' + (r.bad.length ? "w" : "") + '">เลือกไม่ได้ : ' + r.bad.length.toLocaleString("th-TH") + ' เลข</span>'
        + '<span>รวมที่เลือกไว้ทั้งหมด : ' + SEL795.size.toLocaleString("th-TH") + ' รายการ</span></div>';
      if (r.miss.length) h += '<div class="ls969"><h4>ไม่พบในรายการรอออกใบเสร็จของแท็บนี้ (อาจออกใบเสร็จไปแล้ว หรืออยู่คนละระบบ) — COPY ไปตรวจสอบได้</h4>'
        + '<textarea readonly spellcheck="false">' + E(r.miss.join("\n")) + "</textarea></div>";
      if (r.bad.length) h += '<div class="ls969"><h4>พบแล้วแต่ยังเลือกไม่ได้ พร้อมเหตุผล — COPY ไปตรวจสอบได้</h4>'
        + '<textarea readonly spellcheck="false">' + E(r.bad.map((x) => x[0] + "  —  " + x[1]).join("\n")) + "</textarea></div>";
      rs.innerHTML = h;
      k("PASTE : เลือกเพิ่ม " + r.added.toLocaleString("th-TH") + " รายการ · รวมที่เลือก " + SEL795.size.toLocaleString("th-TH") + " รายการ", r.picked ? "ok" : "err");
    } catch (e) {
      rs.innerHTML = '<div class="sm969"><span class="d">ค้นหาไม่สำเร็จ — ' + E((e && e.message) || e) + "</span></div>";
      pg.textContent = "ค้นหาไม่สำเร็จ";
    }
    go.disabled = !1; ov.querySelector("#cl969").disabled = !1;
  };
}

function RB795() { ST795(); return `<div class="rcp795-bar" id="rcp795-bar"${CAN795() ? "" : " hidden"}><button type="button" class="btn btn-sm rcp795-btn" id="rcp795-btn" disabled title="ออกใบเสร็จ RECEIPT จากรายการที่เลือก">🧾 ออกใบเสร็จ RECEIPT PDF</button><span class="rcp795-info" id="rcp795-info">ยังไม่ได้เลือกรายการ</span><button type="button" class="btn btn-sm btn-o" id="rcp795-allp" title="เลือก Invoice ที่ออกใบเสร็จได้ครบทุกหน้าตามผลค้นหาปัจจุบัน">☑ เลือกทั้งหมด (ทุกหน้า)</button><button type="button" class="btn btn-sm rcp969-btn" id="rcp969" title="วางเลข INVOICE NJ หลายรายการ แล้วค้นหาและติ๊กเลือกให้อัตโนมัติ">📋 PASTE</button><button type="button" class="btn btn-sm btn-o" id="rcp795-clear" disabled>ล้างรายการที่เลือก</button></div>`; }
function RS795(t) {   /* sync แถบสรุป + หัวตาราง */
  if (!t) return;
  let btn = t.querySelector("#rcp795-btn"), info = t.querySelector("#rcp795-info"), clr = t.querySelector("#rcp795-clear"), cnt = SEL795.size, bad = BAD795.size, all8 = cnt + bad, sum = 0;
  let asum = 0; SEL795.forEach((r) => { let z = r && r.rx838; if (z && !z.acc) { z.svc_st === "NEED" && (sum += C795(z.svc_rcv)); z.adv_st === "NEED" && (asum += C795(z.adv)); } else { sum += AM795(r).rcv; z && z.adv_st === "DONE" || (asum += Math.max(0, C795(r && r.advance_amount))); } });   /* V.838 */
  if (btn) { btn.disabled = !all8; btn.textContent = "🧾 ออกใบเสร็จ RECEIPT PDF" + (all8 ? " (" + all8 + ")" : ""); }
  if (clr) clr.disabled = !all8;
  if (info && !t.__rcpBusy) info.textContent = !all8 ? "ยังไม่ได้เลือกรายการ" : bad ? "เลือก " + all8.toLocaleString("th-TH") + " รายการ (ออกใบเสร็จได้ " + cnt.toLocaleString("th-TH") + " · ยังไม่พร้อม " + bad.toLocaleString("th-TH") + ") · Payment Received รวม " + M795(sum / 100) : "เลือก " + cnt.toLocaleString("th-TH") + " Invoice · Payment Received รวม " + M795(sum / 100);   /* V.828 */
  if (info && !t.__rcpBusy && all8 && asum) info.textContent += " · Advance รวม " + M795(asum / 100);   /* V.838 */
  let all = t.querySelector("#rcp795-all"), cbs = [...t.querySelectorAll("#rp-tbody .rcp795-cb[data-rcp]")];
  if (all) { let k = cbs.filter((c) => c.checked).length; all.disabled = !cbs.length || !CAN795(); all.checked = !!cbs.length && k === cbs.length; all.indeterminate = k > 0 && k < cbs.length; }
}
function RA795(t, refresh) {   /* ผูก event ครั้งเดียวต่อหน้า */
  CTX795 = { root: t, refresh: refresh || (CTX795 && CTX795.refresh) };
  if (t.__rcp795) { RS795(t); return; }
  t.__rcp795 = 1;
  t.addEventListener("change", (ev) => {
    let c = ev.target; if (!c || !c.classList || !c.classList.contains("rcp795-cb")) return;
    if (c.id === "rcp795-all") {   /* V.828 : เลือก / ยกเลิกทั้งหมดในหน้าปัจจุบัน (ทุกหน้า = ปุ่ม "เลือกทั้งหมด (ทุกหน้า)" เดิม) */
      let nb = 0;
      t.querySelectorAll("#rp-tbody .rcp795-cb[data-rcp]").forEach((x) => { let key = x.dataset.rcp, r = ROW795.get(key); x.checked = c.checked;
        if (!c.checked) { SEL795.delete(key); BAD795.delete(key); return; }
        let why = r ? OK795(r) : "ไม่พบข้อมูลรายการ"; if (!why) SEL795.set(key, r); else { BAD795.set(key, { no: (r && r.invoice_no) || "", why }); nb++; } });
      nb && k("เลือกรายการที่ยังไม่พร้อมออกใบเสร็จ " + nb.toLocaleString("th-TH") + " รายการ — ออกใบเสร็จไม่ได้จนกว่าจะยกเลิกการเลือก (ชี้ที่ช่องเลือกเพื่อดูสาเหตุ)", "err");
    } else if (c.dataset.rcp) {   /* V.828 : เลือกได้ทุกรายการ · ยังไม่พร้อม = แจ้งสาเหตุ + ห้ามออกใบเสร็จ (ไม่เปลี่ยนสถานะชำระ) */
      let key = c.dataset.rcp, r = ROW795.get(key);
      if (!c.checked) { SEL795.delete(key); BAD795.delete(key); }
      else { let why = r ? OK795(r) : "ไม่พบข้อมูลรายการ"; if (!why) SEL795.set(key, r); else { BAD795.set(key, { no: (r && r.invoice_no) || "", why }); k("INVOICE " + ((r && r.invoice_no) || "-") + " ยังไม่พร้อมออกใบเสร็จ — " + why, "err"); } }
    }
    RS795(t);
  });
  t.addEventListener("click", (ev) => {
    let b = ev.target.closest && ev.target.closest("#rcp795-btn,#rcp795-clear,#rcp795-allp,#rcp969,[data-rcp-pv],[data-rcp-pr],[data-rcp-sv]"); if (!b || !t.contains(b)) return;
    ev.preventDefault(); ev.stopPropagation();
    if (b.id === "rcp795-clear") { SEL795.clear(); BAD795.clear(); t.querySelectorAll(".rcp795-cb").forEach((x) => { x.checked = !1; x.indeterminate = !1; }); RS795(t); return; }
    if (b.id === "rcp795-btn") { b.disabled || RO795(t); return; }
    if (b.id === "rcp795-allp") { b.disabled || SAL795(t, b); return; }
    if (b.id === "rcp969") { b.disabled || OV969(t); return; }   /* V.969 : PASTE */
    if (b.dataset.rcpPv) { RG795([b.dataset.rcpPv]); return; }
    if (b.dataset.rcpPr) { CH844(b, b.dataset.rcpPr, (kk) => RPR795(kk, b)); return; }   /* V.844 */
    if (b.dataset.rcpSv) CH844(b, b.dataset.rcpSv, (kk) => SV795(kk, b));
  });
  RS795(t);
}
/* แถบใบเสร็จที่ออกแล้ว : แถวเดียวกับรอรับชำระ (RR522) + สถานะ + จัดการ */
/* V.800 : คลิกแถว INVOICE (รอรับชำระ / ใบเสร็จที่ออกแล้ว) = เปิด INVOICE / ใบแจ้งหนี้ ด้วย Preview เดิมของ ACCOUNTING — SERVICE (billing-modal PV800) · ผูกครั้งเดียวต่อหน้า */
function BV800(t) {
  if (!t || t.__bv800) return; t.__bv800 = 1;
  t.addEventListener("click", (ev) => { let tr = ev.target.closest && ev.target.closest("#rp-tbody tr[data-inv], #rc-tbody tr[data-inv]"); if (!tr || !tr.dataset.inv) return;   /* V.818 : รายการนำเข้า Excel ไม่มี INVOICE */
    import("./billing-modal-WWHG6C4U.js").then((m) => m.RW800(ev, tr)).catch(R); });
}
function RI795(o) {
  ST795(); let id = i(o.receipt_id || ""), no = i(o.receipt_no || "");
  return `<tr data-inv="${i(o.invoice_id || "")}" data-job800="${i(o.job_id || "")}" data-rcp-id="${id}"><td class="center col-sel rcp795-td"><span class="rcp795-x" title="ออกใบเสร็จแล้ว (${no})">🔒</span></td>${RR522(o)}`
    + `<td class="nowrap"><span class="bdg795">ออกใบเสร็จแล้ว</span><div class="rcp795-no">${no}${o.receipt_date ? " · " + D795(o.receipt_date) : ""}</div></td>`
    + `<td class="center nowrap col-act"><button type="button" class="btn btn-sm rcp795-b rcp795-pv" data-rcp-pv="${id}" title="PREVIEW — ${no}">PREVIEW</button>`
    + `<button type="button" class="btn btn-sm rcp795-b rcp795-pr" data-rcp-pr="${id}" title="PRINT — ${no} (เลขเดิม)">PRINT</button>`
    + `<button type="button" class="btn btn-sm rcp795-b rcp795-sv" data-rcp-sv="${id}" title="SAVE PDF — RECEIPT_${no}.pdf">SAVE PDF</button></td></tr>`;
}
function RHL795() { ST795(); return '<th class="center col-sel rcp795-th" data-col-req="1" data-col-key="_rcp795" data-col-export="no" title="ออกใบเสร็จแล้ว (เลือกออกซ้ำไม่ได้)">🔒</th>'; }
var RIH795 = '<th>สถานะ</th><th class="center col-act">จัดการ</th>';
async function SAL795(t, b) {   /* V.796 : เลือกทั้งหมด = Invoice ที่ออกใบเสร็จได้ครบทุกหน้าตามผลค้นหาปัจจุบัน (ข้อมูลในสิทธิ์จาก Server) · Map ตาม INVOICE ไม่ซ้ำ */
  if (!CAN795() || t.__rcpBusy) return; t.__rcpBusy = 1; b && (b.disabled = !0);
  let info = t.querySelector("#rcp795-info"), all = t.querySelector("#rcp795-all"), n0 = SEL795.size;
  try {
    let f = Object.assign({ company_group: "NJ", q: $.q || null, customer_id: $.customer || null }, FP678($)), total = null, seen = 0;
    for (let pg = 1; pg <= 100; pg++) {
      info && (info.textContent = "กำลังเลือกทั้งหมดตามผลค้นหา… " + seen.toLocaleString("th-TH") + (total != null ? " / " + total.toLocaleString("th-TH") : ""));
      let r = await et(Object.assign({}, f, { page: pg, size: 200 })), rows = (r && r.rows) || [];
      total == null && (total = Number(r && r.total) || 0); seen += rows.length;
      rows.forEach((o) => { let id = String(o && o.invoice_id || "") || (o && o.src823 && o.rx823_id ? "rx:" + o.rx823_id : ""); if (!id) return; ROW795.set(id, o); OK795(o) || SEL795.set(id, o); });   /* V.830 : + รายการ Excel */
      if (!rows.length || pg * 200 >= total) break;
    }
    t.querySelectorAll("#rp-tbody .rcp795-cb[data-rcp]").forEach((x) => { x.checked = SEL795.has(x.dataset.rcp); });
    k("เลือกทั้งหมด " + SEL795.size.toLocaleString("th-TH") + " Invoice ตามผลค้นหา (เพิ่ม " + (SEL795.size - n0).toLocaleString("th-TH") + ")", "ok");
  } catch (e) { k("เลือกทั้งหมดไม่สำเร็จ — " + (e && e.message || e), "err"); all && (all.checked = !1); }
  finally { t.__rcpBusy = 0; b && (b.disabled = !1); RS795(t); }
}
function RE795(e) {   /* ข้อความ Error จาก Server → ภาษาไทย */
  let m = String(e && e.message || e || ""), j = (s) => { try { return JSON.parse(m.slice(m.indexOf(s) + s.length).trim()); } catch (x) { return null; } };
  if (/NJACC_RCP_CHANGED/.test(m)) { let a = j("NJACC_RCP_CHANGED:") || []; return "ข้อมูล / ยอดเปลี่ยนจากตอนดูตัวอย่าง — กรุณาตรวจสอบใหม่ก่อนยืนยัน" + (a.length ? " (" + a.map((x) => (x.invoice_no || "") + " : " + M795(x.preview) + " → " + M795(x.now)).join(", ") + ")" : ""); }
  if (/NJACC_RCP_INVALID/.test(m)) { let a = j("NJACC_RCP_INVALID:") || []; return "มีรายการที่ออกใบเสร็จไม่ได้ : " + a.map((x) => (x.invoice_no || x.job_no || "") + " — " + x.reason).join(" · "); }
  if (/NJACC_RCP_DATE_BEFORE_START/.test(m)) return "วันที่ใบเสร็จต้องตั้งแต่ 01/11/2026";
  if (/NJACC_RCP_DATE_REQUIRED/.test(m)) return "กรุณาเลือกวันที่ใบเสร็จ";
  if (/NJACC_RCP_METHOD_REQUIRED/.test(m)) return "กรุณาเลือกวิธีรับชำระ";
  if (/NJACC_RCP_LOCKED/.test(m)) return m.replace(/^.*NJACC_RCP_LOCKED:\s*/, "");
  if (/NJACC_RCP_NOT_FOUND/.test(m)) return "ไม่พบใบเสร็จ";
  if (/NJACC_RCP_TOO_MANY/.test(m)) return "เลือกได้สูงสุด 3,000 Invoice ต่อครั้ง";
  if (/NJACC_(MODULE_)?FORBIDDEN/.test(m)) return "ไม่มีสิทธิ์";
  if (/NJACC_RADV_DUPLICATE_NO|NJACC_RCP_DUPLICATE_NO/.test(m)) return "เลขเอกสารชน (" + m.replace(/^.*DUPLICATE_NO:\s*/, "") + ") — ยังไม่ได้บันทึก กรุณาลองใหม่";
  if (/NJACC_RADV_SEQ_FULL|NJACC_RCP_SEQ_FULL/.test(m)) return "เลขเอกสารเดือนนี้เต็มแล้ว";
  if (/NJACC_CUST836_REQUIRED/.test(m)) return "ยังไม่ได้ตรวจสอบ / ยืนยัน CUSTOMER ของรายการ UPLOAD EXCEL — กด “ตรวจสอบ / แก้ไข CUSTOMER” ก่อนออกใบเสร็จ";   /* V.836 */
  if (/NJACC_RDF_IN_DRAFT/.test(m)) { let a = j("NJACC_RDF_IN_DRAFT:") || []; return "INVOICE อยู่ในฉบับร่างแล้ว : " + a.slice(0, 8).map((x) => (x.invoice_no || "") + " (" + (x.draft || "") + (x.by ? " · " + x.by : "") + ")").join(" · ") + (a.length > 8 ? " …" : "") + " — เปิดทำต่อที่แท็บ ฉบับร่าง (DRAFT) หรือลบฉบับร่างนั้นก่อน"; }   /* V.931 */
  if (/NJACC_RDF_VER/.test(m)) { let w = m.replace(/^.*NJACC_RDF_VER:\s*/, "").trim(); return "ฉบับร่างนี้ถูกแก้ไขโดยผู้ใช้อื่น" + (w ? " (" + w + ")" : "") + " — กรุณาปิดแล้วเปิดฉบับร่างใหม่"; }
  if (/NJACC_RDF_POSTED/.test(m)) return "ฉบับร่างนี้ POST ออกเลขใบเสร็จไปแล้ว — ดูได้ที่แท็บ ใบเสร็จที่ออกแล้ว";
  if (/NJACC_RDF_(GONE|NOT_FOUND)/.test(m)) return "ไม่พบฉบับร่างนี้ (อาจถูกลบแล้ว)";
  if (/NJACC_RCP_EMPTY/.test(m)) return "ไม่มี INVOICE ในรายการ";
  if (/njacc_rdf931/i.test(m) && /PGRST202|schema cache|Could not find/i.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-931)";
  if (/njacc_rcp835/i.test(m) && /PGRST202|schema cache|Could not find/i.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-835)";   /* V.830 */
  if (/njacc_rcp818/i.test(m) && /PGRST202|schema cache|Could not find/i.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-818)";   /* V.814 */
  if (/njacc_rcp795|PGRST202|schema cache/i.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-795)";
  return m;
}
function RQ795() { try { return "rcp795-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)); } catch (e) { return "rcp795-" + Date.now() + "-" + Math.random().toString(36).slice(2); } }
async function RO795(t, dr0) {   /* V.931 : dr0 = ฉบับร่างที่เปิดทำต่อ (njacc_rdf931_get) */   /* หน้าต่างออกใบเสร็จ · V.814 (RUN-818) : ต่อลูกค้า RCP (SERVICE) + ADV (ADVANCE) — PREVIEW / SAVE / PRINT ทีเดียวทั้ง 2 ใบ */
  if (!dr0 && BAD795.size) { let a = [...BAD795.values()]; k("ออกใบเสร็จไม่ได้ — เลือกรายการที่ยังไม่พร้อม " + a.length.toLocaleString("th-TH") + " รายการ : " + a.slice(0, 5).map((x) => (x.no || "-") + " (" + x.why + ")").join(" · ") + (a.length > 5 ? " …" : "") + " — กรุณายกเลิกการเลือกรายการเหล่านี้", "err"); return; }   /* V.828 */
  let ids = dr0 ? (dr0.invoice_ids || []).map(String).concat((dr0.rx_ids || []).map((z) => "rx:" + z)) : [...SEL795.keys()]; if (!ids.length) return; ST814(); ST931();   /* V.931 */
  let A8 = () => ids.filter((z) => !/^rx:/.test(z)), B8 = () => ids.filter((z) => /^rx:/.test(z)).map((z) => z.slice(3));   /* V.830 : FLOW A = invoice_id (RPC เดิม) · FLOW B = rx823_id (RPC Excel) — ไม่ส่ง ID ข้าม RPC */
  if (ids.length > 3000) { k("เลือกได้สูงสุด 3,000 Invoice ต่อครั้ง — กรุณาค้นหาให้แคบลง", "err"); return; }
  let st = { pv: null, seen: !1, req: RQ795(), busy: !1, done: null, dr: dr0 ? { id: dr0.id, ver: dr0.ver, label: dr0.draft_label } : null, dirty: !1 };   /* V.931 : dr = ฉบับร่างของหน้าต่างนี้ · dirty = แก้ไขแล้วยังไม่บันทึก */
  let body = document.createElement("div"); body.className = "rcp795-m rcp940"; ST940(); ST941();   /* V.940 · V.941 */
  body.innerHTML = `<div id="rcp795-pane-form"><div id="rdf931-bn" class="rdf931-bn" hidden></div><div id="rdf938-bar" class="rdf938-bar" hidden></div><div class="rcp795-f">
      <label>วันที่ใบเสร็จ <span class="req">*</span><span class="rcp941-dt"><input type="date" class="inp" id="rcp795-date" value="${dr0 ? i(dr0.receipt_date || "") : TD795()}" min="2026-11-01"><span class="rcp941-dv" aria-hidden="true"></span></span></label>
      <label>วิธีรับชำระ <span class="req">*</span><select class="sel" id="rcp795-method"><option value="">— เลือก —</option>${PM795.map((p) => `<option value="${p[0]}"${dr0 && dr0.payment_method === p[0] ? " selected" : ""}>${i(p[1])} (${i(p[2])})</option>`).join("")}</select></label>
    </div><div id="rcp795-sum" class="rcp795-sum"><div class="load-row"><div class="spin"></div></div></div></div><div id="rcp795-pane-doc" hidden></div><div id="rdf938-pane" class="rdf938-pane" hidden></div>`;
  let foot = document.createElement("div"); foot.className = "rcp795-foot";
  foot.innerHTML = `<button class="btn btn-o" data-close>ปิด</button><button class="btn btn-o" id="rcp795-pv" disabled>👁️ ดูตัวอย่าง</button><button class="btn rdf931-sv" id="rdf931-save" disabled title="บันทึกไว้ก่อน — ยังไม่ออกเลข RCP / ADV · ยังไม่ตัดยอดรับชำระ">🔵 บันทึกฉบับร่าง (SAVE DRAFT)</button><button class="btn btn-p rdf931-po" id="rcp795-ok" disabled>🟢 POST ออกเลขใบเสร็จ</button>`; foot.classList.add("rdf931-foot");   /* V.931 */
  Q({ title: "ใบเสร็จรับเงิน / RECEIPT", body, footer: foot, fullscreen: !0, wide: !0, cls: "rcp941" }); DW941(body);   /* V.941 */
  let q = (s) => body.querySelector(s) || foot.querySelector(s), sum = q("#rcp795-sum"), pf = q("#rcp795-pane-form"), pd = q("#rcp795-pane-doc");
  let back = () => { pd.hidden = !0; pd.innerHTML = ""; pf.hidden = !1; };
  let ask = (html) => new Promise((res) => {
    let old = pf.querySelector(".rcp795-ask"); old && old.remove();
    pf.insertAdjacentHTML("afterbegin", `<div class="rcp795-ask"><div>${html}</div><div class="rcp795-ask-b"><button class="btn btn-o" data-ask="0">ยกเลิก</button><button class="btn btn-p" data-ask="1">ยืนยันออกใบเสร็จ</button></div></div>`);
    let box = pf.querySelector(".rcp795-ask"); box.scrollIntoView && box.scrollIntoView({ block: "nearest" });
    box.querySelectorAll("[data-ask]").forEach((x) => { x.onclick = () => { box.remove(); res(x.dataset.ask === "1"); }; });
  });
  let showDocs = async (docs, o) => { pf.hidden = !0; pd.hidden = !1; pd.innerHTML = '<div class="load-row"><div class="spin"></div></div>'; await RW795(docs, Object.assign({ back }, o), pd); };
  let nR = () => st.pv ? st.pv.groups.filter((g) => Number(g.count) > 0).length : 0, nA = () => st.pv ? st.pv.groups.filter((g) => g.adv).length : 0;
  let sync = () => {
    let ok = st.pv && !st.pv.errors.length && st.pv.groups.length && q("#rcp795-date").value && q("#rcp795-method").value && !st.done && !NC836(st.pv);   /* V.836 : CUSTOMER (Excel) ต้องยืนยันครบ */
    { let sv = q("#rdf931-save"); sv && (sv.disabled = !(st.pv && st.pv.groups.length && !st.pv.errors.length) || st.busy || !!st.done || !CAN795(), sv.hidden = !!st.done); }   /* V.931 : บันทึกฉบับร่างได้แม้ยังไม่เลือกวันที่ / วิธีรับชำระ */
    q("#rcp795-pv").disabled = !(st.pv && st.pv.groups.length && q("#rcp795-date").value && q("#rcp795-method").value) || st.busy || !!st.done;
    q("#rcp795-ok").disabled = !ok || !st.seen || st.busy;
    q("#rcp795-ok").title = NC836(st.pv) ? "กรุณาตรวจสอบ / ยืนยัน CUSTOMER ของรายการ UPLOAD EXCEL ก่อน" : ok && !st.seen ? "กรุณากดดูตัวอย่างก่อนยืนยัน" : ""; ab938(); DT941(body);   /* V.938 · V.941 */
  };
  let draw = () => {
    let p = st.pv; if (!p) return;
    let tot = p.groups.reduce((s, g) => s + C795(g.total), 0), atot = p.groups.reduce((s, g) => s + C795(g.adv && g.adv.total), 0);
    sum.innerHTML = (p.errors.length ? `<div class="rcp795-err"><b>⚠ รายการที่ออกใบเสร็จไม่ได้ (${p.errors.length}) — ระงับการยืนยัน</b><ul>${p.errors.map((e) => `<li>${i(e.invoice_no || "-")}${e.job_no ? " · " + i(e.job_no) : ""} — ${i(e.reason)}</li>`).join("")}</ul><button class="btn btn-sm btn-o" id="rcp795-drop">นำรายการที่มีปัญหาออกจากรายการที่เลือก</button></div>` : "")
      + KP941(p, nR(), nA(), tot, atot)   /* V.941 : KPI CARD (ตัวเลขเดิม) */
      + p.groups.map((g, k) => `<div class="rcp795-g"><div class="rcp795-gh"><span>ลูกค้าที่ ${k + 1} · <b>${i(g.customer_name)}</b></span><span>${Number(g.count) ? `RCP ${Number(g.count)} รายการ · <b>${M795(g.total)}</b>` : "ไม่มี SERVICE"}${g.adv ? ` · ADV ${Number(g.adv.count)} รายการ · <b>${M795(g.adv.total)}</b>` : ""}</span></div>`
          /* V.940 : กรอบรายละเอียด CUSTOMER ซ่อน · ปุ่ม ตรวจสอบ / แก้ไข CUSTOMER อยู่แถบปุ่มด้านบน (CU940) */
          + GT941(g, st)   /* V.941 : ตาราง SERVICE (RCP) / ADVANCE (ADV) — คอลัมน์ / ข้อมูล / ปุ่ม ✕ เดิม */
          + `</div>`).join("");
    sum.querySelectorAll("[data-rm931]").forEach((b) => { b.onclick = () => { if (st.busy || st.done) return; if (ids.length <= 1) { k("ฉบับร่างต้องมีอย่างน้อย 1 INVOICE — หากไม่ต้องการแล้วให้ลบฉบับร่างที่แท็บ ฉบับร่าง (DRAFT)", "err"); return; } RK938(st, b.dataset.rm931); ids = ids.filter((z) => z !== b.dataset.rm931); st.dirty = !0; bn(); load(); }; });   /* V.931 · V.938 : จำรายการที่นำออก (เพิ่มกลับได้ก่อนบันทึก) */
    ab938();   /* V.940 : ปุ่ม CUSTOMER (ระบบเก่า) = แถบปุ่มด้านบน · การทำงานเดิม (cust836 → โหลดใหม่) */
    let dr = q("#rcp795-drop"); dr && (dr.onclick = () => { p.errors.forEach((e) => SEL795.delete(e.rx823_id ? "rx:" + e.rx823_id : String(e.invoice_id))); RS795(t); t.querySelectorAll(".rcp795-cb[data-rcp]").forEach((c) => { c.checked = SEL795.has(c.dataset.rcp); }); ids = st.dr ? (st.dirty = !0, ids.filter((z) => !p.errors.some((e) => (e.rx823_id ? "rx:" + e.rx823_id : String(e.invoice_id)) === z))) : [...SEL795.keys()]; st.dr && bn(); /* V.931 */ ids.length ? load() : (sum.innerHTML = '<div class="empty">ไม่มีรายการที่เลือก</div>', st.pv = null, sync()); });
    sync();
  };
  let load = async () => {
    st.pv = null; st.seen = !1; sync(); sum.innerHTML = '<div class="load-row"><div class="spin"></div><div class="mt-1">กำลังตรวจข้อมูลล่าสุดจาก Server…</div></div>';
    try { let r = B8().length ? await V("njacc_rcp835_preview", { p: { invoice_ids: A8(), rx_ids: B8() } }) : await V("njacc_rcp818_preview", { p: { invoice_ids: ids } }); st.pv = { errors: r && r.errors || [], groups: r && r.groups || [] }; SO939(st.pv); draw(); }   /* V.830 · V.939 : INVOICE น้อย → มาก */
    catch (e) { sum.innerHTML = `<div class="rcp795-err">${i(RE795(e))}</div>`; sync(); }
  };
  let keys = (pairs) => (pairs || []).map((z) => [z.rcp && ((z.rcp.src === "EXCEL" ? "xl:" : "") + z.rcp.id), z.adv && (z.adv.src === "EXCEL" ? "xadv:" : "adv:") + z.adv.id].filter(Boolean).join(",")).filter(Boolean);   /* V.830 : ใบเสร็จ Excel = xl:<id> */
  let issue = async (confirmFn) => {   /* SAVE จริง (RCP + ADV ธุรกรรมเดียว) · กดซ้ำ = request_id เดิม → เอกสารเดิม ไม่ออกเลขใหม่ */
    if (st.done) return st.done;
    if (st.busy || !st.pv || st.pv.errors.length) return null;
    if (NC836(st.pv)) { k("กรุณาตรวจสอบ / ยืนยัน CUSTOMER ของรายการ UPLOAD EXCEL ก่อนออกใบเสร็จ", "err"); return null; }   /* V.836 */
    let d = q("#rcp795-date").value, m = q("#rcp795-method").value, cnt = st.pv.groups.reduce((s, g) => s + Number(g.count || 0) + Number(g.adv && g.adv.count || 0), 0);
    if (!d || !m) { k("กรุณาเลือกวันที่ใบเสร็จและวิธีรับชำระ", "err"); return null; }
    if (!(await confirmFn(`ออกใบเสร็จ SERVICE (RCP) <b>${nR()} ฉบับ</b> + ADVANCE (ADV) <b>${nA()} ฉบับ</b> · ${cnt} รายการ · วันที่ ${D795(d)} · ${i(PML795(m))}<br>เมื่อยืนยันแล้ว ระบบจะออกเลข RCP / ADV จริงพร้อมกัน เปลี่ยนรายการเป็น PAID ย้ายไปแถบ “ใบเสร็จที่ออกแล้ว” และล็อกข้อมูลทันที (แก้ไข / ลบ / UNPOST ไม่ได้)`))) return null;
    st.busy = !0; sync(); let ok = q("#rcp795-ok"); ok.textContent = "กำลังบันทึก…";
    try {
      let exp = st.pv.groups.flatMap((g) => (g.all || []).map((z) => ({ invoice_id: z.invoice_id, invoice_amount: z.invoice_amount, wht_amount: z.wht_amount, received: z.received, adv_amount: z.adv_amount, customer_id: g.customer_id, invoice_no: z.invoice_no, rx823_id: z.rx823_id, customer_key: z.customer_key || g.customer_key, cust_ver: z.cust_ver })));   /* V.836 : ชื่อลูกค้าใน Excel ต่อรายการ + ver ของ CUSTOMER ที่ยืนยัน */
      let xb = exp.filter((z) => z.rx823_id);   /* V.830 : มีรายการ Excel = njacc_rcp835_issue (FLOW B + FLOW A เดิมในธุรกรรมเดียว) · ไม่มี = njacc_rcp818_issue เดิม */
      if (st.dr && st.dirty) await save(!0);   /* V.931 : แก้ไขค้างอยู่ = บันทึกฉบับร่างก่อน POST */
      let r = st.dr ? await V("njacc_rdf931_post", { p: { draft_id: st.dr.id, ver: st.dr.ver, request_id: st.req, receipt_date: d, payment_method: m, issuer: IS795(x), expected: exp } })   /* V.931 */
        : xb.length ? await V("njacc_rcp835_issue", { p: { request_id: st.req, invoice_ids: exp.filter((z) => z.invoice_id).map((z) => z.invoice_id), rx_ids: xb.map((z) => z.rx823_id), receipt_date: d, payment_method: m, issuer: IS795(x), expected: exp } })
        : await V("njacc_rcp818_issue", { p: { request_id: st.req, invoice_ids: exp.map((z) => z.invoice_id), receipt_date: d, payment_method: m, issuer: IS795(x), expected: exp } });
      st.done = r && r.pairs || []; st.req = RQ795();
      SEL795.clear(); BAD795.clear(); RS795(t);
      let all = [].concat(r && r.receipts || [], r && r.advs || []);
      sum.innerHTML = `<div class="rcp795-okbox"><b>✅ ออกใบเสร็จสำเร็จ RCP ${(r && r.receipts || []).length} ฉบับ · ADV ${(r && r.advs || []).length} ฉบับ</b> — รายการเปลี่ยนเป็น PAID ย้ายไปแถบ “ใบเสร็จที่ออกแล้ว” และล็อกแล้ว</div>`
        + `<table class="tbl rcp795-t"><thead><tr><th>ลูกค้า</th><th>RECEIPT (RCP)</th><th class="r">Payment Received</th><th>RECEIPT ADVANCE (ADV)</th><th class="r">Advance Amount</th><th></th></tr></thead><tbody>${st.done.map((z, j) => `<tr><td>${i(z.customer_name || "")}</td><td class="t-b">${i(z.rcp ? z.rcp.receipt_no : "-")}</td><td class="r">${z.rcp ? M795(z.rcp.total) : "-"}</td><td class="t-b">${i(z.adv ? z.adv.receipt_no : "-")}</td><td class="r">${z.adv ? M795(z.adv.total) : "-"}</td><td class="r"><button class="btn btn-sm btn-p" data-rcp-open="${i(keys([z])[0] || "")}">ดู / ดาวน์โหลด / พิมพ์</button></td></tr>`).join("")}</tbody></table>`;
      sum.querySelectorAll("[data-rcp-open]").forEach((b) => { b.onclick = () => open([b.dataset.rcpOpen]); });
      foot.insertAdjacentHTML("beforeend", `<button class="btn btn-green" id="rcp795-all-docs">📄 ดู / ดาวน์โหลด / พิมพ์ (${all.length} ฉบับ)</button>`);
      q("#rcp795-all-docs").onclick = () => open(keys(st.done));
      ok.textContent = "✅ ออกแล้ว"; k("ออกใบเสร็จ " + all.map((z) => z.receipt_no).join(", ") + " แล้ว", "ok");
      try { CTX795 && CTX795.refresh && CTX795.refresh(); } catch (e) {} st.dr && (bn(), DR931(t));   /* V.931 */
      return st.done;
    } catch (e) {
      let msg = RE795(e); k("ออกใบเสร็จไม่สำเร็จ — " + msg, "err"); ok.textContent = "🟢 POST ออกเลขใบเสร็จ";
      if (/NJACC_RCP_(CHANGED|INVALID)|NJACC_CUST836/.test(String(e && e.message || e))) { await load(); sum.insertAdjacentHTML("afterbegin", `<div class="rcp795-err">${i(msg)}</div>`); }
      return null;
    } finally { st.busy = !1; sync(); }
  };
  let open = async (ks, pr, md) => {   /* เอกสารที่บันทึก (เลขจริง · สำเนา ณ เวลาออก) — ดู / PRINT / SAVE PDF ซ้ำได้ ไม่ออกเลขใหม่ */
    try {
      let docs = await RL795(ks); await showDocs(docs, { sample: !1, m844: md });
      if (pr) { let dd = FD844(docs, MD844(docs, md)); (await PX869(dd, FX814(dd), null, !1)) || RX795(dd.map((d) => RF795(d, !1)).join(""), FX814(dd)); }   /* V.870 */
    } catch (e) { back(); k("เปิดใบเสร็จไม่สำเร็จ — " + RE795(e) + " (ดาวน์โหลดภายหลังได้จากแถบใบเสร็จที่ออกแล้ว)", "err"); }
  };
  q("#rcp795-date").onchange = () => { st.seen = !1; st.dr && (st.dirty = !0, bn()); sync(); };
  q("#rcp795-method").onchange = () => { st.seen = !1; st.dr && (st.dirty = !0, bn()); sync(); };
  q("#rcp795-pv").onclick = async () => {
    let d = q("#rcp795-date").value, m = q("#rcp795-method").value; if (!st.pv || !d || !m) return;
    let I = IS795(x), docs = [];
    st.pv.groups.forEach((g, n) => {
      let C = { name: g.customer_name, tax_id: g.customer_tax_id, branch_code: g.customer_branch, address: g.customer_address };
      Number(g.count) && docs.push({ pk: "S" + n, receipt_no: "SAMPLE", receipt_date: d, payment_method: m, issuer: I, credit: g.credit, customer: C,
        items: (g.items || []).map((z, j) => ({ no: j + 1, invoice_no: z.invoice_no, invoice_date: z.invoice_date, description: "SERVICE CHARGE", invoice_amount: z.invoice_amount, wht_amount: z.wht_amount, received: z.received, service_amount: z.service_amount })),   /* V.839 */
        invoice_amount: g.invoice_amount, wht_amount: g.wht_amount, total: g.total });
      g.adv && docs.push({ kind: "ADV", pk: "S" + n, receipt_no: "SAMPLE", receipt_date: d, payment_method: m, issuer: I, credit: g.adv.credit, customer: C, status: "ACTIVE",
        items: (g.adv.items || []).map((z, j) => ({ no: j + 1, invoice_no: z.invoice_no, invoice_date: z.invoice_date, description: "Advance Charge", amount: z.amount })), total: g.adv.total });
    });
    st.seen = !0; sync();
    let after = async (pr, md) => { let r = await issue(ASK814); if (!r) return; await open(keys(r), pr, md); };   /* V.844 : md = ตัวเลือกเอกสาร */
    await showDocs(docs, { sample: !st.done, commit: st.done ? null : (md) => after(!1, md), printX: st.done ? null : (md) => after(!0, md) });
  };
  q("#rcp795-ok").onclick = async () => {
    if (st.busy || !st.pv || st.pv.errors.length || !st.seen) return;
    back();
    let r = await issue(ask); r && (await open(keys(r)));
  };
  /* V.931 : ฉบับร่าง — แถบสถานะ + บันทึก (สร้าง / แก้ไข) · ยังไม่ออกเลข · ยังไม่ตัดยอด */
  function bn() { ab938(); let h = q("#rdf931-bn"); if (!h) return; h.hidden = !st.dr;   /* V.938 */ st.dr && (h.innerHTML = st.done ? `✅ <b>ฉบับร่าง ${i(st.dr.label || "")}</b> POST ออกเลขใบเสร็จแล้ว` : `📝 <b>ฉบับร่าง ${i(st.dr.label || "")}</b> · ยังไม่ออกเลข RCP / ADV · ยังไม่ตัดยอดรับชำระ${st.dirty ? ' · <span class="rdf931-dt">มีการแก้ไขที่ยังไม่บันทึก</span>' : ""}`); }
  async function save(quiet) {
    if (st.done || !st.pv || (st.busy && !quiet)) return null;
    if (st.pv.errors.length) { if (quiet) throw new Error("มีรายการที่ออกใบเสร็จไม่ได้ — กรุณานำรายการที่มีปัญหาออกก่อน"); k("บันทึกฉบับร่างไม่ได้ — มีรายการที่ออกใบเสร็จไม่ได้ กรุณานำรายการที่มีปัญหาออกก่อน", "err"); return null; }
    let sv = q("#rdf931-save"), was = st.busy; st.busy = !0; sync(); sv && (sv.textContent = "กำลังบันทึกฉบับร่าง…");
    try {
      let nw = !st.dr, r = await V("njacc_rdf931_save", { p: { draft_id: st.dr ? st.dr.id : null, ver: st.dr ? st.dr.ver : null, src837: B8().length ? "XLS" : "ACC", invoice_ids: A8(), rx_ids: B8(), receipt_date: q("#rcp795-date").value || null, payment_method: q("#rcp795-method").value || null } });
      st.dr = { id: r.id, ver: r.ver, label: r.draft_label }; st.dirty = !1; bn();
      if (nw) { ids.forEach((z) => { SEL795.delete(z); BAD795.delete(z); }); RS795(t); draw(); try { CTX795 && CTX795.refresh && CTX795.refresh(); } catch (e) {} }   /* INVOICE ย้ายออกจากรอรับชำระ → ฉบับร่าง */
      else { ids.forEach((z) => { SEL795.delete(z); BAD795.delete(z); }); RS795(t); st.rm938 && st.rm938.clear(); try { CTX795 && CTX795.refresh && CTX795.refresh(); } catch (e) {} }   /* V.938 : แก้ไขฉบับร่างเดิม — INVOICE ที่เพิ่มออกจากรอรับชำระ · ที่นำออกกลับไปรอรับชำระ */
      DR931(t);
      quiet || k("บันทึกฉบับร่าง " + (r.draft_label || "") + " แล้ว — ยังไม่ออกเลขใบเสร็จ · เปิดทำต่อได้ที่แท็บ ฉบับร่าง (DRAFT)", "ok");
      return r;
    } catch (e) {
      if (quiet) throw e;
      k("บันทึกฉบับร่างไม่สำเร็จ — " + RE795(e), "err");
      if (/NJACC_RCP_INVALID/.test(String(e && e.message || e))) { st.busy = was; await load(); }
      return null;
    } finally { st.busy = was; sv && (sv.textContent = "🔵 บันทึกฉบับร่าง (SAVE DRAFT)"); sync(); }
  }
  /* ═══ V.938 : ➕ เพิ่ม INVOICE ในฉบับร่างเดิม (เฉพาะหน้าต่างฉบับร่างที่ยังไม่ POST) ═══ */
  function ab938() {
    let b = q("#rdf938-bar"); if (!b) return;
    let xg = !st.done && st.pv ? (st.pv.groups || []).filter((g) => g.src === "EXCEL") : [];   /* V.940 : กลุ่มระบบเก่า = ปุ่ม CUSTOMER */
    let on = !st.done && (!!st.dr || xg.length > 0); b.hidden = !on; if (!on) return;
    if (!b.__w938) { b.__w938 = 1; ST938(); b.innerHTML = '<button type="button" class="btn rdf938-add" id="rdf938-add" title="เพิ่ม INVOICE รอรับชำระของลูกค้ารายเดิม เข้าฉบับร่างนี้ · ✕ = นำออก · กด บันทึกฉบับร่าง (SAVE DRAFT) เพื่อบันทึกทับฉบับร่างเดิม">➕ เพิ่ม INVOICE</button><span class="rdf938-h">เพิ่มจากรายการรอรับชำระของลูกค้ารายเดิม · ✕ = นำออก · กด <b>บันทึกฉบับร่าง (SAVE DRAFT)</b> เพื่อบันทึกทับฉบับร่างเดิม</span>'; b.querySelector("#rdf938-add").onclick = () => { pk938(); }; }
    let ad = b.querySelector("#rdf938-add"); ad.hidden = !st.dr; ad.disabled = !!(st.busy || !st.pv || st.pick938);
    CU940(b, xg, () => { load(); });
  }
  async function pk938() {
    if (!st.dr || st.done || st.busy || !st.pv || st.pick938) return;
    let grp = st.pv.groups || [], src = (dr0 && dr0.src) || (B8().length ? "XLS" : "ACC");
    let accG = grp.filter((g) => g.src !== "EXCEL" && g.customer_id), xG = grp.filter((g) => g.src === "EXCEL");
    let ck = new Set(); accG.forEach((g) => ck.add("A:" + g.customer_id + "|" + (g.company_group || "NJ"))); xG.forEach((g) => (g.customer_keys || [g.customer_key]).forEach((z) => z && ck.add("K:" + String(z).trim().toUpperCase())));
    let names = [...new Set(src === "XLS" ? xG.flatMap((g) => g.customer_keys || [g.customer_key]) : accG.map((g) => g.customer_name))].filter((z) => z && String(z).trim());
    let one = src !== "XLS" && accG.length === 1 ? accG[0].customer_id : null, cg = accG[0] && accG[0].company_group || "NJ";
    let cn = [...new Set(grp.map((g) => g.customer_name).filter(Boolean))];
    if (!one && !names.length) { k("ไม่พบลูกค้าของฉบับร่างนี้ — เพิ่ม INVOICE ไม่ได้", "err"); return; }
    let pn = q("#rdf938-pane"), sel = new Set(), rows = [], qv = "", seq = 0;
    st.pick938 = 1; pf.hidden = !0; pn.hidden = !1; foot.style.display = "none"; ab938();   /* ปุ่มล่างเดิมซ่อนระหว่างเลือก (คืนค่าเมื่อปิด) */
    let close = () => { st.pick938 = 0; pn.hidden = !0; pn.innerHTML = ""; pf.hidden = !1; foot.style.display = ""; sync(); };
    pn.innerHTML = `<div class="rdf938-hd"><b>➕ เพิ่ม INVOICE เข้าฉบับร่าง ${i(st.dr.label || "")}</b><span>ลูกค้า : <b>${i(cn.join(" · "))}</b> · ${src === "XLS" ? "ระบบเก่า (UPLOAD EXCEL)" : "ระบบใหม่ (ACCOUNTING)"} · เฉพาะรายการรอรับชำระ (ยังไม่รับชำระครบ · ไม่อยู่ในฉบับร่างอื่น)</span></div>`
      + `<div class="rdf938-fb"><input class="inp" id="rdf938-q" placeholder="ค้นหาเลข INVOICE" autocomplete="off"><button type="button" class="btn btn-o" id="rdf938-go">🔍 ค้นหา</button><button type="button" class="btn btn-o" id="rdf938-all">☑ เลือกทั้งหมด</button><span class="rdf938-n" id="rdf938-n"></span></div>`
      + `<div class="tbl-wrap rdf938-w"><table class="tbl rdf938-t"><thead><tr><th class="center"><input type="checkbox" id="rdf938-ca" title="เลือกทั้งหมด"></th><th>Invoice</th><th>Invoice Date</th><th>ประเภท</th><th>เลขที่งาน</th><th>ลูกค้า</th><th class="r">ยอดค้างรับ</th></tr></thead><tbody id="rdf938-tb"><tr><td colspan="7"><div class="load-row"><div class="spin"></div></div></td></tr></tbody></table></div>`
      + `<div class="rdf938-ft"><button type="button" class="btn btn-o" id="rdf938-x">ยกเลิก</button><button type="button" class="btn rdf938-ok" id="rdf938-ok" disabled>✅ ยืนยันเพิ่ม INVOICE</button></div>`;
    let p = (s) => pn.querySelector(s), tb = p("#rdf938-tb");
    let key = (r) => r.src823 ? (r.rx823_id ? "rx:" + r.rx823_id : "") : (r.invoice_id ? String(r.invoice_id) : "");
    let typ = (r) => { let a = []; if (r.src823) { let z = r.rx838 || {}; z.svc_st === "NEED" && a.push("S"); z.adv_st === "NEED" && a.push("A"); } else { C795(r.service_amount) > 0 && a.push("S"); C795(r.advance_amount) > 0 && a.push("A"); } return a.map((z) => z === "S" ? '<span class="rdf938-s">SERVICE</span>' : '<span class="rdf938-a">ADVANCE</span>').join(" ") || "-"; };
    let cnt = () => { let n = sel.size; p("#rdf938-n").textContent = "แสดง " + rows.length.toLocaleString("th-TH") + " รายการ" + (p("#rdf938-n").dataset.more ? " (3,000 รายการแรก — ค้นหาเลข INVOICE เพื่อหาเพิ่ม)" : "") + " · เลือก " + n.toLocaleString("th-TH"); let o = p("#rdf938-ok"); o.disabled = !n; o.textContent = "✅ ยืนยันเพิ่ม INVOICE" + (n ? " (" + n.toLocaleString("th-TH") + ")" : ""); let ca = p("#rdf938-ca"); ca.checked = rows.length > 0 && rows.every((r) => sel.has(r.k)); ca.indeterminate = !ca.checked && rows.some((r) => sel.has(r.k)); };
    let draw938 = () => {
      tb.innerHTML = rows.length ? rows.map((r) => `<tr${r.rm ? ' class="rdf938-rm"' : ""}><td class="center"><input type="checkbox" data-k938="${i(r.k)}"${sel.has(r.k) ? " checked" : ""}></td><td class="t-b">${i(r.invoice_no || "-")}${r.rm ? ' <span class="rdf938-rt" title="นำออกจากฉบับร่างนี้ในหน้าต่างนี้ (ยังไม่บันทึก)">นำออกแล้ว</span>' : ""}</td><td>${D795(r.invoice_date)}</td><td>${r.ty}</td><td class="t-3">${i(r.job_no || "")}</td><td>${i(r.customer_name || "")}</td><td class="r">${M795(r.amt)}</td></tr>`).join("")
        : `<tr><td colspan="7" class="empty">${qv ? "ไม่พบ INVOICE รอรับชำระตามคำค้นหา" : "ไม่มี INVOICE รอรับชำระของลูกค้ารายนี้ที่เพิ่มได้"}</td></tr>`;
      tb.querySelectorAll("[data-k938]").forEach((c) => { c.onchange = () => { c.checked ? sel.add(c.dataset.k938) : sel.delete(c.dataset.k938); cnt(); }; });
      cnt();
    };
    let get = async () => {
      let my = ++seq; tb.innerHTML = '<tr><td colspan="7"><div class="load-row"><div class="spin"></div><div class="mt-1">กำลังโหลดรายการรอรับชำระจาก Server…</div></div></td></tr>';
      try {
        let out = [], seen = new Set(ids), tot = 0;
        let one1 = (n) => V("njacc_receipt_pending", { p: { src837: src, company_group: cg, customer_id: one, f833_customer_names: one ? null : names, q: qv || null, page: n, size: 200 } });
        let put = (r) => (r && r.rows || []).forEach((z) => { let kk = key(z); if (!kk || seen.has(kk)) return; seen.add(kk); out.push({ k: kk, invoice_no: z.invoice_no, invoice_date: z.invoice_date, job_no: z.job_no, customer_name: z.customer_name, amt: z.outstanding, ty: typ(z) }); });
        let r1 = await one1(1); if (my !== seq) return; tot = Number(r1 && r1.total || 0); put(r1);
        let last = Math.min(15, Math.ceil(tot / 200));   /* สูงสุด 3,000 รายการ (เท่าขีดจำกัดต่อใบเสร็จเดิม) · โหลดหน้าที่เหลือครั้งละ 4 คำขอ */
        for (let a = 2; a <= last; a += 4) { let rs = await Promise.all([a, a + 1, a + 2, a + 3].filter((n) => n <= last).map(one1)); if (my !== seq) return; rs.forEach(put); }
        p("#rdf938-n").dataset.more = tot > 3000 ? "1" : "";
        let rmv = [...(st.rm938 || new Map()).values()].filter((z) => !seen.has(z.k) && (!qv || String(z.invoice_no || "").toLowerCase().includes(qv.toLowerCase())));
        rows = SR939(rmv.map((z) => Object.assign({ rm: 1 }, z)).concat(out));   /* V.939 : INVOICE น้อย → มาก (รวมรายการที่นำออก) */
        [...sel].forEach((z) => { rows.some((r) => r.k === z) || sel.delete(z); });
        draw938();
      } catch (e) { if (my === seq) tb.innerHTML = `<tr><td colspan="7" class="rcp795-err">${i(RE795(e))}</td></tr>`; }
    };
    let go = () => { qv = p("#rdf938-q").value.trim(); get(); };
    p("#rdf938-go").onclick = go; p("#rdf938-q").onkeydown = (ev) => { ev.key === "Enter" && go(); };
    p("#rdf938-all").onclick = () => { rows.forEach((r) => sel.add(r.k)); draw938(); };
    p("#rdf938-ca").onchange = (ev) => { ev.target.checked ? rows.forEach((r) => sel.add(r.k)) : rows.forEach((r) => sel.delete(r.k)); draw938(); };
    p("#rdf938-x").onclick = () => close();
    p("#rdf938-ok").onclick = async () => {
      let add = [...sel].filter((z) => !ids.includes(z)); if (!add.length) { close(); return; }
      if (ids.length + add.length > 3000) { k("ฉบับร่างมีได้สูงสุด 3,000 Invoice", "err"); return; }
      let ob = p("#rdf938-ok"); ob.disabled = !0; ob.textContent = "กำลังตรวจสอบ…";
      try {
        let nx = ids.concat(add), A = nx.filter((z) => !/^rx:/.test(z)), Bx = nx.filter((z) => /^rx:/.test(z)).map((z) => z.slice(3));
        let r = Bx.length ? await V("njacc_rcp835_preview", { p: { invoice_ids: A, rx_ids: Bx } }) : await V("njacc_rcp818_preview", { p: { invoice_ids: A } });   /* ตัวตรวจเดิมของหน้าต่างออกใบเสร็จ */
        let ak = new Set(add), bad = new Map();
        (r && r.errors || []).forEach((e) => { let z = e.rx823_id ? "rx:" + e.rx823_id : String(e.invoice_id || ""); ak.has(z) && bad.set(z, (e.invoice_no || "-") + " — " + (e.reason || "ออกใบเสร็จไม่ได้")); });
        (r && r.groups || []).forEach((g) => {
          let own = g.src === "EXCEL" ? (g.customer_keys || [g.customer_key]).every((z) => ck.has("K:" + String(z || "").trim().toUpperCase())) : ck.has("A:" + g.customer_id + "|" + (g.company_group || "NJ"));
          own || (g.all || []).forEach((a) => { let z = a.rx823_id ? "rx:" + a.rx823_id : String(a.invoice_id || ""); ak.has(z) && bad.set(z, (a.invoice_no || "-") + " — ลูกค้ารายอื่น (" + (g.customer_name || "-") + ")"); });
        });
        let ok = add.filter((z) => !bad.has(z));
        if (bad.size) k("เพิ่มไม่ได้ " + bad.size.toLocaleString("th-TH") + " รายการ : " + [...bad.values()].slice(0, 5).join(" · ") + (bad.size > 5 ? " …" : ""), "err");
        if (!ok.length) { ob.disabled = !1; cnt(); return; }
        ids = ids.concat(ok); ok.forEach((z) => st.rm938 && st.rm938.delete(z)); st.dirty = !0;
        close(); bn();
        k("เพิ่ม INVOICE " + ok.length.toLocaleString("th-TH") + " รายการ — คำนวณยอดใหม่แล้ว · กด บันทึกฉบับร่าง (SAVE DRAFT) เพื่อบันทึกทับ " + (st.dr.label || "ฉบับร่างเดิม"), "ok");
        await load();
      } catch (e) { k("เพิ่ม INVOICE ไม่สำเร็จ — " + RE795(e), "err"); ob.disabled = !1; cnt(); }
    };
    await get(); setTimeout(() => { let z = p("#rdf938-q"); z && z.focus(); }, 0);
  }
  q("#rdf931-save").onclick = () => { save(!1); };
  bn();
  await load();
  return { preview: () => { let b = q("#rcp795-pv"); if (b && !b.disabled) { b.click(); return !0; } return !1; } };   /* V.931 : แท็บฉบับร่าง — ปุ่ม ดูตัวอย่าง / POST */
}
/* V.938 : จำรายการที่นำออกจากฉบับร่างในหน้าต่างนี้ (ยังไม่บันทึก = ยังผูกกับฉบับร่างนี้ จึงไม่อยู่ในรอรับชำระ) → แสดงในหน้าต่างเพิ่ม INVOICE ให้เพิ่มกลับได้ */
/* ═══ V.939 (RUN-939) : เรียง INVOICE จากน้อยไปมาก — คีย์เดียวกับ Server (njacc_natkey819 · V.819) : ช่วงตัวเลขเติม 0 ให้ยาว 20 หลัก · ตัวอักษรพิมพ์ใหญ่
   เรียงด้วยเลข INVOICE เท่านั้น (เลขเท่ากัน = เลขดิบ · วันที่ เพื่อให้ลำดับคงที่) · ไม่เปลี่ยนรายการ / ยอด / ID ═══ */
function NK939(v) { return (String(v == null ? "" : v).match(/[0-9]+|[^0-9]+/g) || []).map((t) => /^[0-9]/.test(t) ? t.padStart(20, "0") : t.toUpperCase()).join(""); }
function CP939(a, b) {
  let x = NK939(a && a.invoice_no), y = NK939(b && b.invoice_no);
  if (x !== y) return x < y ? -1 : 1;
  let p = String(a && a.invoice_no || ""), q = String(b && b.invoice_no || ""); if (p !== q) return p < q ? -1 : 1;
  let d = String(a && a.invoice_date || ""), e = String(b && b.invoice_date || ""); return d < e ? -1 : d > e ? 1 : 0;
}
function SR939(a) { return Array.isArray(a) ? a.slice().sort(CP939) : a; }
function SO939(pv) {   /* หน้าต่างออกใบเสร็จ / ฉบับร่าง / ตัวอย่าง PDF : รายการในแต่ละใบ (RCP · ADV) */
  try { (pv && pv.groups || []).forEach((g) => { Array.isArray(g.items) && g.items.sort(CP939); g.adv && Array.isArray(g.adv.items) && g.adv.items.sort(CP939); Array.isArray(g.all) && g.all.sort(CP939); }); pv && Array.isArray(pv.errors) && pv.errors.sort(CP939); } catch (e) {}
  return pv;
}
/* ═══ V.940 : หน้าต่างสร้างใบเสร็จ / ฉบับร่าง — ซ่อนรายละเอียด (การแสดงผลเท่านั้น) · ปุ่ม CUSTOMER อยู่แถบเดียวกับ ➕ เพิ่ม INVOICE ═══ */
function ST940() {
  if (document.getElementById("st940")) return;
  let s = document.createElement("style"); s.id = "st940";
  s.textContent = ".rcp940 #rdf931-bn,.rcp940 .rdf938-h,.rcp940 .rcp795-gh,.rcp940 .rcp795-f .req{display:none!important}"
    + ".rcp940 .rcp795-g{border:0!important;border-radius:0!important;background:transparent!important;margin-bottom:8px}"
    + ".rcp940 .rdf938-bar{flex-wrap:nowrap!important;gap:8px!important;justify-content:flex-start;overflow-x:auto;margin:0 0 10px}"
    + ".rcp940 .rdf938-bar>.btn{flex:0 0 auto;height:40px;padding:0 16px;border-radius:8px!important;font-weight:700!important;color:#fff!important;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;line-height:1}"
    + ".rcp940 .rdf938-bar>.btn[hidden]{display:none!important}"
    + ".rcp940 .btn.cu940{background:#2563EB!important;border:1px solid #2563EB!important}.rcp940 .btn.cu940:disabled{opacity:.5}"
    + ".rcp940 .rcp795-f{margin-bottom:8px}.rcp940 .rcp795-hd{margin-bottom:8px}";
  document.head.appendChild(s);
}
function CU940(bar, xg, reload) {   /* ปุ่ม ตรวจสอบ / แก้ไข CUSTOMER (ระบบเก่า) : 1 ปุ่มต่อกลุ่มลูกค้า · เปิดหน้าต่างเดิม (adv-legacy-L836.js cust836) · ยืนยันแล้วโหลดใหม่ */
  try {
    let sig = JSON.stringify(xg.map((g) => [g.customer_keys || [g.customer_key], g.customer_status]));
    if (bar.__cu940 === sig) return; bar.__cu940 = sig;
    bar.querySelectorAll(".cu940").forEach((z) => z.remove());
    xg.forEach((g, n) => {
      let b = document.createElement("button"); b.type = "button"; b.className = "btn cu940"; b.dataset.c836 = JSON.stringify(g.customer_keys || [g.customer_key]);
      b.textContent = "ตรวจสอบ / แก้ไข CUSTOMER" + (xg.length > 1 ? " " + (n + 1) : "") + (g.customer_status !== "OK" ? " (ต้องยืนยัน)" : "");
      b.title = (g.customer_name || "") + (g.customer_status !== "OK" ? " — ยังไม่ยืนยัน CUSTOMER : ออกใบเสร็จไม่ได้จนกว่าจะยืนยัน" : " — ยืนยันแล้ว");
      b.onclick = async () => { try { let m = await import("./adv-legacy-L836.js"); (await m.cust836(JSON.parse(b.dataset.c836), {})) && reload(); } catch (e) { k("เปิดหน้าต่าง CUSTOMER ไม่สำเร็จ — " + (e && e.message || e), "err"); } };
      bar.appendChild(b);
    });
  } catch (e) {}
}
/* ═══ V.941 : REDESIGN หน้าต่างสร้างใบเสร็จ / ฉบับร่าง (ระบบใหม่ + ระบบเก่า) — การแสดงผลเท่านั้น ═══ */
function ST941() {
  if (document.getElementById("st941")) return;
  let s = document.createElement("style"); s.id = "st941";
  s.textContent = ".modal.rcp941>.modal-b{background:#F5F7FA}.modal.rcp941>.modal-f{background:#fff;border-top:1px solid #E2E8F0;box-shadow:0 -4px 14px rgba(15,23,42,.06);position:relative;z-index:6}"
    + ".rcp940{font-size:14px;color:#0F172A}"
    /* ปุ่มบน */
    + ".rcp940 .rdf938-bar>.btn{font-size:14px;gap:6px}.rcp940 .rdf938-bar{margin:0 0 12px}"
    /* วันที่ / วิธีรับชำระ */
    + ".rcp940 .rcp795-f{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px!important;margin:0 0 12px!important}"
    + ".rcp940 .rcp795-f label{min-width:0!important;gap:6px!important;font-size:13.5px!important;font-weight:700;color:#334155}"
    + ".rcp940 .rcp795-f .inp,.rcp940 .rcp795-f .sel{box-sizing:border-box;width:100%;height:40px!important;min-height:40px;border:1px solid #CBD5E1;border-radius:8px!important;background:#fff;font-size:14.5px;padding:0 12px}"
    + ".rcp941-dt{position:relative;display:block}.rcp941-dt input{color:transparent!important;cursor:pointer}.rcp941-dt input::-webkit-datetime-edit{opacity:0}"
    + ".rcp941-dv{position:absolute;left:13px;top:50%;transform:translateY(-50%);pointer-events:none;font-size:14.5px;font-weight:600;color:#0F172A}.rcp941-dv.e{color:#94A3B8;font-weight:400}"
    /* KPI CARD */
    + ".rcp940 .rcp941-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 12px!important;font-size:14px}"
    + ".rcp941-k{border-radius:8px;padding:9px 14px;border:1px solid #E2E8F0;background:#fff;min-width:0}.rcp941-k .kl{font-size:12.5px;font-weight:700;letter-spacing:.03em;color:#475569}"
    + ".rcp941-k .kv{font-size:23px;font-weight:800;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}.rcp941-k .kv small{font-size:14px;font-weight:700;margin-left:4px}.rcp941-k .ks{font-size:12.5px;color:#64748B}"
    + ".rcp941-k.k-s{background:#EFF6FF;border-color:#BFDBFE}.rcp941-k.k-s .kl,.rcp941-k.k-s .kv{color:#1E40AF}"
    + ".rcp941-k.k-a{background:#FFF7ED;border-color:#FED7AA}.rcp941-k.k-a .kl,.rcp941-k.k-a .kv{color:#C2410C}"
    + ".rcp941-k.k-p .kv{color:#15803D}.rcp941-k.k-v .kv{color:#C2410C}"
    /* ตาราง */
    + ".rcp940 .rcp941-c{background:#fff;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;margin:0 0 12px}"
    + ".rcp940 .rcp941-c .rcp814-cap.rcp941-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0;padding:9px 14px;background:#1E3A5F;color:#fff;font-size:14px;font-weight:800}"
    + ".rcp940 .rcp941-c.rcp941-ca .rcp814-cap.rcp941-h{background:#C2410C;color:#fff}.rcp941-n{font-size:13px;font-weight:700;white-space:nowrap;opacity:.95}"
    + ".rcp941-tw{overflow:auto;max-height:max(240px,calc(100vh - 520px));overscroll-behavior:contain}"
    + ".rcp940 .rcp941-c .rcp795-t{width:100%;border-collapse:separate;border-spacing:0;margin:0}"
    + ".rcp940 .rcp941-c .rcp795-t th{position:sticky;top:0;z-index:2;background:#E8EEF6;color:#1E3A5F;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.02em;padding:9px 12px;border-bottom:1px solid #CBD5E1;white-space:nowrap}"
    + ".rcp940 .rcp941-c .rcp795-t td{font-size:14px;padding:8px 12px;height:auto;border-bottom:1px solid #EEF2F7;white-space:nowrap;background:#fff}"
    + ".rcp940 .rcp941-c .rcp795-t tbody tr:nth-child(even) td{background:#F8FAFC}.rcp940 .rcp941-c .rcp795-t tbody tr:hover td{background:#E0F2FE}"
    + ".rcp940 .rcp941-c .rcp795-t td.r,.rcp940 .rcp941-c .rcp795-t th.r{text-align:right;font-variant-numeric:tabular-nums}"
    + ".rcp940 .rcp941-c td.rcp941-iv{color:#1D4ED8;font-weight:700}.rcp940 .rcp941-c td.rcp941-pr{color:#15803D;font-weight:700}"
    + ".rcp940 .rcp941-c .rcp795-t tfoot td{position:sticky;bottom:0;z-index:2;background:#F1F5F9;border-top:2px solid #CBD5E1;border-bottom:0;font-weight:800;color:#0F172A}"
    + ".rcp940 .rcp941-c .rcp795-t tfoot td.rcp941-pr{color:#15803D}"
    + ".rcp940 .btn.rdf931-rm{border:1px solid #DC2626!important;background:#FEF2F2!important;color:#DC2626!important;border-radius:8px}.rcp940 .btn.rdf931-rm:hover{background:#DC2626!important;color:#fff!important}"
    /* ปุ่มล่าง */
    + ".modal.rcp941 .rcp795-foot{display:flex;flex-wrap:nowrap;justify-content:flex-end;align-items:center;gap:8px}"
    + ".modal.rcp941 .rcp795-foot>.btn{height:40px;padding:0 18px;border-radius:8px!important;font-size:14px;font-weight:700;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}"
    + ".modal.rcp941 .rcp795-foot>[data-close]{background:#fff!important;border:1px solid #CBD5E1!important;color:#334155!important}"
    + ".modal.rcp941 .rcp795-foot>#rcp795-pv{background:#475569!important;border:1px solid #475569!important;color:#fff!important}.modal.rcp941 .rcp795-foot>#rcp795-pv:disabled{opacity:.5}"
    + "@media (max-width:760px){.rcp940 .rdf938-bar>.btn{padding:0 10px;font-size:13px}.rcp940 .rcp941-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.rcp941-k .kv{font-size:22px}.modal.rcp941 .rcp795-foot{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.modal.rcp941 .rcp795-foot>.btn{height:auto;min-height:40px;padding:4px 8px;font-size:13px;line-height:1.2;white-space:normal;text-align:center}.modal.rcp941 .rcp795-foot>.btn[hidden]{display:none!important}}";
  document.head.appendChild(s);
}
function KP941(p, nr, na, tot, atot) {   /* KPI CARD : จำนวนฉบับ (nR / nA เดิม) · จำนวน INVOICE · ยอดรวม (tot / atot เดิม) */
  let n = (v) => Number(v || 0).toLocaleString("en-US");
  let ci = p.groups.reduce((s, g) => s + Number(g.count || 0), 0), ca = p.groups.reduce((s, g) => s + Number(g.adv && g.adv.count || 0), 0);
  return `<div class="rcp795-hd rcp941-kpi">`
    + `<div class="rcp941-k k-s"><div class="kl">SERVICE (RCP)</div><div class="kv">${n(nr)}<small>ฉบับ</small></div><div class="ks">${n(ci)} INVOICE</div></div>`
    + `<div class="rcp941-k k-a"><div class="kl">ADVANCE (ADV)</div><div class="kv">${n(na)}<small>ฉบับ</small></div><div class="ks">${n(ca)} INVOICE</div></div>`
    + `<div class="rcp941-k k-p"><div class="kl">PAYMENT RECEIVED</div><div class="kv">${M795(tot / 100)}</div><div class="ks">THB</div></div>`
    + `<div class="rcp941-k k-v"><div class="kl">ADVANCE AMOUNT</div><div class="kv">${M795(atot / 100)}</div><div class="ks">THB</div></div></div>`;
}
function GT941(g, st) {   /* ตาราง : คอลัมน์ / ข้อมูล / ปุ่ม ✕ เดิม · TOTAL = ยอดกลุ่มจาก Server (ชุดเดียวกับ PDF ตัวอย่าง) */
  let n = (v) => Number(v || 0).toLocaleString("en-US"), dc = st.dr ? "<th></th>" : "", df = st.dr ? "<td></td>" : "";
  let si = g.items || [], ai = g.adv && g.adv.items || [];
  return (Number(g.count) ? `<div class="rcp941-c rcp941-cs"><div class="rcp814-cap rcp941-h"><span>ใบที่ 1 · SERVICE — RECEIPT (RCP)</span><span class="rcp941-n">${n(si.length)} รายการ</span></div><div class="rcp941-tw"><table class="tbl rcp795-t"><thead><tr><th>No.</th><th>Invoice</th><th>Invoice Date</th><th>เลขที่งาน</th><th class="r">Invoice Amount</th><th class="r">Withholding Tax (7%)</th><th class="r">Payment Received</th>${dc}</tr></thead><tbody>${si.map((x, j) => `<tr><td class="center">${j + 1}</td><td class="rcp941-iv">${i(x.invoice_no)}</td><td>${D795(x.invoice_date)}</td><td class="t-3">${i(x.job_no || "")}</td><td class="r">${M795(x.invoice_amount)}</td><td class="r">${M795(x.wht_amount)}</td><td class="r rcp941-pr">${M795(x.received)}</td>${RM931(st, x)}</tr>`).join("")}</tbody><tfoot><tr class="rcp941-tot"><td colspan="4">TOTAL</td><td class="r">${M795(g.invoice_amount)}</td><td class="r">${M795(g.wht_amount)}</td><td class="r rcp941-pr">${M795(g.total)}</td>${df}</tr></tfoot></table></div></div>` : "")
    + (g.adv ? `<div class="rcp941-c rcp941-ca"><div class="rcp814-cap rcp814-a rcp941-h"><span>ใบที่ ${Number(g.count) ? 2 : 1} · ADVANCE — RECEIPT ADVANCE (ADV)</span><span class="rcp941-n">${n(ai.length)} รายการ</span></div><div class="rcp941-tw"><table class="tbl rcp795-t"><thead><tr><th>No.</th><th>Invoice</th><th>Invoice Date</th><th>เลขที่งาน</th><th class="r">Advance Amount</th>${dc}</tr></thead><tbody>${ai.map((x, j) => `<tr><td class="center">${j + 1}</td><td class="rcp941-iv">${i(x.invoice_no)}</td><td>${D795(x.invoice_date)}</td><td class="t-3">${i(x.job_no || "")}</td><td class="r">${M795(x.amount)}</td>${RM931(st, x)}</tr>`).join("")}</tbody><tfoot><tr class="rcp941-tot"><td colspan="4">TOTAL</td><td class="r">${M795(g.adv.total)}</td>${df}</tr></tfoot></table></div></div>` : "");
}
function DT941(root) {   /* วันที่ใบเสร็จ แสดง DD/MM/YYYY — ค่าในช่อง (YYYY-MM-DD) ไม่เปลี่ยน */
  try {
    let inp = root.querySelector("#rcp795-date"), dv = root.querySelector(".rcp941-dv"); if (!inp || !dv) return;
    let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(inp.value || "");
    dv.textContent = m ? m[3] + "/" + m[2] + "/" + m[1] : "วว/ดด/ปปปป"; dv.classList.toggle("e", !m);
  } catch (e) {}
}
function DW941(root) {   /* ผูกการแสดงวันที่ (ไม่แทน onchange เดิม) · คลิกช่อง = เปิดปฏิทิน */
  try {
    let inp = root.querySelector("#rcp795-date"); if (!inp || inp.__w941) return; inp.__w941 = 1;
    ["input", "change", "blur"].forEach((ev) => inp.addEventListener(ev, () => DT941(root)));
    inp.addEventListener("click", () => { try { inp.showPicker && inp.showPicker(); } catch (e) {} });
    DT941(root);
  } catch (e) {}
}
function RK938(st, z) {
  try {
    if (!st || !st.pv || !z) return; st.rm938 || (st.rm938 = new Map());
    let k0 = (a) => a.rx823_id ? "rx:" + a.rx823_id : String(a.invoice_id || ""), hit = null, s = 0, ad = 0, g0 = null;
    (st.pv.groups || []).forEach((g) => { (g.items || []).forEach((a) => { k0(a) === z && (hit = hit || a, s = 1, g0 = g); }); g.adv && (g.adv.items || []).forEach((a) => { k0(a) === z && (hit = hit || a, ad = 1, g0 = g0 || g); }); });
    if (!hit) return;
    let ty = (s ? '<span class="rdf938-s">SERVICE</span>' : "") + (s && ad ? " " : "") + (ad ? '<span class="rdf938-a">ADVANCE</span>' : "");
    let all = g0 && (g0.all || []).find((a) => k0(a) === z), amt = all ? C795(all.received) + C795(all.adv_amount) : C795(hit.received) + C795(hit.amount);
    st.rm938.set(z, { k: z, invoice_no: hit.invoice_no, invoice_date: hit.invoice_date, job_no: hit.job_no, customer_name: g0 && g0.customer_name, amt: amt / 100, ty });
  } catch (e) {}
}
function ST938() {
  if (document.getElementById("st938")) return;
  let s = document.createElement("style"); s.id = "st938";
  s.textContent = ".rdf938-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 10px}.rdf938-bar[hidden]{display:none}"
    + ".btn.rdf938-add,.btn.rdf938-ok{background:#15803D!important;border:1px solid #15803D!important;color:#fff!important;font-weight:700}.btn.rdf938-add:disabled,.btn.rdf938-ok:disabled{opacity:.5}"
    + ".rdf938-h{font-size:12.5px;color:#64748b}.rdf938-hd{display:flex;flex-direction:column;gap:4px;margin:0 0 10px;padding:10px 12px;border:1px solid #86EFAC;border-left:4px solid #15803D;border-radius:8px;background:#F0FDF4;font-size:13px;color:#14532D}.rdf938-hd>b{font-size:15px}"
    + ".rdf938-fb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}.rdf938-fb .inp{flex:1 1 260px;max-width:360px}.rdf938-n{margin-left:auto;font-size:13px;color:#475569}"
    + ".rdf938-w{max-height:calc(100vh - 330px);overflow:auto}.rdf938-t td,.rdf938-t th{white-space:nowrap}.rdf938-t tr.rdf938-rm td{background:#FFF7ED}.rdf938-rt{margin-left:6px;padding:0 6px;border-radius:999px;background:#FED7AA;color:#9A3412;font-size:11px;font-weight:700}"
    + ".rdf938-s,.rdf938-a{display:inline-block;padding:0 7px;border-radius:999px;font-size:11px;font-weight:700;line-height:18px}.rdf938-s{background:#DBEAFE;color:#1D4ED8}.rdf938-a{background:#FEF3C7;color:#B45309}"
    + ".rdf938-ft{display:flex;justify-content:flex-end;gap:8px;margin-top:10px;flex-wrap:wrap}"
    + "@media (max-width:640px){.rdf938-n{margin-left:0;flex:1 1 100%}.rdf938-ft .btn{flex:1 1 45%}}";
  document.head.appendChild(s);
}
function RM931(st, x) { return st.dr && !st.done ? `<td class="center"><button type="button" class="btn btn-sm rdf931-rm" data-rm931="${i(x.rx823_id ? "rx:" + x.rx823_id : String(x.invoice_id || ""))}" title="นำ INVOICE นี้ออกจากฉบับร่าง (กลับไปรอรับชำระเมื่อบันทึก)">✕</button></td>` : st.dr ? "<td></td>" : ""; }
/* ═══ V.836 (RUN-836) · FLOW B (UPLOAD EXCEL) : CUSTOMER ต้องยืนยันก่อนออกใบเสร็จ — กล่องข้อมูลลูกค้าในหน้าต่างออกใบเสร็จ (ACCOUNTING = เดิม ไม่แสดงกล่องนี้) ═══ */
function NC836(p) { return !!(p && (p.groups || []).some((g) => g.src === "EXCEL" && g.customer_status !== "OK")); }
function CB836(g) {
  let ok = g.customer_status === "OK", e = (v) => i(v == null || v === "" ? "-" : String(v));
  return `<div style="display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-size:12.5px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:8px;margin:8px 0">`
    + `<span style="color:#64748b">CUSTOMER</span><b>${ok ? e(g.customer_name) : "-"} ${ok ? '<span style="background:#dcfce7;color:#15803d;border-radius:999px;padding:1px 8px;font-size:11px">ยืนยันแล้ว</span>' : '<span style="background:#fef3c7;color:#b45309;border-radius:999px;padding:1px 8px;font-size:11px">ยังไม่ยืนยัน CUSTOMER — ออกใบเสร็จไม่ได้</span>'}</b>`
    + `<span style="color:#64748b">ADDRESS</span><b>${e(g.customer_address)}</b><span style="color:#64748b">TAX ID / BRANCH</span><b>${e(g.customer_tax_id)} / ${e(g.customer_branch)}</b>`
    + `<span style="color:#64748b">ชื่อใน Excel</span><b>${e((g.customer_keys || [g.customer_key]).join(", "))}</b><span style="color:#64748b">COMPANY INVOICE</span><b>${e((g.company_invoices || []).filter(Boolean).join(", "))}</b>`
    + (!ok && (g.customer_problems || []).length ? `<span style="color:#64748b">ต้องแก้</span><b style="color:#b91c1c">${e(g.customer_problems.join(" · "))}</b>` : "")
    + `</div><button type="button" class="btn btn-sm" style="background:#fff;border:1px solid #0f766e;color:#0f766e;font-weight:700" data-c836='${i(JSON.stringify(g.customer_keys || [g.customer_key]))}'>ตรวจสอบ / แก้ไข CUSTOMER</button>`;
}
function ASK814(html) {   /* ยืนยันบนหน้าจอ PREVIEW เต็มจอ (อยู่เหนือ PV813) */
  return new Promise((res) => {
    ST814(); let w = document.createElement("div"); w.className = "ask814";
    w.innerHTML = `<div class="ask814-b"><div class="ask814-t">${html}</div><div class="ask814-f"><button type="button" class="btn btn-o" data-a814="0">ยกเลิก</button><button type="button" class="btn btn-p" data-a814="1">ยืนยัน SAVE (ออกเลขจริง)</button></div></div>`;
    document.body.appendChild(w);
    let done = (v) => { document.removeEventListener("keydown", key, !0); w.remove(); res(v); };
    let key = (ev) => { ev.key === "Escape" && (ev.preventDefault(), ev.stopPropagation(), done(!1)); };
    document.addEventListener("keydown", key, !0);
    w.querySelectorAll("[data-a814]").forEach((b) => { b.onclick = () => done(b.dataset.a814 === "1"); });
  });
}

async function RL795(ids) {   /* ใบเสร็จที่บันทึก (สำเนาข้อมูล ณ เวลาออก) — ไม่ออกเลขใหม่ · ไม่ตัดรับชำระซ้ำ */
  let docs = [];
  for (let key of [].concat(ids || []).filter(Boolean)) for (let id of String(key).split(",").filter(Boolean)) {   /* V.814 : คีย์ = RCP[,adv:ID] (ชุดเดียวกัน) · adv:ID = RECEIPT ADVANCE */
    if (/^xadv:/.test(id)) { await AD814(); let L8 = await import("./adv-legacy-L836.js"), a = (await L8.LD([id.slice(5)]))[0]; a && docs.push(Object.assign(a, { kind: "ADV", id: id.slice(5), pk: String(key) })); continue; }   /* V.838 : ADV ระบบเก่า = Loader / Template เดียวกับ FINANCE → ADVANCE */
    if (/^adv:/.test(id)) { let M = await AD814(), a = (await M.RL814([id.slice(4)]))[0]; a && docs.push(Object.assign(a, { kind: "ADV", id: id.slice(4), pk: String(key) })); continue; }
    let r = /^xl:/.test(id) ? await V("njacc_rcp835_get", { p_id: id.slice(3) }) : await V("njacc_rcp795_get", { p_id: id }), s = r && r.snapshot || {};   /* V.830 : xl: = ใบเสร็จ Excel */
    docs.push({ pk: String(key), id: r.id, receipt_no: r.receipt_no, receipt_date: r.receipt_date, payment_method: s.payment_method || r.payment_method, issuer: s.issuer || {}, customer: s.customer || {}, items: s.items || [],
      invoice_amount: s.invoice_amount != null ? s.invoice_amount : r.invoice_amount, wht_amount: s.wht_amount != null ? s.wht_amount : r.wht_amount, total: s.total != null ? s.total : r.total, credit: s.credit });
  }
  return docs;
}
async function RG795(ids) { try { let docs = await RL795(ids); docs.length && (await RW795(docs, { sample: !1, title: "RECEIPT " + docs.map((d) => d.receipt_no).join(", ") })); } catch (e) { k("เปิดใบเสร็จไม่สำเร็จ — " + RE795(e), "err"); } }
async function RPR795(id, b) {   /* PRINT จากแถว : เอกสารที่บันทึก (เลขเดิม) */
  if (!id || (b && b.disabled)) return; b && (b.disabled = !0);
  try { let ds = await RL795([id]); if (!ds.length) throw new Error("ไม่พบใบเสร็จ"); await FN795(); for (let d of ds) await IM795(d); (await PX869(ds, FX814(ds), b, !1)) || RX795(ds.map((d) => RF795(d, !1)).join(""), FX814(ds)); }   /* V.870 : RCP = PDF ชุดเดียวกัน · V.814 : RCP + ADV = พิมพ์ครั้งเดียว */
  catch (e) { k("เปิดใบเสร็จไม่สำเร็จ — " + RE795(e), "err"); } finally { b && (b.disabled = !1); }
}
async function SV795(id, b) {   /* SAVE PDF จากแถว : เอกสารที่บันทึก (เลขเดิม) */
  if (!id || (b && b.disabled)) return;
  try { let ds = await RL795([id]); if (!ds.length) throw new Error("ไม่พบใบเสร็จ"); (await PX869(ds, FX814(ds), b, !0)) || (await SVH795(ds.map((d) => RF795(d, !1)).join(""), FX814(ds), b)); }   /* V.870 : RCP = PDF ชุดเดียวกัน · V.814 : RCP + ADV = 1 ไฟล์ */
  catch (e) { k("เปิดใบเสร็จไม่สำเร็จ — " + RE795(e), "err"); }
}
async function FN795() { ST795(); try { await AD814(); } catch (e) {} try { let m = await import("./chunk-TKN6STDT.js"); m.FF766 && (await m.FF766()); } catch (e) {} }
async function IM795(d) { let src = d && d.issuer && d.issuer.logo; src && (await Promise.race([new Promise((r) => { let im = new Image(); im.onload = im.onerror = r; im.src = src; }), new Promise((r) => setTimeout(r, 3000))])); }
/* ── PDF (A4 แนวตั้ง) ── */
function RP795(doc, counts, sample) {
  ST813(); /* V.813 */
  let I = doc.issuer || {}, C = doc.customer || {}, items = doc.items || [];
  let sInv = doc.invoice_amount != null ? Number(doc.invoice_amount) : items.reduce((s, z) => s + C795(z.invoice_amount), 0) / 100;
  let sW = doc.wht_amount != null ? Number(doc.wht_amount) : items.reduce((s, z) => s + C795(z.wht_amount), 0) / 100;
  let sR = doc.total != null ? Number(doc.total) : items.reduce((s, z) => s + C795(z.received), 0) / 100;
  let n7 = items.length > 0 && items.every((z) => z && z.service_amount != null && z.service_amount !== "");   /* V.839 : มี SERVICE ก่อน VAT ราย INVOICE (จาก Server) */
  let cS = 0, cI = 0, cW = 0; items.forEach((z) => { cS += C795(z.service_amount); cI += C795(z.invoice_amount); cW += C795(z.wht_amount); });
  if (n7) { sInv = cI / 100; sW = cW / 100; sR = (cI - cW) / 100; }
  let nm = String(I.nameEn || "").replace(HO795, "").trim();
  let pages = [], a = 0, N = counts.length;
  counts.forEach((kk, p) => {
    let last = p === N - 1, rows = items.slice(a, a + kk); a += kk;
    pages.push(`<div class="rcp-pg" data-pg="${p + 1}">
  <div class="rcp-in">
    <header class="rcp-hd">
      <div class="rcp-co"><img class="rcp-logo" src="${i(I.logo || "")}" alt="">
        <div class="rcp-cot"><div class="rcp-conm">${i(CO795(I))}</div><div class="rcp-cosub">${i(String(I.address || "").replace(HO795, "").trim())}</div>
        <div class="rcp-cosub">Tax ID: ${i(I.taxId || "-")}&nbsp;&nbsp;Branch : ${i(BR795(I.branch || "0000"))}</div>
        <div class="rcp-cosub">Tel. ${i(I.tel || "-")} | Fax. ${i(I.fax || "-")}</div></div></div>
      <div class="rcp-tt"><div class="rcp-t1">ใบเสร็จรับเงิน / ใบกำกับภาษี</div><div class="rcp-t2">RECEIPT / TAX INVOICE</div><div class="rcp-t3">ต้นฉบับ / ORIGINAL</div></div>
    </header>
    <div class="rcp-boxes">
      <section class="rcp-box"><span class="rcp-tag">CUSTOMER</span>
        <div class="rcp-kv"><b>Customer Name</b><b>:</b><span>${i(NM795(C.name) || "-")}</span></div>
        <div class="rcp-kv"><b>Tax ID</b><b>:</b><span class="rcp-tx"><span>${i(C.tax_id || "-")}</span><span class="rcp-brn"><b>Branch :</b> ${i(BR795(C.branch_code))}</span></span></div>
        <div class="rcp-kv"><b>Address</b><b>:</b><span class="rcp-addr">${i(C.address || "-")}</span></div></section>
      <section class="rcp-box rcp-box-r" style="display:flex;flex-direction:column;justify-content:center"><span class="rcp-tag">RECEIPT DETAILS</span>
        <div class="rcp-kv"><b>Receipt No.</b><b>:</b><span class="rcp-no">${i(doc.receipt_no)}</span></div>
        <div class="rcp-kv"><b>Receipt Date</b><b>:</b><span>${D795(doc.receipt_date)}</span></div></section>
    </div>
    <table class="rcp-tb"><colgroup><col style="width:8%"><col style="width:24%"><col style="width:18%"><col style="width:26%"><col style="width:24%"></colgroup>
      <thead><tr><th>No.</th><th>Invoice</th><th>Invoice Date</th><th>Description</th><th class="r">Amount Charge</th></tr></thead>
      <tbody>${rows.map((z, j8) => `<tr><td class="c">${a - rows.length + j8 + 1}</td><td class="c">${i(z.invoice_no)}</td><td class="c">${D795(z.invoice_date)}</td><td class="c" style="vertical-align:middle">${i(z.description || "SERVICE CHARGE")}</td><td class="r">${M795(n7 ? z.service_amount : z.received)}</td></tr>`).join("")}
      ${last ? `<tr class="rcp-tot"><td colspan="4" class="c">TOTAL</td><td class="r">${M795(n7 ? cS / 100 : sR)}</td></tr>` : ""}</tbody></table>
    ${last ? `<div class="rcp-sum">
      <div class="rcp-box rcp-pay"><div><b>Payment Method :</b> ${i(PML795(doc.payment_method))}</div><div><b>Amount in Words :</b> ${i(W795(sR))}</div></div>
      <div class="rcp-box rcp-amt">${n7 ? `<div class="rcp-a1" style="padding-top:1.5mm;padding-bottom:1.5mm"><b>Service Amount</b><b>${M795(cS / 100)}</b></div><div class="rcp-a1 rcp-aw" style="padding-top:1.5mm;padding-bottom:1.5mm"><b>VAT 7%</b><b>${M795((cI - cS) / 100)}</b></div><div class="rcp-a1 rcp-aw" style="padding-top:1.5mm;padding-bottom:1.5mm"><b>Total Amount</b><b>${M795(cI / 100)}</b></div><div class="rcp-a1 rcp-aw" style="padding-top:1.5mm;padding-bottom:1.5mm"><b>Withholding Tax (3%)</b><b>-${M795(cW / 100)}</b></div>`   /* V.839 */ : `<div class="rcp-a1"><b>Invoice Amount</b><b>${M795(sInv)}</b></div><div class="rcp-a1 rcp-aw"><b>Withholding Tax</b><b>${M795(sW)}</b></div>`}<div class="rcp-a2"><b>Payment Received</b><b>${M795(sR)}</b></div></div>
    </div>
    <div class="rcp-sign">
      <div class="rcp-box"><b class="rcp-st">PAYER SIGNATURE</b><div class="rcp-sp"></div><div class="rcp-sl"></div><div class="rcp-sc">Signature / Printed Name</div><div>Date: ________ / ________ / ____________</div></div>
      <div class="rcp-box"><b class="rcp-st">AUTHORIZED RECEIVER</b><div class="rcp-for">${i(nm)}</div><div class="rcp-sp2"></div><div class="rcp-sl"></div><div class="rcp-sc">Signature / Printed Name</div><div>Date: ${D795(doc.receipt_date)}</div></div>
    </div>${sample ? '<div class="rcp-stamp">SAMPLE / ตัวอย่าง</div>' : ""}` : ""}
  </div>
  <footer class="rcp-ft"><div class="rcp-ftx"><div><b>${i(nm)}</b><div>This receipt confirms the payment recorded above.</div></div><b>PAGE ${p + 1} / ${N}</b></div><div class="rcp-bar"><i></i><i></i></div></footer>
</div>`);
  });
  return pages.join("");
}
/* ═══ V.860 · PDF ใบเสร็จ (RECEIPT / RECEIPT ADVANCE · ระบบใหม่ + ระบบเก่า · รวมใบที่ออกแล้วทั้งหมด) : แบ่งหน้าตามพื้นที่จริงของเอกสารแต่ละใบ
   สาเหตุเดิม (V.856) ได้ 25 + 15 + 1 : เริ่มที่หน้าละ 25 แล้ว "ย้ายแถวท้ายหน้าไปหน้าถัดไปทีละแถว" — เมื่อหน้าสุดท้ายพื้นที่ไม่พอ
   (หัวเอกสารสูงขึ้นตามที่อยู่ลูกค้า + ส่วนท้าย TOTAL / สรุป / ลงนาม) จึงเกิดหน้าใหม่ที่มีแถวเดียว แทนการกระจายรายการใหม่ทั้งเอกสาร
   V.860 : วัดพื้นที่จริงจากเอกสารที่ Render แล้ว (ขอบบนแถวแรก · ความสูงแถว · ขอบล่างเหนือ Footer · ส่วนท้าย) → เพดานจำนวนแถวของหน้าทั่วไป / หน้าสุดท้าย
           → ใช้จำนวนหน้าน้อยที่สุดที่ใส่ได้ แล้วกระจายรายการให้ใกล้เคียงกันทุกหน้า (ไม่เกิน 25 · ไม่มีหน้าที่เหลือรายการเดียวโดยไม่จำเป็น)
           → ตรวจซ้ำหลัง Render จริง ถ้ายังล้น = ลดเพดานแล้วแบ่งใหม่ · ท้ายสุดกันไว้ด้วยการย้ายแถวทีละแถว (ไม่มีหน้าใดทับ Footer) ═══ */
var PP856 = 25;   /* MAX_INVOICE_PER_PAGE */
function PG856(n) { let c = []; n = Math.max(0, n | 0); if (!n) return [1]; for (let i = 0; i < n; i += PP856) c.push(Math.min(PP856, n - i)); return c; }
function MV856(c, i) { c[i] -= 1; i + 1 < c.length ? (c[i + 1] += 1) : c.push(1); for (let j = i + 1; j < c.length; j++) if (c[j] > PP856) { let e = c[j] - PP856; c[j] = PP856; j + 1 < c.length ? (c[j + 1] += e) : c.push(e); } return c; }
function EV860(n, P, cN, cL) {   /* กระจาย n รายการลง P หน้าให้ใกล้เคียงกัน (หน้าสุดท้าย ≤ cL · หน้าอื่น ≤ cN · ทุกหน้า ≥ 1) */
  if (P < 1 || n < P || (P - 1) * cN + cL < n) return null;
  let c = [], b = Math.floor(n / P), r = n % P, i, j, q;
  for (i = 0; i < P; i++) c.push(b + (i < r ? 1 : 0));
  for (let g = 0, lim = 4 * P + 20; g < lim; g++) {
    for (i = -1, q = 0; q < P; q++) if (c[q] > (q === P - 1 ? cL : cN)) { i = q; break; }
    if (i < 0) break;
    for (j = -1, q = 0; q < P; q++) { let m = q === P - 1 ? cL : cN; if (q !== i && c[q] < m && (j < 0 || c[q] < c[j])) j = q; }
    if (j < 0) return null;
    c[i] -= 1; c[j] += 1;
  }
  for (q = 0; q < P; q++) if (c[q] < 1 || c[q] > (q === P - 1 ? cL : cN)) return null;
  return c;
}
function CT860(n, cN, cL) {   /* จำนวนหน้าน้อยที่สุดที่ใส่ได้ แล้วกระจายให้ใกล้เคียงกัน */
  n = Math.max(0, n | 0); if (!n) return [1];
  cN = Math.max(1, Math.min(PP856, cN | 0)); cL = Math.max(1, Math.min(cN, cL | 0));
  for (let P = 1; P <= n; P++) { let c = EV860(n, P, cN, cL); if (c) return c; }
  return PG856(n);
}
function MX860(box, px) {   /* วัดพื้นที่จริง → เพดานจำนวนแถว : หน้าทั่วไป (cN) / หน้าสุดท้าย (cL · เผื่อ TOTAL + สรุป + ลงนาม) */
  let ps = [...box.querySelectorAll("." + px + "-pg")]; if (!ps.length) return null;
  let ft = ps[0].querySelector("." + px + "-ft"); if (!ft) return null;
  let lim = ft.getBoundingClientRect().top - 4;
  let rs = (p) => [...p.querySelectorAll("table." + px + "-tb tbody tr")].filter((r) => !r.classList.contains(px + "-tot"));
  let f = rs(ps[0]); if (!f.length) return null;
  let y0 = f[0].getBoundingClientRect().top, hm = 0;
  ps.forEach((p) => rs(p).forEach((r) => { let h = r.getBoundingClientRect().height; h > hm && (hm = h); }));
  if (!(hm > 0.5) || !(lim - y0 > hm)) return null;
  let lp = ps[ps.length - 1], lr = rs(lp), tail = 0;
  if (lr.length) { let b = 0; lp.querySelectorAll("." + px + "-in > *:not(." + px + "-stamp)").forEach((z) => { let q = z.getBoundingClientRect().bottom; q > b && (b = q); });
    tail = Math.max(0, b - lr[lr.length - 1].getBoundingClientRect().bottom); }
  return { cN: Math.max(1, Math.min(PP856, Math.floor((lim - y0) / hm))), cL: Math.max(1, Math.min(PP856, Math.floor((lim - y0 - tail) / hm))) };
}
function ST860(px) {   /* บีบส่วนท้าย (ระยะห่าง / พื้นที่ลงนาม) เล็กน้อย — ใช้เฉพาะใบที่บีบแล้ว "ลดจำนวนหน้า" ได้ · ใบอื่นคงรูปแบบเดิมทุกจุด */
  let id = "st860-" + px; if (document.getElementById(id)) return;
  let s = document.createElement("style"); s.id = id;
  s.textContent = "." + px + "-tight ." + px + "-sum,." + px + "-tight ." + px + "-sign{margin-top:2.4mm!important}"
    + "." + px + "-tight ." + px + "-sign ." + px + "-box{min-height:30mm!important}"
    + "." + px + "-tight ." + px + "-sp{height:10mm!important}." + px + "-tight ." + px + "-sp2{height:7mm!important}";
  document.head.appendChild(s);
}
var CSS876 = ".{P}-pg.{P}-f876 .{P}-hd{padding-bottom:2.2mm!important}\n.{P}-pg.{P}-f876 .{P}-logo{width:17mm!important;flex:0 0 17mm!important}\n.{P}-pg.{P}-f876 .{P}-conm{font-size:10pt!important}\n.{P}-pg.{P}-f876 .{P}-cosub{font-size:7.8pt!important;line-height:1.3!important;margin-top:.35mm!important}\n.{P}-pg.{P}-f876 .{P}-t1,.{P}-pg.{P}-f876 .{P}-t2{font-size:12pt!important}\n.{P}-pg.{P}-f876 .{P}-t3{font-size:9pt!important;margin-top:1.6mm!important;padding:.8mm 2.6mm!important}\n.{P}-pg.{P}-f876 .{P}-boxes{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-f876 .{P}-box{padding:3mm 3mm 2mm!important}\n.{P}-pg.{P}-f876 .{P}-tag{font-size:7.6pt!important;top:-2.2mm!important}\n.{P}-pg.{P}-f876 .{P}-kv{margin-top:.7mm!important;font-size:8pt!important;line-height:1.25!important}\n.{P}-pg.{P}-f876 .{P}-boxes>.{P}-box:first-child .{P}-kv{font-size:7.8pt!important}\n.{P}-pg.{P}-f876 .{P}-addr{font-size:7.2pt!important;line-height:1.2!important}\n.{P}-pg.{P}-f876 .{P}-tb{margin-top:3mm!important}\n.{P}-pg.{P}-f876 .{P}-tb th{padding:1.2mm 1.5mm!important;font-size:7.7pt!important;line-height:1.18!important}\n.{P}-pg.{P}-f876 .{P}-tb td{padding:1.0mm 1.5mm!important;font-size:7.5pt!important;line-height:1.18!important}\n.{P}-pg.{P}-f876 .{P}-tot td{font-size:8.1pt!important;padding:1.2mm 1.5mm!important}\n.{P}-pg.{P}-f876 .{P}-sum{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-f876 .{P}-pay{padding:2.0mm 3mm!important;font-size:7.8pt!important;line-height:1.4!important}\n.{P}-pg.{P}-f876 .{P}-a1{padding:1.1mm 3mm!important;font-size:8pt!important}\n.{P}-pg.{P}-f876 .{P}-a2{padding:1.5mm 3mm!important;font-size:9pt!important}\n.{P}-pg.{P}-f876 .{P}-sign{margin-top:2mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-f876 .{P}-sign .{P}-box{padding:2.2mm 3mm!important;min-height:19mm!important;font-size:7.4pt!important}\n.{P}-pg.{P}-f876 .{P}-sp{height:4mm!important}\n.{P}-pg.{P}-f876 .{P}-sp2{height:3.5mm!important}\n.{P}-pg.{P}-f876 .{P}-sc{margin:.6mm 0 1.2mm!important}\n.{P}-pg.{P}-f876 .{P}-st{font-size:8pt!important}\n.{P}-pg.{P}-f876 .{P}-for{font-size:7.4pt!important}\n.{P}-pg.{P}-x876 .{P}-hd{padding-bottom:2.2mm!important}\n.{P}-pg.{P}-x876 .{P}-logo{width:17mm!important;flex:0 0 17mm!important}\n.{P}-pg.{P}-x876 .{P}-conm{font-size:10pt!important}\n.{P}-pg.{P}-x876 .{P}-cosub{font-size:7.8pt!important;line-height:1.3!important;margin-top:.35mm!important}\n.{P}-pg.{P}-x876 .{P}-t1,.{P}-pg.{P}-x876 .{P}-t2{font-size:12pt!important}\n.{P}-pg.{P}-x876 .{P}-t3{font-size:9pt!important;margin-top:1.6mm!important;padding:.8mm 2.6mm!important}\n.{P}-pg.{P}-x876 .{P}-boxes{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-x876 .{P}-box{padding:3mm 3mm 2mm!important}\n.{P}-pg.{P}-x876 .{P}-tag{font-size:7.6pt!important;top:-2.2mm!important}\n.{P}-pg.{P}-x876 .{P}-kv{margin-top:.7mm!important;font-size:7.4pt!important;line-height:1.2!important}\n.{P}-pg.{P}-x876 .{P}-boxes>.{P}-box:first-child .{P}-kv{font-size:7.8pt!important}\n.{P}-pg.{P}-x876 .{P}-addr{font-size:6.9pt!important;line-height:1.15!important}\n.{P}-pg.{P}-x876 .{P}-tb{margin-top:3mm!important}\n.{P}-pg.{P}-x876 .{P}-tb th{padding:1.0mm 1.4mm!important;font-size:7.2pt!important;line-height:1.18!important}\n.{P}-pg.{P}-x876 .{P}-tb td{padding:.8mm 1.4mm!important;font-size:7.0pt!important;line-height:1.18!important}\n.{P}-pg.{P}-x876 .{P}-tot td{font-size:7.6pt!important;padding:1.0mm 1.4mm!important}\n.{P}-pg.{P}-x876 .{P}-sum{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-x876 .{P}-pay{padding:2.0mm 3mm!important;font-size:7.8pt!important;line-height:1.4!important}\n.{P}-pg.{P}-x876 .{P}-a1{padding:1.1mm 3mm!important;font-size:8pt!important}\n.{P}-pg.{P}-x876 .{P}-a2{padding:1.5mm 3mm!important;font-size:9pt!important}\n.{P}-pg.{P}-x876 .{P}-sign{margin-top:2mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-x876 .{P}-sign .{P}-box{padding:2.2mm 3mm!important;min-height:16mm!important;font-size:7.4pt!important}\n.{P}-pg.{P}-x876 .{P}-sp{height:3.2mm!important}\n.{P}-pg.{P}-x876 .{P}-sp2{height:2.8mm!important}\n.{P}-pg.{P}-x876 .{P}-sc{margin:.6mm 0 1.2mm!important}\n.{P}-pg.{P}-x876 .{P}-st{font-size:8pt!important}\n.{P}-pg.{P}-x876 .{P}-for{font-size:7.4pt!important}\n.{P}-pg.{P}-xx876 .{P}-hd{padding-bottom:2.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-logo{width:17mm!important;flex:0 0 17mm!important}\n.{P}-pg.{P}-xx876 .{P}-conm{font-size:10pt!important}\n.{P}-pg.{P}-xx876 .{P}-cosub{font-size:7.8pt!important;line-height:1.3!important;margin-top:.35mm!important}\n.{P}-pg.{P}-xx876 .{P}-t1,.{P}-pg.{P}-xx876 .{P}-t2{font-size:12pt!important}\n.{P}-pg.{P}-xx876 .{P}-t3{font-size:9pt!important;margin-top:1.6mm!important;padding:.8mm 2.6mm!important}\n.{P}-pg.{P}-xx876 .{P}-boxes{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-box{padding:3mm 3mm 2mm!important}\n.{P}-pg.{P}-xx876 .{P}-tag{font-size:7.6pt!important;top:-2.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-kv{margin-top:.7mm!important;font-size:6.5pt!important;line-height:1.12!important}\n.{P}-pg.{P}-xx876 .{P}-boxes>.{P}-box:first-child .{P}-kv{font-size:7.8pt!important}\n.{P}-pg.{P}-xx876 .{P}-addr{font-size:6.5pt!important;line-height:1.12!important}\n.{P}-pg.{P}-xx876 .{P}-tb{margin-top:3mm!important}\n.{P}-pg.{P}-xx876 .{P}-tb th{padding:.8mm 1.2mm!important;font-size:6.7pt!important;line-height:1.18!important}\n.{P}-pg.{P}-xx876 .{P}-tb td{padding:.6mm 1.2mm!important;font-size:6.5pt!important;line-height:1.18!important}\n.{P}-pg.{P}-xx876 .{P}-tot td{font-size:7.1pt!important;padding:.8mm 1.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-sum{margin-top:3mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-pay{padding:2.0mm 3mm!important;font-size:7.8pt!important;line-height:1.4!important}\n.{P}-pg.{P}-xx876 .{P}-a1{padding:1.1mm 3mm!important;font-size:8pt!important}\n.{P}-pg.{P}-xx876 .{P}-a2{padding:1.5mm 3mm!important;font-size:9pt!important}\n.{P}-pg.{P}-xx876 .{P}-sign{margin-top:2mm!important;gap:3.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-sign .{P}-box{padding:2.2mm 3mm!important;min-height:14mm!important;font-size:7.4pt!important}\n.{P}-pg.{P}-xx876 .{P}-sp{height:2.6mm!important}\n.{P}-pg.{P}-xx876 .{P}-sp2{height:2.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-sc{margin:.6mm 0 1.2mm!important}\n.{P}-pg.{P}-xx876 .{P}-st{font-size:8pt!important}\n.{P}-pg.{P}-xx876 .{P}-for{font-size:7.4pt!important}";   /* V.876 : ย่อขนาด/ระยะ 3 ระดับ ให้ 25 รายการอยู่ครบในหน้าเดียว (ไม่ลดจำนวนแถว) */
function ST876(px) {
  let id = "st876-" + px; if (document.getElementById(id)) return;
  let s = document.createElement("style"); s.id = id;
  s.textContent = CSS876.split("{P}").join(px);
  document.head.appendChild(s);
}
function PG860(n, cls, px, render) {   /* V.876 : 25 รายการ/หน้าเสมอ (1-25 / 26-50 / ...) เลือกระดับย่อที่น้อยที่สุดที่ไม่ล้น */
  let c = PG856(n);
  let R = (lv) => { let h = render(c); if (!lv) return h;
    let a = px + "-tight " + px + "-f876" + (lv > 1 ? " " + px + "-x876" : "") + (lv > 2 ? " " + px + "-xx876" : "");
    return h.split('class="' + px + '-pg"').join('class="' + px + '-pg ' + a + '"'); };
  ST860(px); ST876(px);
  if (!document.body || n < 1) return R(0);
  let box = document.createElement("div"); box.className = cls; box.style.cssText = "position:fixed;left:-100000px;top:0;visibility:hidden"; document.body.appendChild(box);
  let over = (p) => { let ft = p.querySelector("." + px + "-ft"); if (!ft) return !1; let t = ft.getBoundingClientRect().top, b = 0;
    p.querySelectorAll("." + px + "-in > *:not(." + px + "-stamp)").forEach((z) => { let q = z.getBoundingClientRect().bottom; q > b && (b = q); }); return b > t - 2; };
  try {
    for (let lv = 0; lv <= 3; lv++) { box.innerHTML = R(lv); if (![...box.querySelectorAll("." + px + "-pg")].some(over)) return R(lv); }
    return R(3);   /* lv0 = รูปแบบเดิมทุกจุด (ใบที่พอดีอยู่แล้ว) · lv1-3 = ย่อเท่าที่จำเป็นเพื่อให้ครบ 25 แถว */
  } finally { box.remove(); }
}
function RF795(doc, sample) {   /* V.860 : แบ่งหน้าตามพื้นที่จริง · หน้าละไม่เกิน 25 INVOICE · แถวไม่ข้ามหน้า / ไม่ทับ Footer · TOTAL / สรุป / ลงนาม ต่อจากรายการสุดท้าย */
  if (doc && doc.kind === "ADV" && A814) { ST814(); A814.ST814 && A814.ST814(); return A814.RF814(doc, sample); }   /* V.814 : RECEIPT ADVANCE = Template เดิม (RF788) */
  ST795(); return PG860((doc.items || []).length, "rcp795-doc", "rcp", (c) => RP795(doc, c, sample));
}
async function RW795(docs, o, host) {   /* Preview = DOM เดียวกับ PDF / Print · V.813 : แสดงเต็มหน้าจอ (PV813 · ไม่ใช้กรอบ Modal) · ปิด = o.back (กลับหน้าเดิม)
   V.814 : RCP + ADV ของลูกค้าเดียวกัน = ชุดเดียว (หน้า SERVICE ก่อน แล้ว ADVANCE) · PRINT = พิมพ์ทุกหน้าในครั้งเดียว · SAVE PDF = 1 ไฟล์ต่อชุด
           ตัวอย่าง : SAVE = ออกเลขจริง (o.commit) · PRINT = SAVE จริงก่อนแล้วพิมพ์ (o.printX) */
  await FN795(); for (let d of docs) await IM795(d);
  let all844 = docs, md844 = MD844(docs, o.m844); docs = FD844(docs, md844);   /* V.844 : เลือกดู / พิมพ์ / ดาวน์โหลด เฉพาะ SERVICE / เฉพาะ ADVANCE / ทั้งคู่ */
  let html = docs.map((d) => RF795(d, o.sample)).join(""), nos = docs.map((d) => d.receipt_no), g = [];
  docs.forEach((d, j) => { let pk = d.pk || "d" + j, z = g.find((y) => y.pk === pk); z ? z.d.push(d) : g.push({ pk, d: [d] }); });
  let parts = g.map((z) => z.d.map((d) => RF795(d, o.sample)).join("")), names = g.map((z) => FX814(z.d)), adv = docs.some((d) => d.kind === "ADV");
  host && (host.innerHTML = "");
  let PVO869 = { title: o.sample ? (adv ? "RECEIPT + RECEIPT ADVANCE" : "RECEIPT") + " — ตัวอย่าง " + docs.length + " ฉบับ" : (o.title || "RECEIPT " + nos.join(", ")),
    note: o.sample ? "ยังไม่ออกเลข · ยังไม่ตัดรับชำระ · ยังไม่ล็อก (ต่อลูกค้า : RCP SERVICE + ADV ADVANCE)" + (o.commit ? " · SAVE / PRINT = ออกเลขจริงก่อน" : "") : "",
    html, parts, names, save: o.sample ? null : SVH795, commit: o.sample && o.commit ? () => o.commit(md844) : null,
    print: o.sample && o.printX ? () => o.printX(md844) : () => RX795(html, o.sample ? "RECEIPT_SAMPLE" : FX814(docs)), onClose: o.back };
  adv ? PV813(PVO869) : PV869(PVO869, docs, g.map((z) => z.d), o);   /* V.869 : RCP = PDF เวกเตอร์ฝังฟอนต์ (ADVANCE ใช้เส้นทางเดิม) */
  SW844(all844, md844, (m) => RW795(all844, Object.assign({}, o, { m844: m }), host));
}
function RX795(html, fname) {   /* พิมพ์ / บันทึก PDF (A4 แนวตั้ง · ชื่อไฟล์ = ชื่อเอกสาร) */
  ST795(); let old = document.getElementById("rcp795-print-root"); old && old.remove();
  let root = document.createElement("div"); root.id = "rcp795-print-root"; root.className = "rcp795-doc radv788-doc"; ST814(); root.innerHTML = html; document.body.appendChild(root);
  let ps = document.createElement("style"); ps.id = "rcp795-page"; ps.textContent = "@page{size:A4 portrait;margin:0}"; document.head.appendChild(ps);
  let t0 = document.title; document.title = fname; document.body.classList.add("rcp795-printing");
  let done = () => { document.body.classList.remove("rcp795-printing"); document.title = t0; ps.remove(); root.remove(); };
  window.addEventListener("afterprint", done, { once: !0 });
  try { window.print(); } catch (e) { done(); }
}
var LJ795 = {};
function LS795(url, ok) { if (ok()) return Promise.resolve(); return LJ795[url] || (LJ795[url] = new Promise((res, rej) => { let s = document.createElement("script"); s.src = url; s.async = !0; s.onload = () => (ok() ? res() : rej(new Error("load " + url))); s.onerror = () => { delete LJ795[url]; rej(new Error("load " + url)); }; document.head.appendChild(s); })); }
async function SVH795(html, fname, b) {   /* ดาวน์โหลด PDF (RECEIPT_<เลข RCP>.pdf) จากหน้าเอกสารเดียวกับ PREVIEW / PRINT · โหลดไลบรารีไม่ได้ = เปิดหน้าพิมพ์ให้บันทึกเป็น PDF */
  if (b && b.disabled) return; b && (b.disabled = !0);
  let box = document.createElement("div");
  try {
    await FN795();
    await Promise.all([LS795("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js", () => typeof window.html2canvas === "function"),
                       LS795("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js", () => !!(window.jspdf && window.jspdf.jsPDF))]);
    box.className = "rcp795-doc radv788-doc rcp795-off"; box.innerHTML = html; document.body.appendChild(box);
    await Promise.all([...box.querySelectorAll("img")].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; setTimeout(r, 3000); })));
    try { document.fonts && (await document.fonts.ready); } catch (e) {}
    let pdf = new window.jspdf.jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: !0 }), pgs = [...box.querySelectorAll(".rcp-pg,.radv-pg")];
    if (!pgs.length) throw new Error("ไม่พบหน้าเอกสาร");
    for (let j = 0; j < pgs.length; j++) {
      let cv = await window.html2canvas(pgs[j], { scale: 2, backgroundColor: "#ffffff", useCORS: !0, logging: !1 });
      j && pdf.addPage("a4", "portrait"); pdf.addImage(cv.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297, void 0, "FAST");
    }
    pdf.setProperties({ title: fname }); pdf.save(fname + ".pdf");
  } catch (e) {
    try { console.warn("SVH795", e); } catch (z) {}
    k("ดาวน์โหลด PDF โดยตรงไม่สำเร็จ — เปิดหน้าพิมพ์แทน กรุณาเลือก “บันทึกเป็น PDF”", "err"); RX795(html, fname);
  } finally { box.remove(); b && (b.disabled = !1); }
}
function ST795() {
  try {
    if (document.getElementById("st795-css")) return;
    let s = document.createElement("style"); s.id = "st795-css";
    s.textContent = [
      ".rcp795-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 0}.rcp795-bar[hidden]{display:none!important}",
      ".btn.rcp795-btn{background:#1e3a8a!important;border:1px solid #1e3a8a!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.rcp795-btn:disabled{opacity:.55;cursor:not-allowed}",
      ".rcp795-info{font-size:12.5px;font-weight:700;color:#1e3a8a;white-space:nowrap}.rcp795-x{color:#94a3b8}.rcp795-td,.rcp795-th{width:34px}.rcp795-cb{width:16px;height:16px;cursor:pointer}.rcp795-cb.rcp795-nr{accent-color:#f59e0b}",
      ".bdg795{display:inline-block;padding:2px 10px;border-radius:999px;background:#dcfce7;color:#15803d;border:1px solid #86efac;font-size:12px;font-weight:700;line-height:18px;white-space:nowrap}.rcp795-no{font-size:11.5px;font-weight:700;color:#1e3a8a;margin-top:2px;white-space:nowrap}",
      ".btn.rcp795-b{font-weight:700;white-space:nowrap;margin-left:4px}.btn.rcp795-b:disabled{opacity:.55;cursor:wait}.btn.rcp795-pv{background:#eff4fb!important;border:1px solid #1e3a8a!important;color:#1e3a8a!important}.btn.rcp795-pr{background:#1e3a8a!important;border:1px solid #1e3a8a!important;color:#fff!important}.btn.rcp795-sv{background:#16a34a!important;border:1px solid #16a34a!important;color:#fff!important}",
      ".rcp795-f{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px}.rcp795-f label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:13px;min-width:220px}",
      ".rcp795-hd{margin:6px 0 8px;font-size:13.5px}.rcp795-g{border:1px solid #dbe3ef;border-radius:8px;margin-bottom:10px;overflow:auto}.rcp795-gh{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;background:#eff4fb;font-size:13px}",
      ".rcp795-t{width:100%}.rcp795-t td,.rcp795-t th{padding:5px 8px;font-size:12.5px;white-space:nowrap}.rcp795-err{border:1px solid #fca5a5;background:#fef2f2;color:#991b1b;border-radius:8px;padding:8px 10px;margin-bottom:10px;font-size:13px}.rcp795-err ul{margin:6px 0 6px 18px}",
      ".rcp795-ask{border:2px solid #f59e0b;background:#fffbeb;border-radius:8px;padding:10px 12px;margin-bottom:10px;font-size:13.5px}.rcp795-ask-b{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}.rcp795-dbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}.rcp795-smp{font-weight:700;color:#b91c1c}.rcp795-dno{font-weight:700;color:#1e3a8a;margin-left:6px}.rcp795-okbox{border:1px solid #86efac;background:#f0fdf4;color:#166534;border-radius:8px;padding:8px 10px;margin-bottom:10px}.rcp795-foot{display:flex;justify-content:flex-end;gap:8px;align-items:center;flex-wrap:wrap}",
      ".rcp795-pv{background:#e5e7eb;padding:12px;overflow:auto}.rcp795-pv .rcp-pg{margin:0 auto 12px;box-shadow:0 2px 10px rgba(0,0,0,.15)}.rcp795-off{position:fixed;left:-100000px;top:0;width:210mm}",
      ".rcp795-doc,.rcp795-doc *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
      ".rcp-pg{width:210mm;height:297mm;background:#fff;color:#0f172a;position:relative;overflow:hidden;font-family:\"NJ PDF\",Arial,sans-serif;font-size:10.5pt;line-height:1.35;page-break-after:always;break-after:page}",
      ".rcp-in{position:absolute;left:12mm;right:12mm;top:10mm;bottom:24mm}",
      ".rcp-hd{display:flex;justify-content:space-between;align-items:flex-start;gap:5mm;padding-bottom:3mm;border-bottom:1.2pt solid #12305f}",
      ".rcp-co{display:flex;gap:3.5mm;align-items:flex-start;flex:0 1 auto;min-width:0}.rcp-logo{width:20mm;flex:0 0 20mm;height:auto;object-fit:contain;margin-top:.6mm}.rcp-cot{flex:0 0 auto}",
      ".rcp-conm{font-weight:700;font-size:11pt;line-height:1.25;color:#12305f;white-space:nowrap}.rcp-cosub{font-size:8.6pt;line-height:1.38;margin-top:.5mm;color:#334155;white-space:nowrap}",
      ".rcp-tt{text-align:right;flex:0 0 auto}.rcp-t1{font-weight:700;font-size:20pt;color:#12305f;letter-spacing:.3pt;border-bottom:2.4pt solid #ef4444;padding-bottom:1mm;line-height:1.15}.rcp-t2{font-weight:700;font-size:14pt;color:#12305f;margin-top:1.5mm}",
      ".rcp-boxes{display:grid;grid-template-columns:1.6fr 1fr;gap:4mm;margin-top:5mm}",
      ".rcp-box{position:relative;border:1pt solid #bcd0ee;border-radius:2.5mm;padding:4.5mm 4mm 3mm}.rcp-tag{position:absolute;top:-2.6mm;left:3mm;background:#12305f;color:#fff;font-weight:700;font-size:8.2pt;padding:.4mm 3mm;border-radius:1.6mm}",
      ".rcp-kv{display:grid;grid-template-columns:var(--lw795,27mm) 3mm minmax(0,1fr);align-items:start;margin-top:1.4mm;font-size:9.6pt}.rcp-kv>b{color:#1e3a5f;white-space:nowrap}.rcp-kv>b:nth-child(2){text-align:center}.rcp-box-r .rcp-kv{--lw795:23mm}",
      ".rcp-tx{display:flex;flex-wrap:wrap;column-gap:9mm;row-gap:.8mm}.rcp-brn{white-space:nowrap}.rcp-brn b{color:#1e3a5f}.rcp-addr{white-space:pre-line;overflow-wrap:anywhere}.rcp-no{font-weight:700;color:#12305f}",
      ".rcp-tb{width:100%;border-collapse:collapse;margin-top:5mm;table-layout:fixed}.rcp-tb th{background:#12305f;color:#fff;font-weight:700;font-size:9.8pt;line-height:1.2;padding:2.2mm 2mm;text-align:center;border:.6pt solid #12305f}.rcp-tb th.r{text-align:right}",
      ".rcp-tb td{border:.6pt solid #cbd5e1;padding:2mm;font-size:10pt;white-space:nowrap}.rcp-tb td.c{text-align:center}.rcp-tb td.r{text-align:right;font-variant-numeric:tabular-nums}.rcp-tb tr{break-inside:avoid;page-break-inside:avoid}",
      ".rcp-tot td{background:#e8f1fc;font-weight:700;font-size:11pt}.rcp-tot td.c{text-align:center;letter-spacing:.5pt}",
      ".rcp-sum{display:grid;grid-template-columns:1.2fr 1fr;gap:4mm;margin-top:5mm}.rcp-pay{padding:3.5mm 4mm;font-size:10pt;line-height:1.55}",
      ".rcp-amt{padding:0;overflow:hidden}.rcp-a1,.rcp-a2{display:flex;justify-content:space-between;gap:3mm;padding:2.4mm 4mm;font-size:10.5pt}.rcp-aw{border-top:.6pt solid #dbe3ef}.rcp-a2{background:#12305f;color:#fff;font-size:12.5pt;padding:3mm 4mm}",
      ".rcp-sign{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:5mm}.rcp-sign .rcp-box{padding:3.5mm 4mm;font-size:9.4pt;min-height:40mm}.rcp-st{color:#12305f;font-size:10pt}.rcp-for{font-size:9pt;color:#334155;margin-top:.8mm}",
      ".rcp-sp{height:14mm}.rcp-sp2{height:9.5mm}.rcp-sl{border-bottom:.8pt dotted #64748b}.rcp-sc{text-align:center;margin:1.2mm 0 2.5mm;color:#334155}",
      ".rcp-stamp{position:absolute;right:2mm;margin-top:6mm;transform:rotate(-6deg);border:2.2pt solid #dc2626;color:#dc2626;font-weight:700;font-size:20pt;padding:1.5mm 5mm;border-radius:2mm;letter-spacing:.5pt}",
      ".rcp-ft{position:absolute;left:12mm;right:12mm;bottom:8mm}.rcp-ftx{display:flex;justify-content:space-between;align-items:flex-end;font-size:8.6pt;color:#334155}.rcp-ftx b{color:#0f172a}",
      ".rcp-bar{display:flex;height:1.6mm;margin-top:2mm;border-radius:1mm;overflow:hidden}.rcp-bar i:first-child{flex:4;background:#1e3a8a}.rcp-bar i:last-child{flex:1;background:#ef4444}",
      "#rcp795-print-root{display:none}",
      "@media print{body.rcp795-printing>*:not(#rcp795-print-root){display:none!important}body.rcp795-printing #rcp795-print-root{display:block!important;position:static!important;inset:auto!important}body.rcp795-printing #rcp795-print-root,body.rcp795-printing #rcp795-print-root *{visibility:visible!important}body.rcp795-printing{margin:0!important;padding:0!important;background:#fff!important}body.rcp795-printing .rcp-pg{box-shadow:none;margin:0}}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.797 · FINANCE → RECEIPT : ช่องค้นหา "ลูกค้า" / "บริษัท" = Dropdown (Component กลาง ui-dd762 : หัวข้อเหนือช่อง · พิมพ์ค้นหาในรายการ · วงกลม / จุดแดง / พื้นฟ้าอ่อน / ✓ · … + ชื่อเต็ม · × ล้างเฉพาะช่อง)
   ตัวเลือก = ข้อมูลจริงจาก Database (njacc_receipt_opts797 · RUN-797) แยกตามแถบ รอรับชำระ / ใบเสร็จที่ออกแล้ว · ในสิทธิ์ผู้ใช้ · ไม่มีชื่อว่าง · ชื่อซ้ำ = 1 รายการ (ids ทุกตัว)
   ค่าที่เลือก = id (คั่นด้วย ,) → ส่ง Server เป็น f797_customer_ids / f797_company_ids (ตรงตัว · ไม่ใช่ข้อความบางส่วน) · เลือก = ค้นหาทันที · × = ล้างช่องนั้น · "ล้างค้นหา" = คืนค่าเริ่มต้นทุกช่อง
   ช่อง INVOICE NO. / Customer Job No. / ค้นหาทั่วไป / ลูกค้า / วันที่ = เดิม · ไม่แตะยอดเงิน / ใบเสร็จ / PDF / EXPORT EXCEL (ใช้ตัวกรองชุดเดียวกับตาราง) ═══ */
var O797S = "";   /* V.837 : ตัวเลือกตามแท็บย่อย */
var O797 = null, O797T = 0, NM797 = new Map(), OK797 = { customers: "ลูกค้าทั้งหมด", companies: "บริษัททั้งหมด" };
function SE797(st, at, k) {   /* <select> ต้นทางของ Dropdown (ค่าเดิมคงไว้เมื่อสร้างหน้าใหม่) */
  let o = k === "f678_customer" ? "customers" : "companies", v = String((st && st[k]) || ""), nm = NM797.get(v);
  return `<select class="sel sel797" data-${at}="${k}" data-o797="${o}" title="${k === "f678_customer" ? "ค้นหาลูกค้า" : "ค้นหาบริษัท"}"><option value="">${OK797[o]}</option>${v && nm ? `<option value="${i(v)}" title="${i(nm)}" selected>${i(nm)}</option>` : ""}</select>`;
}
async function OP797(t, force) {   /* โหลด / อัปเดตตัวเลือกจาก Database (แคช 15 วินาที · force = หลังออกใบเสร็จ) */
  let d = O797;
  if (force || !d || Date.now() - O797T > 15e3 || O797S !== SRC837) {
    try { d = await V("njacc_receipt_opts797", { p: { company_group: "NJ", src837: SRC837 } }); O797 = d; O797T = Date.now(); O797S = SRC837; }
    catch (e) { try { console.warn("OP797", e); } catch (x) {} if (!O797) return; d = O797; }
  }
  if (!t || !t.isConnected) return;
  [["#rc-pending", "pf", $, "pending"], ["#rc-issued", "f", b, "issued"]].forEach(([sc, at, st, tab]) => {
    let box = t.querySelector(sc); if (!box) return; let src = (d && d[tab]) || {}, A880 = FP880(box, src, d, tab);   /* V.880 */
    box.querySelectorAll("select.sel797").forEach((sel) => {
      let k = sel.getAttribute("data-" + at), o = sel.dataset.o797, list = (Array.isArray(src[o]) ? src[o] : []).filter((x) => !A880[o] || !x || x.key == null || A880[o].has(String(x.key)))/* V.880 */, cur = String(sel.value || ""), seen = new Set();
      let h = `<option value="">${OK797[o]}</option>` + list.map((x) => {
        let v = (tab === "pending" || SRC837 === "XLS") && x && x.key ? "n:" + String(x.key) : (Array.isArray(x.ids) ? x.ids : []).map(String).filter(Boolean).join(","), n = String(x && x.name || "").trim();   /* V.829 (RUN-833) : รอรับชำระ = ชื่อ (รวมรายการ UPLOAD EXCEL ที่ไม่มี id) */
        if (!v || !n || seen.has(v)) return ""; seen.add(v); NM797.set(v, n); return `<option value="${i(v)}" title="${i(n)}">${i(n)}</option>`;
      }).join("");
      if (sel.__h797 !== h) { sel.__h797 = h; sel.innerHTML = h; }
      if (cur && seen.has(cur)) sel.value = cur; else { sel.value = ""; cur && st && st[k] === cur && (st[k] = ""); }
    });
  });
}
function AP797(t) {   /* เลือก = ค้นหาทันที · ล้างค้นหาทั้งหมด · รายการกระชับ */
  ST797(); RF881(t);   /* V.881 */
  [["#rc-pending .fbar", "#rp-go", "#rp-clr797"], ["#rc-issued .fbar", "#rc-go", "#rc-clr797"]].forEach(([bs, gs, cs]) => {
    let bar = t.querySelector(bs), go = t.querySelector(gs), clr = t.querySelector(cs); if (!bar || !go) return;
    bar.querySelectorAll("select.sel797").forEach((sel) => {
      let w = sel.closest(".u762-dd") || sel.parentNode; w && w.classList.add("dd797");
      if (sel.__ap797) return; sel.__ap797 = 1;
      sel.addEventListener("change", () => { try { O797 && O797S === SRC837 && OP797(t); } catch (e8) {}   /* V.880 : อีกช่อง = เฉพาะคู่ที่มีรายการจริง */ sel.value && !go.disabled && setTimeout(() => go.click(), 0); });   /* × (ค่าว่าง) = ค้นหาใหม่ผ่าน Component เดิมอยู่แล้ว */
    });
    clr && !clr.__ap797 && (clr.__ap797 = 1, clr.onclick = (ev) => {
      ev.preventDefault();
      bar.querySelectorAll("input,select").forEach((el) => { if (!el.hasAttribute("data-pf") && !el.hasAttribute("data-f")) return; el.value = ""; });
      try { O797 && O797S === SRC837 && OP797(t); } catch (e8) {}   /* V.880 : ล้างค้นหา = ตัวเลือกกลับเป็นทั้งหมดของแท็บ */
      go.click();
    });
  });
}
/* ═══ V.801 · FINANCE → RECEIPT (รอรับชำระ / ใบเสร็จที่ออกแล้ว) : ค้นหาแบบ Real-Time — พิมพ์ / ลบ / เลือก Dropdown / วันที่ = ค้นหาทันที ไม่ต้องกดปุ่ม "ค้นหา" หรือ Enter
   ใช้ฟังก์ชันค้นหาเดิมทั้งหมด : คลิกปุ่ม "ค้นหา" เดิม (#rp-go / #rc-go) → อ่านค่าตัวกรองเดิม → หน้า 1 → RPC เดิมจาก Database (njacc_receipt_pending / njacc_rcp795_list) · ยอดรวม / จำนวน = ของ Server ตามเงื่อนไข
   ช่องข้อความ = Debounce 280 ms · Dropdown / วันที่ = ทันที · ค่าตัวกรองไม่เปลี่ยน = ไม่เรียกซ้ำ · ผลเก่าทับผลใหม่ไม่ได้ (ตัวนับคำขอเดิม P / q) · ปุ่ม "ค้นหา" / Enter / "ล้างค้นหา" / × / ป้าย = เดิม ═══ */
function LS801(t) {
  [["#rc-pending .fbar", "#rp-go", "pf"], ["#rc-issued .fbar", "#rc-go", "f"]].forEach(([bs, gs, at]) => {
    let bar = t.querySelector(bs), go = t.querySelector(gs), da = "data-" + at; if (!bar || !go || bar.__ls801) return; bar.__ls801 = 1;
    let tm = 0, sig = () => [...bar.querySelectorAll("[" + da + "]")].map((x) => x.getAttribute(da) + "=" + String(x.value || "").trim()).join("\u0001"), last = sig();
    let run = () => { tm = 0; if (!go.isConnected || go.disabled) return; sig() !== last && go.click(); };
    go.addEventListener("click", () => { clearTimeout(tm); tm = 0; last = sig(); });   /* ค้นหาแล้ว (ปุ่ม / Enter / ล้าง / × / Real-Time) = จำเงื่อนไขล่าสุด */
    let on = (ev) => {
      let el = ev.target; if (!el || !el.hasAttribute || !el.hasAttribute(da) || ev.isComposing) return;
      let tx = el.tagName === "INPUT" && el.type !== "date" && el.type !== "hidden";
      clearTimeout(tm); tm = setTimeout(run, tx ? 280 : 0);
    };
    bar.addEventListener("input", on); bar.addEventListener("change", on); bar.addEventListener("compositionend", on);
  });
}
function ST797() {
  try {
    if (document.getElementById("st797-css")) return;
    let s = document.createElement("style"); s.id = "st797-css";
    s.textContent = ".dd797 .u762-it{min-height:32px;height:32px;padding:0 10px;gap:8px;font-size:13px;line-height:1.25;box-sizing:border-box}.dd797 .u762-it .u762-lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;line-height:1.25}"
      + ".btn.clr797{white-space:nowrap}";
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.809 · FINANCE — RECEIPT : UNPOST = ส่งกลับ ACCOUNTING — SERVICE คงสถานะ POST (njacc_fin809_back · RUN-809) — ไม่ AUTO UNPOST เป็นร่างอีกต่อไป
   ACCOUNTING — SERVICE แถบ POST แล้ว → ผู้ใช้กด UNPOST เอง (njacc_unpost_to_draft เดิม) → ร่าง → แก้ไข / SAVE / POST ใหม่ · ADVANCE = FLOW เดิม ═══ */
function FB809(inv, reason, req) { return V("njacc_fin809_back", { p: { invoice_id: inv, reason: reason, request_id: req } }); }

/* ═══ V.811 · FINANCE — RECEIPT : แถบ "ใบเสร็จที่ออกแล้ว" = 1 แถวต่อเลขใบเสร็จจริง (Receipt ID · njacc_rcp811_list · RUN-811) — อ่านอย่างเดียว
   คอลัมน์ : เลขที่ใบเสร็จ | วันที่ออก | Customer | จำนวน JOB (ไม่ซ้ำ) | จำนวน INVOICE (ไม่ซ้ำ) | ยอดรวม (= ยอดใน PDF) | สถานะ | จัดการ
   คลิกแถว / ปุ่ม "รายการ" → หน้าต่างรายละเอียด (njacc_rcp811_items) : ลำดับ | JOB No. | INVOICE No. (INVOICE NJ) | วันที่ INVOICE | Customer | Amount + ยอดรวม
   PREVIEW / PRINT / SAVE PDF = ฟังก์ชัน / PDF Template เดิม (RL795 + RW795 / RPR795 / SV795 · เลขเดิม · สำเนาที่บันทึก) · ค้นหา Real-Time เดิม (LS801) + ช่องค้นหา เลขใบเสร็จ / JOB / INVOICE / Customer / วันที่
   จำนวน / ยอดสรุป / EXPORT EXCEL = ต่อใบเสร็จ (ไม่รวมยอดซ้ำ) · ไม่แตะการออกใบเสร็จ / เลข / สูตร / POST / UNPOST / แถบรอรับชำระ ═══ */
var RH811 = '<th><input type="checkbox" data-ck857a aria-label="เลือกทั้งหมด" title="เลือกทั้งหมดตามตัวกรอง (ทุกหน้า) — สำหรับ EXCEL REC">Receipt No</th><th>Receipt Date</th><th>Customer</th><th class="center">Qty Invoice</th><th class="r">Service</th><th class="r">Advance</th><th class="r">Vat 7%</th><th class="r">Total Amount</th><th class="r">Tax (3%)</th><th class="r">Payment Received</th><th>สถานะ</th><th class="center col-act">จัดการ</th>';   /* V.843 */
function N811(v) { let x = Number(v); return isFinite(x) ? x.toLocaleString("th-TH") : "0"; }
function K814(o) { let A8 = Array.isArray(o.adv_ids) && o.adv_ids.length ? o.adv_ids : o.adv_id ? [o.adv_id] : [];   /* V.841 : ADV ทุกใบที่ผูกกับ INVOICE ชุดเดียวกัน */
  return o.kind === "XLS" ? "xl:" + (o.receipt_id || "") + A8.map((x) => ",xadv:" + x).join("") : o.kind === "XADV" ? "xadv:" + (o.receipt_id || "") : o.kind === "ADV" ? "adv:" + (o.receipt_id || "") : String(o.receipt_id || "") + A8.map((x) => ",adv:" + x).join(""); }   /* V.830 : XLS = ใบเสร็จ Excel */
async function L835(p) {   /* V.830 (RUN-835) : รายการใบเสร็จที่ออกแล้ว = njacc_rcp835_list (ACCOUNTING เดิม + Excel) · ยังไม่รัน RUN-835 = njacc_rcp818_list เดิม */
  p = Object.assign({}, p, { src837: SRC837 });   /* V.837 : แท็บย่อย */
  try { return await V("njacc_rcp835_list", { p }); } catch (e) { if (/PGRST202|schema cache|Could not find/i.test(String(e && e.message || e))) return V("njacc_rcp818_list", { p }); throw e; }
}   /* V.814 : คีย์เอกสารของแถว = RCP [+ ADV คู่] · ADV อย่างเดียว = adv:<id> */
/* ═══ V.849 (RUN-848) · ใบเสร็จที่ออกแล้ว (Desktop ≥ 641px เท่านั้น · Mobile = RI811 / RH811 เดิม) ═══
   14 คอลัมน์ : # | Receipt (RCP) | Receipt (ADV) | Receipt Date | Customer | Qty Invoice | Qty Ad | Service | Advance | VAT 7% | Total Amount | Tax (3%) | Payment Received | จัดการ
   SERVICE + ADVANCE ที่ผูก INVOICE ชุดเดียวกัน = 1 แถว (Receipt ID / เลขเอกสารแยกกันเหมือนเดิม) · จัดการ = รายการ | พิมพ์ ▼ | แก้ไข */
function MQ849() { try { return window.matchMedia("(max-width:640px)").matches; } catch (e) { return !1; } }
var RH849 = '<th class="center n849"><input type="checkbox" data-ck857a aria-label="เลือกทั้งหมด" title="เลือกทั้งหมดตามตัวกรอง (ทุกหน้า) — สำหรับ EXCEL REC">#</th><th class="h849r">Receipt (RCP)</th><th class="h849a">Receipt (ADV)</th><th class="w849">Receipt Date</th><th>Customer</th><th class="center w849">Qty Invoice</th><th class="center w849">Qty Ad</th><th class="r">Service</th><th class="r">Advance</th><th class="r">VAT 7%</th><th class="r w849">Total Amount</th><th class="r w849">Tax (3%)</th><th class="r w849">Payment Received</th><th class="center col-act">จัดการ</th>';
function Q849(o) {   /* Qty Invoice (SERVICE) / Qty Ad (ADVANCE) — จาก Server (RUN-848) · ยังไม่รัน = ประมาณจากข้อมูลเดิม */
  let adv = o.kind === "ADV" || o.kind === "XADV", n = Number(o.invoice_count) || 0;
  return { qi: o.svc_count != null ? Number(o.svc_count) || 0 : adv ? 0 : n, qa: o.adv_count != null ? Number(o.adv_count) || 0 : adv ? n : 0 };
}
function ST849() {
  if (document.getElementById("st849-css")) return;
  let s = document.createElement("style"); s.id = "st849-css";
  s.textContent = "@media (min-width:641px){"
    + "table:has(>#rc-tbody tr.r849){border:1px solid #D7E2F0;border-radius:8px;border-collapse:separate!important;border-spacing:0;background:#fff;overflow:hidden}"
    + "table:has(>#rc-tbody tr.r849) thead th{background:#EFF5FC!important;color:#12305f!important;border-bottom:1px solid #D7E2F0!important;border-right:1px solid #D7E2F0!important;font-weight:700!important;font-size:12.5px;white-space:nowrap!important;height:44px;text-transform:none!important}"
    + "table:has(>#rc-tbody tr.r849) thead th.h849r{background:#DCE9FB!important}table:has(>#rc-tbody tr.r849) thead th.h849a{background:#EBE1FB!important}table:has(>#rc-tbody tr.r849) thead th:last-child{border-right:0!important}table:has(>#rc-tbody tr.r849) thead th.w849{white-space:normal!important;line-height:1.2}"
    + "#rc-tbody tr.r849 td{height:44px;padding-top:3px!important;padding-bottom:3px!important;border-bottom:1px solid #D7E2F0!important;border-right:1px solid #EDF2F8;background:#fff;vertical-align:middle;white-space:nowrap;font-size:13px}"
    + "#rc-tbody tr.r849:last-child td{border-bottom:0!important}#rc-tbody tr.r849 td:last-child{border-right:0}#rc-tbody tr.r849 td.c811{white-space:normal;min-width:150px!important;max-width:300px;line-height:1.25}#rc-tbody tr.r849 td,table:has(>#rc-tbody tr.r849) thead th{padding-left:6px!important;padding-right:6px!important}"
    + "#rc-tbody tr.r849 td.m843{font-weight:600}#rc-tbody tr.r849 td.pay849{font-weight:700!important;color:#0f172a;text-align:right!important;font-variant-numeric:tabular-nums}"
    + "#rc-tbody tr.r849 .rn849{color:#1d4ed8;text-decoration:underline;font-weight:700}#rc-tbody tr.r849 .an849{color:#7c3aed;text-decoration:underline;font-weight:700}"
    + "#rc-tbody tr.r849 td.col-act>.btn{width:auto!important;min-width:60px!important;max-width:none!important;height:36px!important;padding:0 10px!important;margin:0 6px 0 0!important;font-size:12px!important;font-weight:600!important;border-radius:6px!important;display:inline-flex!important;align-items:center;justify-content:center;line-height:1!important}"
    + "#rc-tbody tr.r849 td.col-act>.btn:last-child{margin-right:0!important}"
    + ".btn.p849{background:#fff!important;border:1px solid #2563eb!important;color:#1d4ed8!important}.btn.p849:hover{background:#eff6ff!important}"
    + ".btn.ia849{display:inline-flex;align-items:center;height:26px;padding:0 8px;margin-left:4px;background:#ea580c!important;border:1px solid #ea580c!important;color:#fff!important;font-weight:700;font-size:11.5px;border-radius:6px;vertical-align:middle}"
    + "}.ch844.pm849{min-width:250px}.ch844.pm849 button:disabled{color:#94a3b8;cursor:not-allowed;background:#fff}.ch844.pm849 hr{border:0;border-top:1px solid #e2e8f0;margin:3px 0}";
  document.head.appendChild(s);
}
function RI849(o, ix, off) {
  ST811(); ST814(); ST843(); ST842(); ST844(); ST849();
  let id = i(K814(o)), adv = o.kind === "ADV" || o.kind === "XADV", rno = adv ? "" : String(o.receipt_no || ""), ano = adv ? String(o.receipt_no || "") : String(o.adv_no || "");
  let v = VL843(o, adv), q9 = Q849(o), need = adv ? 0 : Number(o.adv_need) || 0, lab = i([rno, ano].filter(Boolean).join(" + "));
  let tip = (o.kind === "XLS" || o.kind === "XADV" ? "UPLOAD EXCEL" : "ACCOUNTING") + (o.replaces_no ? " · แทน " + o.replaces_no + " (VOID)" : "");
  let ac = ano ? `<b class="an849">${i(ano)}</b>` : "-";
  if (need && o.kind === "XLS" && CAN795()) ac = (ano ? ac : "") + `<button type="button" class="btn btn-sm ia849" data-ia844="${i(o.receipt_id || "")}" title="ออกใบรับเงินสำรองจ่าย (ADV) ที่ค้าง ${N811(need)} INVOICE ของ ${i(rno)} — ไม่ออก SERVICE ซ้ำ">ออก ADV (${N811(need)})</button>`;
  return `<tr class="r811 r849" data-r811="${id}" tabindex="0" title="คลิกเพื่อดูรายการ INVOICE ของ ${lab}">`
    + `<td class="center n849" data-l="#"><input type="checkbox" data-ck857="${id}" aria-label="เลือก ${lab} (EXCEL REC)" title="เลือกสำหรับ EXCEL REC">${N811((Number(off) || 0) + (Number(ix) || 0) + 1)}</td>`
    + `<td class="nowrap" data-l="Receipt (RCP)" title="${i(tip)}">${rno ? `<b class="rn849">${i(rno)}</b>` : "-"}</td>`
    + `<td class="nowrap" data-l="Receipt (ADV)">${ac}</td>`
    + `<td class="nowrap center" data-l="Receipt Date">${D795(o.receipt_date) || "-"}</td>`
    + `<td class="c811" data-l="Customer" title="${i(o.customer_name || "")}">${i(o.customer_name || "-")}${S997(o, 1)}</td>`
    + `<td class="center m843" data-l="Qty Invoice">${N811(q9.qi)}</td>`
    + `<td class="center m843" data-l="Qty Ad">${N811(q9.qa)}</td>`
    + `<td class="r m843" data-l="Service">${adv ? M795(0) : A843(v.svc)}</td>`
    + `<td class="r m843" data-l="Advance">${M795(v.advv)}</td>`
    + `<td class="r m843" data-l="VAT 7%">${adv ? M795(0) : A843(v.vat)}</td>`
    + `<td class="r m843" data-l="Total Amount">${M795(v.tot)}</td>`
    + `<td class="r m843" data-l="Tax (3%)">${v.tax ? "-" + M795(v.tax) : M795(0)}</td>`
    + `<td class="r pay849" data-l="Payment Received">${M795(v.pay)}</td>`
    + `<td class="center nowrap col-act" data-l="จัดการ"><button type="button" class="btn btn-sm b811" data-d811="${id}" title="รายละเอียด INVOICE / RCP / ADV — ${lab}">รายการ</button>`
    + `<button type="button" class="btn btn-sm p849" data-p849="${id}" aria-haspopup="menu" title="พิมพ์ / PREVIEW / ดาวน์โหลด PDF — ${lab} (เลขเดิม)">พิมพ์ ▼</button>`
    + (A() ? `<button type="button" class="btn btn-sm ed837" data-e837="${i(o.receipt_id || "")}" data-k932="${i(o.kind || "RCP")}" title="แก้ไขใบเสร็จ — เพิ่ม / นำออก INVOICE · วิธีรับชำระ · ใช้เลขเดิม (SUPER_ADMIN)">✏️ แก้ไข</button>` : "") + `</td></tr>`;
}
function P849(b, key) {   /* เมนู พิมพ์ ▼ : เฉพาะ SERVICE / เฉพาะ ADVANCE / ทั้ง 2 ใบ (PDF เดียว · SERVICE ก่อน) + PREVIEW + ดาวน์โหลด PDF — เอกสารที่บันทึก (ไม่ออกเลขใหม่) */
  let ps = String(key || "").split(",").filter(Boolean), A8 = ps.filter((z) => /^x?adv:/.test(z)), S8 = ps.filter((z) => !/^x?adv:/.test(z));
  ST844(); ST849(); let old = document.querySelector(".ch844"); old && old.remove();
  let m = document.createElement("div"); m.className = "ch844 pm849"; m.setAttribute("role", "menu");
  let it = (kk, l, on) => `<button type="button" role="menuitem" data-pm849="${kk}"${on ? "" : " disabled"}>${l}</button>`;
  m.innerHTML = it("S", "🖨 พิมพ์เฉพาะ SERVICE (RCP)", S8.length) + it("A", "🖨 พิมพ์เฉพาะ ADVANCE (ADV)", A8.length) + it("B", "🖨 พิมพ์ทั้ง 2 ใบ (RCP + ADV)", S8.length && A8.length)
    + "<hr>" + it("V", "👁 PREVIEW", 1) + it("D", "⬇ ดาวน์โหลด PDF", 1);
  document.body.appendChild(m); let r = b.getBoundingClientRect(); m.style.top = Math.max(8, Math.min(window.innerHeight - 232, r.bottom + 4)) + "px"; m.style.left = Math.max(8, Math.min(window.innerWidth - 270, r.left)) + "px";
  let close = () => { m.remove(); document.removeEventListener("mousedown", out, !0); document.removeEventListener("keydown", esc, !0); };
  let out = (ev) => { m.contains(ev.target) || close(); }, esc = (ev) => { ev.key === "Escape" && close(); };
  setTimeout(() => { document.addEventListener("mousedown", out, !0); document.addEventListener("keydown", esc, !0); }, 0);
  m.onclick = (ev) => { let c = ev.target.closest && ev.target.closest("[data-pm849]"); if (!c || c.disabled) return; let v = c.dataset.pm849; close();
    v === "S" ? RPR795(S8.join(","), b) : v === "A" ? RPR795(A8.join(","), b) : v === "B" ? RPR795(key, b) : v === "V" ? RG795([key]) : CH844(b, key, (kk) => SV795(kk, b)); };
}
function CX849(rows) {   /* EXPORT EXCEL = หัวตาราง / ลำดับเดียวกับหน้ารายงาน (13 คอลัมน์ · ไม่มีคอลัมน์จัดการ) */
  let ix = new Map((rows || []).map((o, j) => [o, j + 1])), ad = (o) => o.kind === "ADV" || o.kind === "XADV", V9 = (o) => VL843(o, ad(o));
  return [["#", (o) => ix.get(o) || "", "int"], ["Receipt (RCP)", (o) => (ad(o) ? "-" : o.receipt_no || "-")], ["Receipt (ADV)", (o) => (ad(o) ? o.receipt_no : o.adv_no) || "-"], ["Receipt Date", (o) => o.receipt_date, "date"], ["Customer", (o) => o.customer_name],
    ["Qty Invoice", (o) => Q849(o).qi, "int"], ["Qty Ad", (o) => Q849(o).qa, "int"], ["Service", (o) => (ad(o) ? 0 : V9(o).svc), "num"], ["Advance", (o) => V9(o).advv, "num"], ["VAT 7%", (o) => (ad(o) ? 0 : V9(o).vat), "num"],
    ["Total Amount", (o) => V9(o).tot, "num"], ["Tax (3%)", (o) => (V9(o).tax ? -V9(o).tax : 0), "num"], ["Payment Received", (o) => V9(o).pay, "num"]];
}
function RI811(o, ix, off) {
  if (!MQ849()) return RI849(o, ix, off);   /* V.849 : Desktop */
  ST811(); ST814(); ST843(); let id = i(K814(o)), no = i(o.receipt_no || ""), adv = o.kind === "ADV" || o.kind === "XADV",   /* V.838 */ an = i(o.adv_no || ""), lab = no + (o.adv_no && !adv ? " + " + an : "");
  let v = VL843(o, adv);   /* V.843 : ยอดของใบเสร็จแถวนี้ (ไม่รวมใบอื่น) */
  return `<tr class="r811" data-r811="${id}" tabindex="0" title="คลิกเพื่อดู JOB / INVOICE ทั้งหมดในใบเสร็จ ${lab}">`
    + `<td class="nowrap" data-l="เลขที่ใบเสร็จ"><input type="checkbox" data-ck857="${id}" aria-label="เลือก ${lab} (EXCEL REC)" title="เลือกสำหรับ EXCEL REC"><b class="no811">${no}</b>${adv ? '<span class="adv814">RECEIPT ADVANCE</span>' : ""}${o.kind === "XADV" ? '<span class="adv814">UPLOAD EXCEL</span>' : ""}${o.kind === "XLS" ? '<span class="adv814">UPLOAD EXCEL</span>' + (o.replaces_no ? `<span class="rp837">แทน ${i(o.replaces_no)} (VOID)</span>` : "") : ""}</td>`
    + `<td class="nowrap" data-l="วันที่ออก">${D795(o.receipt_date) || "-"}</td>`
    + `<td class="c811" data-l="Customer" title="${i(o.customer_name || "")}">${i(o.customer_name || "-")}</td>`
    + `<td class="center" data-l="Qty Invoice">${N811(o.invoice_count)}</td>`
    + `<td class="r m843" data-l="Service">${A843(v.svc)}</td>`
    + `<td class="r m843" data-l="Advance">${M795(v.advv)}</td>`
    + `<td class="r m843" data-l="Vat 7%">${A843(v.vat)}</td>`
    + `<td class="r m843" data-l="Total Amount">${M795(v.tot)}</td>`
    + `<td class="r m843" data-l="Tax (3%)">${v.tax ? "-" + M795(v.tax) : M795(0)}</td>`
    + `<td class="r t-b" data-l="Payment Received">${M795(v.pay)}</td>`
    + `<td class="nowrap" data-l="สถานะ">${SS841(o, adv)}</td>`   /* V.841 */
    + `<td class="center nowrap col-act" data-l="จัดการ"><button type="button" class="btn btn-sm b811" data-d811="${id}" title="ดู JOB / INVOICE ทั้งหมดในใบเสร็จ ${lab}">รายการ</button>${A() ? `<button type="button" class="btn btn-sm ed837" data-e837="${i(o.receipt_id || "")}" data-k932="${i(o.kind || "RCP")}" title="แก้ไขใบเสร็จ — เพิ่ม / นำออก INVOICE · วิธีรับชำระ · ใช้เลขเดิม (SUPER_ADMIN)">✏️ แก้ไข</button>` : ""}`
    + `<button type="button" class="btn btn-sm rcp795-b rcp795-pv" data-rcp-pv="${id}" title="PREVIEW — ${lab}">PREVIEW</button>`
    + `<button type="button" class="btn btn-sm rcp795-b rcp795-pr" data-rcp-pr="${id}" title="PRINT — ${lab} (เลขเดิม)">PRINT</button>`
    + `<button type="button" class="btn btn-sm rcp795-b rcp795-sv" data-rcp-sv="${id}" title="SAVE PDF — ${lab}">SAVE PDF</button></td></tr>`;
}
function SM811(t, r) {   /* สรุปตามตัวกรองปัจจุบัน (Server · นับ Receipt ID ไม่ซ้ำ · ยอดหัวใบเสร็จ) · V.814 : + ADV */
  let el = t && t.querySelector("#rc-sum811"); if (!el) return; let k = (r && r.kpi) || {};
  el.innerHTML = `<span>ใบเสร็จ <b>${N811(k.receipts != null ? k.receipts : r && r.total)}</b> ใบ</span><span>JOB <b>${N811(k.jobs)}</b></span><span>INVOICE <b>${N811(k.invoices)}</b></span><span>ยอดรวม <b>${M795(k.amount || 0)}</b></span>`
    + (Number(k.adv_receipts) ? `<span>RECEIPT ADVANCE <b>${N811(k.adv_receipts)}</b> ใบ</span><span>ยอด ADVANCE <b>${M795(k.adv_amount || 0)}</b></span>` : "");
}
function DH811(d, lab) {   /* เนื้อหาหน้าต่างรายละเอียด (ใช้ร่วม RECEIPT / ADVANCE) */
  let it = (d && d.items) || [], st = d && VC943(d.status) ? "ยกเลิก" : "ออกใบเสร็จแล้ว";   /* V.943 */
  return `<div class="h811"><div><span>เลขที่ใบเสร็จ</span><b>${i(d.receipt_no || "-")}</b></div><div><span>วันที่ออก</span><b>${D795(d.receipt_date) || "-"}</b></div>`
    + `<div class="h811-c"><span>Customer</span><b>${i(d.customer_name || "-")}</b></div><div><span>จำนวน JOB</span><b>${N811(d.job_count)}</b></div><div><span>จำนวน INVOICE</span><b>${N811(d.invoice_count)}</b></div><div><span>สถานะ</span><b class="s811">${st}</b></div></div>`
    + `<div class="tbl-wrap w811"><table class="tbl t811"><thead><tr><th class="center">ลำดับ</th><th>JOB No.</th><th>INVOICE No. <small>(${lab})</small></th><th>วันที่ INVOICE</th><th>Customer</th><th class="r">Amount</th></tr></thead><tbody>`
    + (it.length ? it.map((x, j) => `<tr><td class="center" data-l="ลำดับ">${j + 1}</td><td class="nowrap" data-l="JOB No."><b>${i(x.job_no || "-")}</b></td><td class="nowrap" data-l="INVOICE No.">${i(x.invoice_no || "-")}</td>`
        + `<td class="nowrap" data-l="วันที่ INVOICE">${D795(x.invoice_date) || "-"}</td><td data-l="Customer">${i(x.customer_name || "-")}</td><td class="r" data-l="Amount">${M795(x.amount)}</td></tr>`).join("")
      : '<tr><td colspan="6" class="empty">ไม่พบรายการ</td></tr>')
    + `</tbody><tfoot><tr class="tot811"><td colspan="5" class="r">ยอดรวม (${N811(it.length)} รายการ)</td><td class="r" data-l="ยอดรวม">${M795(d.total)}</td></tr></tfoot></table></div>`;
}
async function DT811(key) {   /* หน้าต่างรายละเอียดใบเสร็จ · V.814 : RCP + ADV คู่ (หรือ ADV อย่างเดียว) */
  if (!key) return; let ks = String(key).split(",").filter(Boolean), ds = [];
  try { for (let z of ks) ds.push(/^xadv:/.test(z) ? Object.assign(await V("njacc_radv836_items", { p_id: z.slice(5) }), { __adv: 1 }) : /^adv:/.test(z) ? Object.assign(await V("njacc_radv811_items", { p_id: z.slice(4) }), { __adv: 1 }) : /^xl:/.test(z) ? await V("njacc_rcp835_items", { p_id: z.slice(3) }) : await V("njacc_rcp811_items", { p_id: z }));   /* V.830 */ }
  catch (e) { k("เปิดรายละเอียดใบเสร็จไม่สำเร็จ — " + RE795(e), "err"); return; }
  ST811(); ST795(); ST814();
  let body = document.createElement("div"), foot = document.createElement("div"); body.className = "d811";
  foot.className = "f811"; foot.innerHTML = '<button type="button" class="btn rcp795-b rcp795-pv" data-x811="pv">PREVIEW</button><button type="button" class="btn rcp795-b rcp795-pr" data-x811="pr">PRINT</button>'
    + '<button type="button" class="btn rcp795-b rcp795-sv" data-x811="sv">SAVE PDF</button><button type="button" class="btn btn-o" data-close>ปิด</button>';
  let show = () => { body.innerHTML = ds.map((d, j) => (ds.length > 1 || d.__adv ? `<div class="h814">${d.__adv ? "RECEIPT ADVANCE (ADV)" : "RECEIPT (RCP)"}</div>` : "") + DH811(d, "INVOICE NJ")).join(""); };
  show(); Q({ title: "ใบเสร็จ " + ds.map((d) => d.receipt_no || "").join(" + "), body, footer: foot, fullscreen: !0, wide: !0 });
  foot.querySelector('[data-x811="pv"]').onclick = async (ev) => {   /* PREVIEW = RW795 (แสดงในหน้าต่างนี้ · ปิด = รายละเอียด) */
    let b2 = ev.currentTarget; if (b2.disabled) return; b2.disabled = !0;
    try { let docs = await RL795([key]); docs.length && (await RW795(docs, { sample: !1, back: show }, body)); } catch (e) { k("เปิดใบเสร็จไม่สำเร็จ — " + RE795(e), "err"); } finally { b2.disabled = !1; }
  };
  foot.querySelector('[data-x811="pr"]').onclick = (ev) => { let b9 = ev.currentTarget; CH844(b9, key, (kk) => RPR795(kk, b9)); };   /* V.849 : เลือก SERVICE / ADVANCE / ทั้งคู่ */
  foot.querySelector('[data-x811="sv"]').onclick = (ev) => { let b9 = ev.currentTarget; CH844(b9, key, (kk) => SV795(kk, b9)); };
}

function RB811(t) {   /* คลิกแถว / Enter / ปุ่มรายการ → รายละเอียด (ผูกครั้งเดียวต่อหน้า) */
  if (!t || t.__rb811) return; t.__rb811 = 1;
  t.addEventListener("click", (ev) => {
    let e8 = ev.target.closest && ev.target.closest("[data-e837]"); if (e8 && t.contains(e8)) { ev.preventDefault(); ED837(t, e8.dataset.e837, e8.dataset.k932); return; }   /* V.837 · V.932 : ทุกระบบ */
    let a8 = ev.target.closest && ev.target.closest("[data-ia844]"); if (a8 && t.contains(a8)) { ev.preventDefault(); IA844(t, a8.dataset.ia844); return; }   /* V.844 */
    let p8 = ev.target.closest && ev.target.closest("[data-p849]"); if (p8 && t.contains(p8)) { ev.preventDefault(); P849(p8, p8.dataset.p849); return; }   /* V.849 */
    let g = ev.target.closest && ev.target.closest("[data-d811]"); if (g && t.contains(g)) { ev.preventDefault(); DT811(g.dataset.d811); return; }
    if (ev.target.closest && ev.target.closest("button,a,input,select,label")) return;
    let tr = ev.target.closest && ev.target.closest("#rc-tbody tr[data-r811]"); tr && t.contains(tr) && DT811(tr.dataset.r811);
  });
  t.addEventListener("keydown", (ev) => { if (ev.key !== "Enter") return; let tr = ev.target; tr && tr.matches && tr.matches("#rc-tbody tr[data-r811]") && (ev.preventDefault(), DT811(tr.dataset.r811)); });
}
function XR811(t) {   /* EXPORT EXCEL แถบใบเสร็จที่ออกแล้ว : 1 แถวต่อใบเสร็จ (ตัวกรองที่ค้นหาแล้ว · ทุกหน้า · ไม่รวมยอดซ้ำ) */
  let bt = t.querySelector("#rc-xl811"); if (!bt || bt.__xl811) return; bt.__xl811 = 1;
  bt.onclick = async () => {
    if (bt.disabled) return; bt.disabled = !0; let lb = bt.innerHTML; bt.textContent = "กำลังส่งออก…";
    try {
      let f = { company_group: "NJ", q: b.q || null, customer_id: b.customer || null, from: b.from || null, to: b.to || null, ...FP678(b) };
      let r = await XF734(async (pg, sz) => { let x = await L835(Object.assign({}, f, { page: pg, size: sz }));   /* V.830 */ ((x && x.rows) || []).forEach((o) => { o.__k734 = K814(o) || null; }); return x; }, 200);
      let fn = await XW734("FINANCE_RECEIPT_ISSUED", CX849(r.rows), r.rows);   /* V.849 : หัวตารางเดียวกับหน้ารายงาน */
      k("ส่งออก Excel " + r.rows.length.toLocaleString("th-TH") + " ใบเสร็จแล้ว (" + fn + ")", "ok");
    } catch (e) { k("ส่งออก Excel ไม่สำเร็จ — " + (e && e.message || e), "err"); }
    bt.disabled = !1; bt.innerHTML = lb;
  };
}
/* ═══ V.858 EXCEL REC (FINANCE → RECEIPT · ใบเสร็จที่ออกแล้ว) : 1 ไฟล์ = RECEIPT SUMMARY + SERVICE DETAILS + ADVANCE DETAILS (+ JOB DETAIL เมื่อ 1 INVOICE มีหลาย JOB)
   อ่านอย่างเดียว · ตัวกรองเดียวกับ EXPORT EXCEL (ทุกหน้า) · รายละเอียดจาก njacc_rcp852_detail (RUN-852) · กระทบยอดกับหน้ารายงานก่อนแจ้งผล · ไม่แก้ EXPORT EXCEL เดิม ═══ */
function XS857() { try { if (document.getElementById("xr857-css")) return; let s = document.createElement("style"); s.id = "xr857-css";
  s.textContent = ".btn.xr857{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#14532d!important;border:1px solid #052e16!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.xr857:hover:not(:disabled){background:#052e16!important}.btn.xr857:disabled{opacity:.6;cursor:wait}"
    + ".sel857{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#14532d;font-weight:600;white-space:nowrap}.sel857[hidden]{display:none!important}.sel857 b{font-weight:800}.btn.clr857{height:30px}"
    + "input[data-ck857],input[data-ck857a]{width:16px;height:16px;margin:0 4px 0 0;vertical-align:middle;cursor:pointer;accent-color:#14532d}.ma857{display:none;align-items:center;gap:4px;font-size:13px;font-weight:600;color:#14532d;white-space:nowrap;cursor:pointer}"
    + "@media (max-width:640px){.ma857{display:inline-flex}}";   /* V.859 */
  document.head.appendChild(s); } catch (e) {} }
function XB857() { XS857(); return `<button type="button" class="btn btn-sm xr857" id="rc-xr857" title="EXCEL REC — ใบเสร็จที่ติ๊กเลือก (ไม่เลือก = ทุกใบตามตัวกรองปัจจุบัน · ทุกหน้า) · สรุปใบเสร็จ + รายละเอียด INVOICE / JOB">${XI734}<span class="l857">EXCEL REC</span></button>`
  + `<label class="ma857" title="เลือกทั้งหมดตามตัวกรอง (ทุกหน้า) — สำหรับ EXCEL REC"><input type="checkbox" data-ck857a> เลือกทั้งหมด</label>`   /* V.859 : Mobile (หัวตารางซ่อน) */
  + `<span class="sel857" id="rc-sel857" hidden>เลือก <b>0</b> ใบเสร็จ <button type="button" class="btn btn-sm btn-o clr857" id="rc-clr857" title="ล้างการเลือกทั้งหมด (EXCEL REC)">ล้างการเลือก</button></span>`; }
function XC857(x, v, t, BD) {   /* เซลล์ 1 ช่อง (รูปแบบเดียวกับ XW734) · คืนความกว้างที่ต้องการ */
  if (t === "int") { let n = Number(v); if (v == null || v === "" || !Number.isFinite(n)) x.value = "-"; else { x.value = n; x.numFmt = "0"; } x.alignment = { horizontal: "center", vertical: "middle" }; x.border = BD; return 10; }
  if (t === "num") { let n = Number(v); if (v == null || v === "" || !Number.isFinite(n)) { x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; } else { x.value = Math.round(n * 100) / 100; x.numFmt = "#,##0.00"; x.alignment = { horizontal: "right", vertical: "middle" }; } x.border = BD; return 15; }
  if (t === "date") { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); if (m) { x.value = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); x.numFmt = "dd/mm/yyyy"; } else x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; x.border = BD; return 13; }
  let s = v == null ? "" : String(v).replace(/\s+/g, " ").trim(); x.value = s || "-"; x.alignment = { vertical: "middle", horizontal: s ? "left" : "center" }; x.border = BD; return String(x.value).length + 3;
}
async function XW857(base, sheets) {   /* หลาย SHEET : หัวตารางสี · สลับสีแถว · ทศนิยม 2 ตำแหน่ง · ตัวกรอง + Freeze หัวตารางทุก SHEET */
  let EX = await XLJ734(), wb = new EX.Workbook(), TH = { style: "thin", color: { argb: "FFD9E2EC" } }, BD = { top: TH, left: TH, bottom: TH, right: TH };
  let ZB = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEEF6F0" } };
  sheets.forEach((sh) => {
    let ws = wb.addWorksheet(sh.name, { views: [{ state: "frozen", ySplit: 1 }] }), cols = sh.cols, W = cols.map((c) => Math.max(10, String(c[0]).length + 4)), hr = ws.getRow(1);
    cols.forEach((c, j) => { let x = hr.getCell(j + 1); x.value = c[0]; x.font = { bold: !0, color: { argb: "FFFFFFFF" } }; x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: sh.color || "FF14532D" } }; x.border = BD; x.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; });
    hr.height = 30;
    sh.rows.forEach((r, i) => { let row = ws.getRow(i + 2); cols.forEach((c, j) => { let x = row.getCell(j + 1), L = XC857(x, c[1](r, i), c[2], BD); i % 2 && (x.fill = ZB); W[j] = Math.min(60, Math.max(W[j], L)); }); });
    W.forEach((w, j) => { ws.getColumn(j + 1).width = w; });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, sh.rows.length + 1), column: cols.length } };
  });
  let d = new Date(), p = (n) => String(n).padStart(2, "0"), fn = base + "_" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + ".xlsx";
  let buf = await wb.xlsx.writeBuffer(), url = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), a = document.createElement("a");
  a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e3);
  return fn;
}
function XK857(rows, det) {   /* กระทบยอดต่อใบเสร็จ : จำนวน INVOICE / INVOICE ADV + SERVICE / VAT / Total / Tax / Payment / ADVANCE = ค่าจากหน้ารายงาน */
  let bad = [], c2 = (v) => Math.round((Number(v) || 0) * 100), sv = new Map(), av = new Map();
  det.svc.forEach((x) => { let a = sv.get(x.doc) || []; a.push(x); sv.set(x.doc, a); }); det.adv.forEach((x) => { let a = av.get(x.doc) || []; a.push(x); av.set(x.doc, a); });
  rows.forEach((o) => {
    let ad = o.kind === "ADV" || o.kind === "XADV", S = sv.get(o.receipt_id) || [], A = av.get(o.receipt_id) || [], q = Q849(o), no = (ad ? "" : o.receipt_no || "") + (o.adv_no ? (ad ? "" : " / ") + o.adv_no : "");
    let sum = (a, f) => a.reduce((t, x) => t + (Number(f(x)) || 0), 0), add = (item, rep, xl) => bad.push({ no, item, rep, xl });
    let ni = new Set(S.map((x) => x.ik)).size, na = new Set(A.map((x) => x.ik)).size;
    ni !== q.qi && add("จำนวน INVOICE (Qty Invoice)", q.qi, ni); na !== q.qa && add("จำนวน INVOICE ADV (Qty Ad)", q.qa, na);
    if (!ad) {
      let ns = S.filter((x) => x.svc == null).map((x) => x.inv || "-"); ns.length && add("ไม่มียอด SERVICE ในสำเนาใบเสร็จ : " + ns.slice(0, 20).join(", ") + (ns.length > 20 ? " …" : ""), "-", ns.length + " รายการ");
      o.service_amount != null && c2(sum(S, (x) => x.svc)) !== c2(o.service_amount) && add("Service", o.service_amount, sum(S, (x) => x.svc));
      o.vat_amount != null && c2(sum(S, (x) => (x.svc == null ? 0 : Number(x.total) - Number(x.svc)))) !== c2(o.vat_amount) && add("VAT 7%", o.vat_amount, sum(S, (x) => (x.svc == null ? 0 : Number(x.total) - Number(x.svc))));
      c2(sum(S, (x) => x.total)) !== c2(o.invoice_amount) && add("Total Amount (SERVICE + VAT)", o.invoice_amount, sum(S, (x) => x.total));
      c2(sum(S, (x) => x.wht)) !== c2(o.wht_amount) && add("Tax (3%)", o.wht_amount, sum(S, (x) => x.wht));
      o.total != null && c2(sum(S, (x) => x.rcv)) !== c2(o.total) && add("Payment Received (SERVICE)", o.total, sum(S, (x) => x.rcv));
    }
    c2(sum(A, (x) => x.amt)) !== c2(o.adv_total) && add("Advance", o.adv_total || 0, sum(A, (x) => x.amt));
  });
  return bad;
}
/* V.859 : Checkbox เลือกใบเสร็จสำหรับ EXCEL REC เท่านั้น (เลือกข้ามหน้าได้ · เลือกทั้งหมด = ทุกใบตามตัวกรองทุกหน้า) — ไม่กระทบ EXPORT EXCEL / ปุ่มจัดการ */
var SEL857 = new Map(), SRC857 = null, ALL857 = null, PG857 = new Map();
function F857() { return { company_group: "NJ", q: b.q || null, customer_id: b.customer || null, from: b.from || null, to: b.to || null, ...FP678(b), sort853: "rcp" }; }   /* ตัวกรองเดียวกับ EXPORT EXCEL / หน้ารายงาน + เรียง RCP */
function FK857() { return JSON.stringify([SRC837, F857()]); }
function SO857(a, b2) { let ad = (o) => (o.kind === "ADV" || o.kind === "XADV" ? 1 : 0), nc = (x, y) => String(x || "").localeCompare(String(y || ""), "en", { numeric: !0 });   /* = RUN-853 : RCP น้อย → มาก · ไม่มี RCP ท้าย (ADV น้อย → มาก) */
  return (ad(a) - ad(b2)) || nc(a.receipt_no, b2.receipt_no) || nc(b2.receipt_date, a.receipt_date); }
async function XA857() { return XF734(async (pg, sz) => { let x = await L835(Object.assign({}, F857(), { page: pg, size: sz })); ((x && x.rows) || []).forEach((o) => { o.__k734 = K814(o) || null; }); return x; }, 200); }
function SY857(t, r) {   /* หลังวาดตาราง : สถานะ Checkbox / จำนวนที่เลือก */
  if (!t) return; if (SRC857 !== SRC837) { SEL857.clear(); ALL857 = null; SRC857 = SRC837; }
  r && (PG857 = new Map(((r && r.rows) || []).map((o) => [K814(o), o])));
  let n = SEL857.size, s = t.querySelector("#rc-sel857"), lb = t.querySelector("#rc-xr857 .l857");
  t.querySelectorAll("[data-ck857]").forEach((c) => { c.checked = SEL857.has(c.dataset.ck857); });
  if (s) { s.hidden = !n; let b9 = s.querySelector("b"); b9 && (b9.textContent = n.toLocaleString("th-TH")); }
  lb && (lb.textContent = n ? "EXCEL REC (" + n.toLocaleString("th-TH") + ")" : "EXCEL REC");
  let all = !!ALL857 && ALL857.k === FK857() && ALL857.ids.length > 0 && ALL857.ids.every((x) => SEL857.has(x));
  t.querySelectorAll("[data-ck857a]").forEach((a) => { a.checked = all; a.indeterminate = !all && n > 0; });
}
function CK857(t) {   /* ผูกครั้งเดียว : ติ๊กแถว / เลือกทั้งหมด / ล้างการเลือก */
  if (!t || t.__ck857) return; t.__ck857 = 1;
  t.addEventListener("change", async (ev) => {
    let c = ev.target; if (!c || !c.matches) return;
    if (c.matches("[data-ck857]")) { let kk = c.dataset.ck857, o = PG857.get(kk); c.checked && o ? SEL857.set(kk, o) : (SEL857.delete(kk), ALL857 = null); SY857(t); return; }
    if (c.matches("[data-ck857a]")) {
      if (!c.checked) { (ALL857 ? ALL857.ids : [...PG857.keys()]).forEach((x) => SEL857.delete(x)); ALL857 = null; SY857(t); return; }
      t.querySelectorAll("[data-ck857a]").forEach((a) => { a.disabled = !0; });
      try { let fk = FK857(), r = await XA857(); r.rows.forEach((o) => { let kk = K814(o); kk && SEL857.set(kk, o); }); ALL857 = { k: fk, ids: r.rows.map((o) => K814(o)).filter(Boolean) };
        k("เลือกทั้งหมดตามตัวกรอง " + r.rows.length.toLocaleString("th-TH") + " ใบเสร็จ (ทุกหน้า) — สำหรับ EXCEL REC", "ok"); }
      catch (e) { k("เลือกทั้งหมดไม่สำเร็จ — " + (e && e.message || e), "err"); }
      t.querySelectorAll("[data-ck857a]").forEach((a) => { a.disabled = !1; }); SY857(t);
    }
  });
  t.addEventListener("click", (ev) => { let c = ev.target.closest && ev.target.closest("#rc-clr857"); if (!c || !t.contains(c)) return; ev.preventDefault(); SEL857.clear(); ALL857 = null; SY857(t); });
}
function XL859(rows, det, hd, vt, tx) {   /* SHEET ALL : ต่อใบเสร็จ (ลำดับเดียวกับ RECEIPT SUMMARY) = แถว SERVICE ทั้งหมด แล้วแถว ADVANCE ทั้งหมด · ยอดจากแถวรายละเอียดเดิม (ไม่คำนวณใหม่) */
  let S = new Map(), A = new Map(), AN = new Map(), out = [];
  det.svc.forEach((x) => { let a = S.get(x.doc) || []; a.push(x); S.set(x.doc, a); });
  det.adv.forEach((x) => { let a = A.get(x.doc) || []; a.push(x); A.set(x.doc, a); let kk = x.doc + "|" + x.ik, z = AN.get(kk) || []; z.includes(x.no) || z.push(x.no); AN.set(kk, z); });
  rows.forEach((o) => { let rc = o.kind === "ADV" || o.kind === "XADV" ? "" : o.receipt_no || "";
    (S.get(o.receipt_id) || []).forEach((x) => out.push({ t: "SERVICE", rcp: rc, adv: (AN.get(x.doc + "|" + x.ik) || []).join(", "), date: o.receipt_date, cust: x.cust || o.customer_name, jobs: x.jobs, cjn: x.cjn, inv: x.inv, inv_date: x.inv_date, bn: x.bn, case: x.case,
      svc: x.svc, advv: 0, vat: vt(x), tot: x.total, tax: tx(x.wht), pay: x.rcv }));
    (A.get(o.receipt_id) || []).forEach((x) => out.push({ t: "ADVANCE", rcp: rc, adv: x.no, date: x.date, cust: x.cust || o.customer_name, jobs: x.jobs, cjn: x.cjn, inv: x.inv, inv_date: x.inv_date, bn: x.bn, case: x.case,
      svc: 0, advv: x.amt, vat: 0, tot: x.amt, tax: 0, pay: x.amt })); });
  return out;
}
function XR857(t) {   /* ปุ่ม EXCEL REC (ผูกครั้งเดียว) */
  CK857(t); let bt = t.querySelector("#rc-xr857"); if (!bt || bt.__xr857) return; bt.__xr857 = 1;
  bt.onclick = async () => {
    if (bt.disabled) return; bt.disabled = !0; let lb = bt.innerHTML; bt.textContent = "กำลังส่งออก…";
    try {
      let ns = SEL857.size, rows = (ns ? [...SEL857.values()] : (await XA857()).rows).slice().sort(SO857), det = { svc: [], adv: [], job: [] };   /* V.859 : ติ๊กเลือก = เฉพาะใบที่เลือก · ไม่เลือก = ทุกใบตามตัวกรอง (ทุกหน้า) */
      for (let j = 0; j < rows.length; j += 100) {
        let x = await V("njacc_rcp852_detail", { p: { company_group: "NJ", rows: rows.slice(j, j + 100).map((o) => ({ id: o.receipt_id, kind: o.kind })) } });
        ["svc", "adv", "job"].forEach((kk) => { ((x && x[kk]) || []).forEach((y) => det[kk].push(y)); });
      }
      let ix = new Map(rows.map((o, j) => [o.receipt_id, j])), H = new Map(rows.map((o) => [o.receipt_id, o])), nc = (a, b2) => String(a || "").localeCompare(String(b2 || ""), "en", { numeric: !0 });
      let srt = (a, b2) => (ix.get(a.doc) - ix.get(b2.doc)) || nc(a.no, b2.no) || nc(a.jobs, b2.jobs) || nc(a.inv, b2.inv) || ((a.ln || 0) - (b2.ln || 0));   /* V.859 : ลำดับใบเสร็จ = RCP น้อย → มาก (ADV ใช้ RCP ที่เชื่อมจริง · ไม่มี RCP ท้าย เรียง ADV) → JOB / INVOICE */
      det.svc = det.svc.filter((x) => H.has(x.doc)).sort(srt); det.adv = det.adv.filter((x) => H.has(x.doc)).sort(srt); det.job = det.job.filter((x) => H.has(x.doc)).sort((a, b2) => (ix.get(a.doc) - ix.get(b2.doc)) || nc(a.t, b2.t) || nc(a.no, b2.no) || nc(a.inv, b2.inv) || nc(a.job, b2.job));
      let bad = XK857(rows, det), hd = (x) => H.get(x.doc) || {}, tx = (v) => (Number(v) ? -Number(v) : 0), vt = (x) => (x.svc == null ? null : Math.round((Number(x.total) - Number(x.svc)) * 100) / 100);
      let S1 = CX849(rows).map((c, j) => (j === 0 ? ["No.", c[1], c[2]] : c));   /* = หน้ารายงาน / EXPORT EXCEL (13 คอลัมน์) */
      let S2 = [["No.", (x, i) => i + 1, "int"], ["Receipt (RCP)", (x) => hd(x).receipt_no], ["Receipt Date", (x) => hd(x).receipt_date, "date"], ["Customer", (x) => x.cust || hd(x).customer_name],
        ["JOB No.", (x) => x.jobs], ["Customer Job No.", (x) => x.cjn], ["INVOICE NO.", (x) => x.inv], ["Invoice Date", (x) => x.inv_date, "date"], ["Billing Note no.", (x) => x.bn], ["Case", (x) => x.case],
        ["Service", (x) => x.svc, "num"], ["VAT 7%", vt, "num"], ["Total Amount", (x) => x.total, "num"], ["Tax (3%)", (x) => tx(x.wht), "num"], ["Payment Received", (x) => x.rcv, "num"]];
      let S3 = [["No.", (x, i) => i + 1, "int"], ["Receipt (ADV)", (x) => x.no], ["Receipt Date", (x) => x.date, "date"], ["Customer", (x) => x.cust || hd(x).customer_name],
        ["JOB No.", (x) => x.jobs], ["Customer Job No.", (x) => x.cjn], ["INVOICE ADV NO.", (x) => x.inv], ["Invoice Date", (x) => x.inv_date, "date"], ["Billing Note no.", (x) => x.bn], ["Case", (x) => x.case],
        ["Advance", (x) => x.amt, "num"], ["VAT 7%", () => 0, "num"], ["Total Amount", (x) => x.amt, "num"], ["Tax (3%)", () => 0, "num"], ["Payment Received", (x) => x.amt, "num"]];   /* ใบ ADV ไม่มี VAT / หัก ณ ที่จ่าย (ยอดใบ = ผลรวม Advance) */
      let AL = XL859(rows, det, hd, vt, tx), S0 = [["No.", (x, i) => i + 1, "int"], ["Type", (x) => x.t], ["Receipt (RCP)", (x) => x.rcp], ["Receipt (ADV)", (x) => x.adv], ["Receipt Date", (x) => x.date, "date"], ["Customer", (x) => x.cust],
        ["JOB No.", (x) => x.jobs], ["Customer Job No.", (x) => x.cjn], ["INVOICE NO.", (x) => x.inv], ["Invoice Date", (x) => x.inv_date, "date"], ["Billing Note no.", (x) => x.bn], ["Case", (x) => x.case],
        ["Service", (x) => x.svc, "num"], ["Advance", (x) => x.advv, "num"], ["VAT 7%", (x) => x.vat, "num"], ["Total Amount", (x) => x.tot, "num"], ["Tax (3%)", (x) => x.tax, "num"], ["Payment Received", (x) => x.pay, "num"]];   /* V.859 : SHEET ALL = SERVICE DETAILS + ADVANCE DETAILS (ทุกแถว · ไม่ตัดซ้ำ · ไม่รวมยอดสรุป) */
      AL.length !== det.svc.length + det.adv.length && bad.push({ no: "ALL", item: "จำนวนแถว SHEET ALL", rep: det.svc.length + det.adv.length, xl: AL.length });
      let sh = [{ name: "ALL", cols: S0, rows: AL }, { name: "RECEIPT SUMMARY", cols: S1, rows }, { name: "SERVICE DETAILS", cols: S2, rows: det.svc }, { name: "ADVANCE DETAILS", cols: S3, rows: det.adv }];
      det.job.length && sh.push({ name: "JOB DETAIL", cols: [["No.", (x, i) => i + 1, "int"], ["Type", (x) => x.t], ["Receipt (RCP)", (x) => (x.t === "SERVICE" ? hd(x).receipt_no : "")], ["Receipt (ADV)", (x) => (x.t === "ADVANCE" ? x.no : "")],
        ["INVOICE NO.", (x) => x.inv], ["JOB No.", (x) => x.job], ["Customer Job No.", (x) => x.cjn], ["Service", (x) => x.svc, "num"], ["Advance", (x) => x.amt, "num"],
        ["Total Amount", (x) => (x.t === "SERVICE" ? x.total : x.amt), "num"], ["Tax (3%)", (x) => (x.t === "SERVICE" ? tx(x.wht) : 0), "num"], ["Payment Received", (x) => (x.t === "SERVICE" ? x.rcv : x.amt), "num"]], rows: det.job });   /* ยอดระดับ JOB = รายการจริงในใบเสร็จ (ไม่นับซ้ำใน SERVICE / ADVANCE DETAILS) */
      bad.length && sh.push({ name: "CHECK", color: "FFB91C1C", cols: [["No.", (x, i) => i + 1, "int"], ["Receipt", (x) => x.no], ["รายการที่ไม่ตรง", (x) => x.item], ["หน้ารายงาน", (x) => x.rep], ["ใน EXCEL REC", (x) => x.xl]], rows: bad });
      let fn = await XW857("FINANCE_EXCEL_REC", sh), nr = [...new Set(bad.map((x) => x.no))];
      bad.length ? k("EXCEL REC : ข้อมูลไม่ครบ / ยอดไม่ตรง " + nr.length + " ใบเสร็จ — " + nr.slice(0, 5).join(", ") + (nr.length > 5 ? " …" : "") + " (ดู SHEET CHECK ในไฟล์ " + fn + ")", "err")
        : k("ส่งออก EXCEL REC ครบถ้วน " + (ns ? "(เลือก) " : "") + rows.length.toLocaleString("th-TH") + " ใบเสร็จ · INVOICE " + det.svc.length.toLocaleString("th-TH") + " · INVOICE ADV " + det.adv.length.toLocaleString("th-TH") + " — ยอดตรงกับรายงาน (" + fn + ")", "ok");
    } catch (e) { k("ส่งออก EXCEL REC ไม่สำเร็จ — " + (e && e.message || e), "err"); }
    bt.disabled = !1; bt.innerHTML = lb;
  };
}
function CX811(lab) { let V = (o) => VL843(o, o.kind === "ADV" || o.kind === "XADV");   /* V.843 : คอลัมน์เดียวกับหน้ารายงาน */
  return [["Receipt No", (o) => o.receipt_no], ["Receipt Date", (o) => o.receipt_date, "date"], ["Customer", (o) => o.customer_name], ["Qty Invoice", (o) => o.invoice_count, "int"],
  ["Service", (o) => V(o).svc, "num"], ["Advance", (o) => V(o).advv, "num"], ["Vat 7%", (o) => V(o).vat, "num"], ["Total Amount", (o) => V(o).tot, "num"],
  ["Tax (3%)", (o) => V(o).tax, "num"], ["Payment Received", (o) => V(o).pay, "num"],
  ["สถานะ", (o) => (VC943(o.status) ? "ยกเลิก" : "ออกใบเสร็จแล้ว")]   /* V.943 */, ["JOB No.", (o) => o.job_nos], [lab, (o) => o.invoice_nos]]; }
function ST811() {
  try {
    if (document.getElementById("st811-css")) return;
    let s = document.createElement("style"); s.id = "st811-css";
    s.textContent = [
      ".sum811{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;margin:10px 0 0;padding:8px 12px;border:1px solid #dbe4f0;border-radius:10px;background:#f8fafc;font-size:13px;color:#334155}.sum811:empty{display:none}.sum811 b{color:#0f2a4d;font-size:14px}",
      "tr.r811,tr.r811 td,.rc502 tbody tr.r811,.rc502 tbody tr.r811 td{cursor:pointer!important}tr.r811:hover td{background:#eef4ff!important}tr.r811:focus-visible{outline:2px solid #2563eb;outline-offset:-2px}.no811{color:#0f2a4d}",
      "td.c811{min-width:180px;max-width:340px;white-space:normal;line-height:1.3}",
      ".btn.b811{background:#fff!important;border:1px solid #2563eb!important;color:#1d4ed8!important;font-weight:700;margin-right:4px}.btn.b811:hover{background:#eff6ff!important}",
      ".h811{display:grid;grid-template-columns:repeat(6,minmax(0,auto));gap:10px 22px;margin:0 0 12px;padding:12px 14px;border:1px solid #dbe4f0;border-radius:10px;background:#f8fafc}",
      ".h811>div{display:flex;flex-direction:column;gap:2px;min-width:0}.h811 span{font-size:12px;color:#64748b}.h811 b{font-size:14px;color:#0f2a4d;overflow-wrap:anywhere}.h811 .s811{color:#15803d}",
      ".t811 th small{font-weight:600;opacity:.8}.t811 tfoot td{font-weight:800;background:#f1f5f9;border-top:2px solid #cbd5e1}.f811{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;width:100%}",
      "@media (max-width:900px){.h811{grid-template-columns:repeat(2,minmax(0,1fr))}.h811 .h811-c{grid-column:1/-1}}",
      "@media (max-width:640px){",
      "#rc-issued table thead,.t811l thead{display:none}#rc-issued table,#rc-issued table tbody,.t811l,.t811l tbody{display:block;width:100%}",
      "tr.r811{display:block;margin:0 0 10px;border:1px solid #dbe4f0;border-radius:10px;background:#fff;padding:6px 10px;box-shadow:0 1px 2px rgba(15,42,77,.06)}",
      "tr.r811 td{display:flex;justify-content:space-between;align-items:center;gap:10px;border:0!important;padding:5px 0!important;max-width:none!important;min-width:0!important;text-align:right;white-space:normal}",
      "tr.r811 td::before{content:attr(data-l);font-size:12px;color:#64748b;font-weight:600;text-align:left;flex:none}tr.r811 td.col-act{flex-wrap:wrap;justify-content:flex-end}tr.r811 td.col-act::before{display:none}",
      ".t811 thead{display:none}.t811,.t811 tbody,.t811 tfoot{display:block;width:100%}.t811 tr{display:block;border:1px solid #e2e8f0;border-radius:8px;margin:0 0 8px;padding:4px 8px}",
      ".t811 td{display:flex;justify-content:space-between;gap:10px;border:0!important;padding:4px 0!important;text-align:right}.t811 td::before{content:attr(data-l);color:#64748b;font-size:12px;font-weight:600;text-align:left}",
      ".t811 tfoot td[colspan]{display:none}.f811 .btn{flex:1 1 40%}}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.813 · PREVIEW เต็มหน้าจอ (ไม่ใช้กรอบ Modal เดิม) — แถบเครื่องมือด้านบน PRINT / SAVE PDF / ปิด · เอกสาร A4 กึ่งกลาง ปรับขนาดการแสดงผลให้พอดีความกว้างจออัตโนมัติ (เฉพาะการแสดงผล ไม่ย่อ PDF)
   เนื้อหา = HTML เดียวกับ PRINT / SAVE PDF (Template เดิม) · ปิด = กลับหน้าเดิม (ไม่ล้างตัวกรอง / รายการที่เลือก) · ใช้ร่วมทุกจุดที่เรียก Preview เดิม ═══ */
function PV813(o) {
  ST813V(); let old = document.getElementById("pv813"); old && old.remove();
  let w = document.createElement("div"); w.id = "pv813"; w.className = "pv813"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true");
  w.innerHTML = `<div class="pv813-bar"><div class="pv813-t"><b>${i(o.title || "")}</b>${o.note ? `<span class="pv813-n">${i(o.note)}</span>` : ""}${o.warn ? `<span class="pv813-w">${i(o.warn)}</span>` : ""}</div>`
    + `<div class="pv813-b"><button type="button" class="btn pv813-pr" data-pv813="pr">PRINT</button>${o.commit ? '<button type="button" class="btn pv813-ok" data-pv813="ok">SAVE</button>' : ""}${o.save ? '<button type="button" class="btn pv813-sv" data-pv813="sv">SAVE PDF</button>' : ""}<button type="button" class="btn pv813-x" data-pv813="x">ปิด</button></div></div>`
    + `<div class="pv813-st"><div class="pv813-z"><div class="rcp795-doc radv788-doc pv813-doc">${o.html}</div></div></div>`;
  document.body.appendChild(w);
  let ov0 = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
  let st = w.querySelector(".pv813-st"), z = w.querySelector(".pv813-z");
  let fit = () => { let W = st.clientWidth - 16, s = Math.max(0.2, Math.min(1.25, W / 793.7)); z.style.zoom = String(Math.round(s * 1000) / 1000); };
  fit(); let ro = null; try { ro = new ResizeObserver(fit); ro.observe(st); } catch (e) { window.addEventListener("resize", fit); }
  let close = () => { if (!w.isConnected) return; try { ro ? ro.disconnect() : window.removeEventListener("resize", fit); } catch (e) {} document.removeEventListener("keydown", key, !0); w.remove(); document.documentElement.style.overflow = ov0; try { o.onClose && o.onClose(); } catch (e) {} };
  let key = (ev) => { ev.key === "Escape" && !document.body.classList.contains("rcp795-printing") && (ev.preventDefault(), ev.stopPropagation(), close()); };
  document.addEventListener("keydown", key, !0);
  w.querySelector('[data-pv813="x"]').onclick = close;
  let pb = w.querySelector('[data-pv813="pr"]'); pb.onclick = async () => { if (pb.disabled) return; pb.disabled = !0; try { await o.print(); } finally { pb.disabled = !1; } };   /* V.814 */
  let cb = w.querySelector('[data-pv813="ok"]'); cb && (cb.onclick = async () => { if (cb.disabled) return; cb.disabled = !0; try { await o.commit(); } finally { cb.disabled = !1; } });
  let sv = w.querySelector('[data-pv813="sv"]'); sv && (sv.onclick = async () => { if (sv.disabled) return; for (let j = 0; j < o.parts.length; j++) await o.save(o.parts[j], o.names[j], sv); });
  return { close, el: w };
}
function ST813V() {
  try {
    if (document.getElementById("st813v-r")) return;
    let s = document.createElement("style"); s.id = "st813v-r";
    s.textContent = [
      ".pv813{position:fixed;inset:0;z-index:3000;display:flex;flex-direction:column;background:#e9ecf1}",
      ".pv813-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:#0f2a4d;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}",
      ".pv813-t{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0;font-size:14px}.pv813-t b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60vw}",
      ".pv813-n{font-size:12px;font-weight:700;color:#fecaca}.pv813-w{font-size:12px;font-weight:700;background:#dc2626;color:#fff;border-radius:999px;padding:1px 10px}",
      ".pv813-b{display:flex;gap:8px;flex-wrap:wrap;margin-left:auto}.pv813-b .btn{min-width:92px;height:36px;min-height:36px;padding:0 14px;font-size:13.5px;font-weight:700;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;text-align:center}",
      ".btn.pv813-pr{background:#2563eb!important;border:1px solid #2563eb!important;color:#fff!important}.btn.pv813-sv{background:#16a34a!important;border:1px solid #16a34a!important;color:#fff!important}.btn.pv813-x{background:#fff!important;border:1px solid #fff!important;color:#0f2a4d!important}.pv813-b .btn:disabled{opacity:.6;cursor:wait}",
      ".pv813-st{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:8px}",
      ".pv813-z{width:210mm;margin:0 auto}.pv813-doc .rcp-pg{margin:0 auto 8px;box-shadow:0 1px 6px rgba(15,23,42,.18)}",
      "@media (max-width:640px){.pv813-bar{padding:6px 8px;gap:6px}.pv813-t{font-size:13px}.pv813-b{width:100%}.pv813-b .btn{flex:1 1 0;min-width:0;height:34px;min-height:34px;padding:0 4px;font-size:13px}.pv813-t b{max-width:100%}.pv813-st{padding:6px}}",
      "@media print{.pv813{display:none!important}}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.813 · PDF ส่วนรายละเอียดใต้ส่วนหัว : ตัวอักษร 8–9.6 pt · ตาราง / กรอบ กระชับ ~10–15% (ส่วนหัวคงเดิม 100% · ไม่ย่อทั้งหน้า) — ใช้ร่วม PREVIEW / PRINT / SAVE PDF ═══ */
function ST813() {
  try {
    if (document.getElementById("st813r-css")) return;
    let s = document.createElement("style"); s.id = "st813r-css";
    s.textContent = [
      ".rcp-pg .rcp-boxes{gap:3.5mm;margin-top:4.2mm}",
      ".rcp-pg .rcp-box{padding:3.8mm 3.4mm 2.5mm}.rcp-pg .rcp-tag{font-size:8.5pt;top:-2.4mm}",
      ".rcp-pg .rcp-kv{margin-top:1mm;font-size:8.8pt;line-height:1.3}.rcp-pg .rcp-boxes>.rcp-box:first-child .rcp-kv{font-size:8.4pt}.rcp-pg .rcp-addr{font-size:8.2pt;line-height:1.3}",
      ".rcp-pg .rcp-tb{margin-top:4.2mm}.rcp-pg .rcp-tb th{font-size:8.8pt;line-height:1.2;padding:1.9mm 1.6mm}",
      ".rcp-pg .rcp-tb td{font-size:8.3pt;line-height:1.35;padding:1.8mm 1.6mm}.rcp-pg .rcp-tb th,.rcp-pg .rcp-tb td{border-width:.5pt}",
      ".rcp-pg .rcp-tb colgroup col:nth-child(1){width:6%!important}.rcp-pg .rcp-tb colgroup col:nth-child(2){width:22%!important}.rcp-pg .rcp-tb colgroup col:nth-child(3){width:17%!important}.rcp-pg .rcp-tb colgroup col:nth-child(4){width:31%!important}.rcp-pg .rcp-tb colgroup col:nth-child(5){width:24%!important}",
      ".rcp-pg .rcp-tot td{font-size:9pt;font-weight:700}",
      ".rcp-pg .rcp-sum{gap:3.5mm;margin-top:4.2mm}.rcp-pg .rcp-pay{padding:3mm 3.4mm;font-size:8.3pt;line-height:1.5}",
      ".rcp-pg .rcp-amt{padding:0}.rcp-pg .rcp-a1{padding:2.1mm 3.4mm;font-size:8.8pt}.rcp-pg .rcp-a2{padding:2.6mm 3.4mm;font-size:9.6pt;font-weight:700}",
      ".rcp-pg .rcp-sign{gap:3.5mm;margin-top:4.2mm}.rcp-pg .rcp-sign .rcp-box{padding:3mm 3.4mm;font-size:8pt;min-height:35mm}.rcp-pg .rcp-st{font-size:8pt}.rcp-pg .rcp-for{font-size:8pt}",
      ".rcp-pg .rcp-sp{height:12.5mm}.rcp-pg .rcp-sp2{height:8.5mm}.rcp-pg .rcp-sc{margin:1mm 0 2.2mm}",
      /* V.870 : หัวเอกสาร 3 บรรทัด + แถบเขียว (ตรงกับ PDF V.869) */
      ".rcp-pg .rcp-tt{max-width:84mm}",
      ".rcp-pg .rcp-t1{font-size:13.5pt;line-height:1.2;border-bottom:0;padding-bottom:0;white-space:nowrap}",
      ".rcp-pg .rcp-t2{font-size:13.5pt;line-height:1.2;margin-top:.6mm;border-bottom:2.4pt solid #ef4444;padding-bottom:1mm;white-space:nowrap}",
      ".rcp-pg .rcp-t3{display:inline-block;margin-top:2.2mm;background:#12305f;color:#fff;font-weight:700;font-size:10pt;line-height:1.25;padding:.9mm 3mm;border-radius:1.2mm;white-space:nowrap}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.814 (RUN-818) · FINANCE → RECEIPT : ต่อลูกค้า RCP (SERVICE) + ADV (ADVANCE) — PREVIEW / SAVE / PRINT ทีเดียว · เอกสาร ADV ใช้ Template / Loader เดิมของ FINANCE — ADVANCE ═══ */
function FX814(docs) { let d = docs || []; return d.length === 1 && d[0].kind === "ADV" ? "RECEIPT_ADVANCE_" + d[0].receipt_no : "RECEIPT_" + d.map((z) => z.receipt_no).join("_"); }   /* ชื่อไฟล์ : RECEIPT_<RCP>[_<ADV>] · ADV อย่างเดียว = RECEIPT_ADVANCE_<ADV> */
var A814 = null;
async function AD814() {   /* V.814 : เอกสาร RECEIPT ADVANCE (ADV) = Template / Loader เดิมของ FINANCE — ADVANCE (charge-page · RF788 / RL788) */
  if (!A814) { let m = await import("./charge-page-BRQ6QVJY.js"); A814 = m; }
  try { A814.ST814 && A814.ST814(); } catch (e) {}
  ST814(); return A814;
}
function ST814() {
  try {
    if (document.getElementById("st814-css")) return;
    let s = document.createElement("style"); s.id = "st814-css";
    s.textContent = [
      ".pv813-doc .radv-pg{margin:0 auto 8px;box-shadow:0 1px 6px rgba(15,23,42,.18)}",
      "@media print{body.rcp795-printing .radv-pg{box-shadow:none;margin:0}}",
      ".rcp814-cap{margin:8px 0 4px;font-size:12.5px;font-weight:800;color:#0f2a4d}.rcp814-cap.rcp814-a{color:#9a3412}",
      ".adv814{display:block;margin-top:2px;font-size:12px;font-weight:700;color:#9a3412;white-space:nowrap}",
      ".btn.pv813-ok{background:#16a34a!important;border:1px solid #16a34a!important;color:#fff!important}",
      ".ask814{position:fixed;inset:0;z-index:3200;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}",
      ".ask814-b{background:#fff;border-radius:12px;max-width:560px;width:100%;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:14px;line-height:1.55;color:#0f172a}",
      ".ask814-f{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}.ask814-f .btn{min-width:120px}",
      ".h814{margin:16px 0 8px;font-size:14px;font-weight:800;color:#9a3412}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}

/* ═══ V.815 (RUN-820) · FINANCE → RECEIPT (รอรับชำระ) : UPLOAD EXCEL — Billing Note no. จาก APL Billing · CASE → Case (V.828 · RUN-832) · ตรวจซ้ำ 3 กรณี · ยึดไฟล์ล่าสุด
   อ่านหัวคอลัมน์จากชื่อจริง (ไม่ยึดตำแหน่ง) · ข้ามแถว TOTAL · Name CS / Status / Contact ห้ามนำเข้า · คอลัมน์อื่นที่ไม่มีฟิลด์รองรับ = ข้าม · ไม่สร้าง INVOICE
   ตรวจ (njacc_bn820_check · อ่านอย่างเดียว) → Preview → ยืนยัน → บันทึก (njacc_bn820_save · ธุรกรรมเดียว · เฉพาะค่าที่เปลี่ยน) · ค่าว่างไม่ลบค่าเดิม ═══ */
var BK820 = { namecs: "Name CS", status: "Status", contact: "Contact" };
function NH820(h) { return String(h == null ? "" : h).toLowerCase().replace(/[\s._\-\/()#:]+/g, ""); }
function TX820(v) { return v == null ? "" : String(v).replace(/ /g, " ").trim(); }
function DT820(d) { try { let p = (n) => String(n).padStart(2, "0"); d = new Date(d); return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds()); } catch (e) { return ""; } }
function UPB820(t) {   /* ปุ่ม UPLOAD EXCEL (สีส้ม) ต่อจากปุ่มคอลัมน์ */
  try {
    if (!t || !A()) return; let bar = t.querySelector("#rc-pending .fbar"); if (!bar || bar.querySelector("#rp-up820")) return; ST820();   /* V.828 : UPLOAD / ยืนยันบันทึก = SUPER_ADMIN เท่านั้น (Server ตรวจซ้ำ RUN-832) */
    let b = document.createElement("button"); b.type = "button"; b.className = "btn btn-sm up820"; b.id = "rp-up820"; b.textContent = "⬆ UPLOAD EXCEL"; b.title = "นำเข้าข้อมูลรอรับชำระจาก Excel .xlsx / .xls ทุกคอลัมน์ที่หน้ารายงานรองรับ · APL Billing → Billing Note no. · CASE → Case — เลือกได้หลายไฟล์ (SUPER_ADMIN)";
    let inp = document.createElement("input"); inp.type = "file"; inp.id = "rp-up820-f"; inp.multiple = !0; inp.hidden = !0;
    inp.accept = ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel";
    let colOf = () => [...bar.children].find((x) => x !== b && x.tagName === "BUTTON" && /คอลัมน์/.test(x.textContent));
    let place = () => { let c = colOf(), ref = c || bar.querySelector("#rp-xl734"); ref ? ref.after(b) : bar.appendChild(b); b.after(inp); return !!c; };
    if (!place()) { let mo = new MutationObserver(() => { colOf() && (place(), mo.disconnect()); }); mo.observe(bar, { childList: !0 }); setTimeout(() => mo.disconnect(), 2e4); }
    b.onclick = () => { if (b.disabled) return; inp.value = ""; inp.click(); };
    inp.onchange = () => { let fs = [...(inp.files || [])]; inp.value = ""; fs.length && UP820(t, fs, b); };
  } catch (e) { try { console.warn("UPB820", e); } catch (z) {} }
}
async function SH820(buf) {   /* SHA-256 ของไฟล์ (ตรวจไฟล์เดิมซ้ำ) */
  try { let h = await crypto.subtle.digest("SHA-256", buf); return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
  catch (e) { let a = new Uint8Array(buf), h1 = 2166136261, h2 = 0; for (let j = 0; j < a.length; j++) { h1 = Math.imul(h1 ^ a[j], 16777619) >>> 0; h2 = (h2 * 31 + a[j]) >>> 0; } return "fnv" + h1.toString(16) + h2.toString(16) + a.length; }
}
async function UP820(t, fs, btn) {   /* เลือกไฟล์ → อ่าน → ตรวจ Server → Preview */
  ST820(); let at0 = Date.now(), files = [], XL;
  btn && (btn.disabled = !0); let lb = btn && btn.textContent; btn && (btn.textContent = "กำลังอ่านไฟล์…");
  try {
    XL = await XLS820();
    for (let j = 0; j < fs.length; j++) {   /* ลำดับที่ระบบรับ = ลำดับไฟล์ที่เลือก / เวลารับจริง */
      let f = fs[j]; if (!/\.(xlsx|xls)$/i.test(f.name)) { files.push({ seq: j + 1, name: f.name, size: f.size, at: new Date(at0 + j).toISOString(), hash: "", rows: [], used: [], skipped: [], total: 0, err: "รองรับเฉพาะ .xlsx / .xls" }); continue; }
      files.push(await RD820(f, j + 1, new Date(Date.now()).toISOString(), XL)); files[j].raw = f;
    }
  } catch (e) { k("อ่านไฟล์ Excel ไม่สำเร็จ — " + (e && e.message || e), "err"); return; }
  finally { btn && (btn.disabled = !1, btn.textContent = lb); }
  await PV820(t, files);
}
/* ═══ V.818 (RUN-823) · UPLOAD EXCEL : นำเข้าทุกคอลัมน์ที่หน้ารายงาน (รอรับชำระ) รองรับ — Mapping ตามความหมายของคอลัมน์รายงาน (ไม่ใช่ชื่อฟิลด์ Database ตรงตัว)
   INVOICE ที่มีในระบบ = Billing Note no. เท่านั้น (RUN-820 เดิม · ไม่แตะยอด / ACCOUNTING) · INVOICE ที่ไม่มีในระบบ = รายการนำเข้าจาก Excel (njacc_rx823 · ไม่สร้าง INVOICE / RECEIPT)
   ตรวจซ้ำด้วย Invoice No. (ระบบ + รายการนำเข้าเดิม + ข้ามไฟล์ + ในไฟล์) · ยึดไฟล์ล่าสุดหลังยืนยัน · ช่องว่างไม่เขียนทับ · แสดงค่าเดิม → ค่าใหม่ · APL Billing ≠ CASE = ให้ผู้ใช้เลือก ═══ */
var MP823 = [   /* [หัว Excel (normalize), ฟิลด์, หัวข้อรายงาน, ชนิด] */
  [["date"], "doc_date", "Date", "date"],
  [["customername"], "customer_name", "ลูกค้า", "text"],
  [["companyinvoice"], "company_invoice", "บริษัท Invoice", "text"],
  [["customerjobno"], "customer_job_no", "Customer Job No.", "text"],
  [["dclinv", "dclinvoice"], "source_invoice_no", "Invoice No. * (คอลัมน์ Invoice ต้นทาง (Source))", "text"],
  [["houseblno", "housebl"], "house_bl_no", "House B/L No.", "text"],
  [["master", "masterbl", "masterblno"], "master_bl_no", "Master B/L No.", "text"],
  [["servicecharge"], "service_amount", "Service charge", "num"],
  [["advance"], "advance_amount", "Advance", "num"],
  [["vat7%", "vat", "vat7"], "vat_amount", "VAT 7%", "num"],
  [["amount"], "subtotal", "Amount", "num"],
  [["wht3%", "wht", "wht3"], "wht_amount", "WHT 3%", "num"],
  [["totalamout", "totalamount"], "net_payable", "Total Amount", "num"],
  [["case"], "case_no", "CASE", "text"]   /* V.828 (RUN-832) : Excel CASE → CASE เท่านั้น (ไม่ใช่ Billing Note no.) */
];
var NUMK823 = MP823.filter((m) => m[3] === "num").map((m) => m[1]), FLD823 = MP823.map((m) => m[1]);
function NUM823(v) { if (typeof v === "number") return isFinite(v) ? Math.round(v * 100) / 100 : NaN; let s = TX820(v).replace(/[,\s฿]/g, ""); if (!s || s === "-") return null; let ng = /^\(.*\)$/.test(s); s = s.replace(/[()]/g, ""); if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN; let n = Math.round(Number(s) * 100) / 100; return ng ? -n : n; }
function DT823(raw, txt, XL) {   /* → yyyy-mm-dd · ปี พ.ศ. = ลบ 543 · อ่านไม่ได้ = null */
  let p = (n) => String(n).padStart(2, "0"), ok = (y, m, d) => { y > 2400 && (y -= 543); let x = new Date(Date.UTC(y, m - 1, d)); return y > 1900 && x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? y + "-" + p(m) + "-" + p(d) : null; };
  if (typeof raw === "number" && raw > 20000 && raw < 80000) { try { let c = XL.SSF.parse_date_code(raw); if (c) return ok(c.y, c.m, c.d); } catch (e) {} }
  let s = TX820(txt != null && txt !== "" ? txt : raw), m;
  if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/))) return ok(+m[3], +m[2], +m[1]);
  if ((m = s.match(/^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/))) return ok(+m[1], +m[2], +m[3]);
  return null;
}
function RV823(d) {   /* กติกาเดียวกับ njacc_rx823_rv (Server ตรวจซ้ำ) */
  let n = (k) => d[k] == null || Number.isNaN(d[k]);
  if (!TX820(d.customer_name)) return "ไม่มีชื่อลูกค้า";
  if (NUMK823.some(n)) return "ยอดเงินไม่ครบ (Service / Advance / VAT / Amount / WHT / Total)";
  if (Math.abs(d.service_amount + d.advance_amount + d.vat_amount - d.subtotal) > 0.01) return "Service + Advance + VAT ไม่เท่ากับ Amount";
  if (Math.abs(d.subtotal - d.wht_amount - d.net_payable) > 0.01) return "Amount − WHT ไม่เท่ากับ Total Amount";
  return "";
}
async function RD820(f, seq, at, XL) {   /* อ่านไฟล์ → แถว (หัวคอลัมน์ตามชื่อจริง · Mapping ตามคอลัมน์รายงาน) */
  let buf = await f.arrayBuffer(), hash = await SH820(buf), o = { seq, name: f.name, size: f.size, at, hash, sheet: "", rows: [], used: [], skipped: [], total: 0, blank: 0, err: "" };
  let wb; try { wb = XL.read(new Uint8Array(buf), { type: "array", cellDates: !1, cellNF: !0, cellText: !0 }); } catch (e) { o.err = "อ่านไฟล์ไม่ได้ (ไม่ใช่ Excel .xlsx / .xls)"; return o; }
  for (let sn of wb.SheetNames || []) {
    let ws = wb.Sheets[sn], A = XL.utils.sheet_to_json(ws, { header: 1, raw: !1, defval: "", blankrows: !0 }), W = XL.utils.sheet_to_json(ws, { header: 1, raw: !0, defval: "", blankrows: !0 }), hi = -1;
    let r0 = 0; try { r0 = XL.utils.decode_range(ws["!ref"]).s.r; } catch (e) {}
    for (let j = 0; j < Math.min(A.length, 40); j++) if ((A[j] || []).some((c) => NH820(c) === "invoiceno")) { hi = j; break; }
    if (hi < 0) continue;
    let H = A[hi].map((c) => TX820(c)), ix = { inv: -1, apl: -1, cs: -1 }, fx = {};
    H.forEach((h, j) => { let n = NH820(h); if (!h) return;
      if (n === "invoiceno" && ix.inv < 0) { ix.inv = j; o.used.push(h + " → INVOICE NJ (คอลัมน์ Invoice No. · จับคู่ / ตรวจซ้ำ)"); return; }
      if (n === "aplbilling" && ix.apl < 0) { ix.apl = j; o.used.push(h + " → Billing Note no."); return; }
      if (n === "billingnoteno") { o.skipped.push(h + " (ไม่อยู่ใน Mapping — Billing Note no. รับจาก APL Billing เท่านั้น)"); return; }   /* V.828 */
      if (BK820[n]) { o.skipped.push(h + " (ห้ามนำเข้า)"); return; }
      let m = MP823.find((z) => z[0].includes(n));
      if (m && fx[m[1]] == null) { fx[m[1]] = j; o.used.push(h + " → " + m[2]); return; }
      o.skipped.push(h + (m ? " (ซ้ำ — ใช้คอลัมน์แรก)" : " (ไม่มีคอลัมน์ในหน้ารายงาน)")); });
    o.sheet = sn;
    for (let j = hi + 1; j < A.length; j++) {
      let r = A[j] || [], w = W[j] || [];
      if (!r.some((c) => TX820(c))) { o.blank++; continue; }
      if (r.some((c) => TX820(c).toUpperCase() === "TOTAL")) { o.total++; continue; }
      let inv = TX820(r[ix.inv]), apl = ix.apl >= 0 ? TX820(r[ix.apl]) : "", rn = r0 + j + 1;
      if (!inv) { o.rows.push({ seq, r: rn, inv: "", key: "", apl, cs: fx.case_no != null ? TX820(r[fx.case_no]) : "", v: "", bad: "ไม่มี Invoice No." }); continue; }
      let d = {}, warn = [];
      MP823.forEach((m) => { let c = fx[m[1]]; if (c == null) return; let t = TX820(r[c]);
        if (m[3] === "num") { let x = NUM823(w[c] !== "" ? w[c] : t); if (Number.isNaN(x)) { warn.push(m[2] + " ไม่ใช่ตัวเลข (" + t + ")"); d[m[1]] = null; } else if (x != null) d[m[1]] = x; }
        else if (m[3] === "date") { if (t) { let x = DT823(w[c], t, XL); x ? (d[m[1]] = x) : warn.push(m[2] + " อ่านวันที่ไม่ได้ (" + t + ")"); } }
        else if (t) d[m[1]] = t.slice(0, 300); });
      let x = { seq, r: rn, inv, key: inv.toUpperCase(), apl, cs: d.case_no || "", v: apl, cf: !1, d, warn };   /* V.828 (RUN-832) : Billing Note no. = APL Billing เท่านั้น · CASE = d.case_no (แยกกัน 100%) */
      o.rows.push(x);
    }
    return o;
  }
  o.err = "ไม่พบหัวคอลัมน์ Invoice No."; return o;
}
function EQ823(k, a, b) {   /* ค่าเดิม (Server) เทียบค่าใหม่ */
  if (a == null || a === "") return b == null || b === "";
  if (b == null || b === "") return !1;
  if (NUMK823.includes(k)) return Math.abs(Number(a) - Number(b)) < 0.005;
  return String(a).trim() === String(b).trim();
}
function LB823(k) { let m = MP823.find((z) => z[1] === k); return m ? m[2] : k === "billing_note" ? "Billing Note no." : k; }
function FV823(k, v) { return v == null || v === "" ? "-" : NUMK823.includes(k) ? Number(v).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : k === "doc_date" ? String(v).slice(0, 10).split("-").reverse().join("/") : String(v); }
function MG820(files, found, prior, pick, imported, rx) {   /* รวมทุกไฟล์ : ยึดไฟล์ที่ระบบรับล่าสุด (ทีละฟิลด์ · ช่องว่างไม่ทับ) · ตรวจซ้ำ ระบบ / รายการนำเข้าเดิม / ข้ามไฟล์ / ในไฟล์ */
  let M = new Map(), out = [], bad = [];
  files.forEach((f) => f.rows.forEach((x) => { if (!x.key) { bad.push(Object.assign({ st: "ERR", why: x.bad, file: f }, x)); return; } let g = M.get(x.key); g || M.set(x.key, (g = { key: x.key, occ: [] })); g.occ.push(Object.assign({ file: f }, x)); }));
  let ph = new Set(prior.map((p) => p.file_hash)), F = new Map(), IM = new Map();
  found.forEach((z) => { let a = F.get(z.key) || []; a.push(z); F.set(z.key, a); });
  (imported || []).forEach((z) => IM.set(z.key, z));
  let sg = (o) => JSON.stringify([o.cf ? "\u0001" + o.apl + "\u0002" + o.cs : o.v, FLD823.map((k) => (o.d || {})[k] == null ? "" : String(o.d[k]))]);
  M.forEach((g) => {
    let occ = g.occ.slice().sort((a, b) => b.seq - a.seq || b.r - a.r), seqs = [...new Set(occ.map((o) => o.seq))], inF = [], cfIn = !1;
    seqs.forEach((s) => { let a = occ.filter((o) => o.seq === s); if (a.length > 1) { inF.push(s); new Set(a.map(sg)).size > 1 && (cfIn = !0); } });
    let ch = occ.find((o) => o.v || o.cf) || occ[0], fz = F.get(g.key) || [], fi = fz[0], sel = pick.get(g.key), v = ch.cf ? (sel === "apl" ? ch.apl : sel === "cs" ? ch.cs : "") : ch.v;
    let d = {}; FLD823.forEach((k) => { let o = occ.find((z) => z.d && z.d[k] != null && z.d[k] !== ""); o && (d[k] = o.d[k]); });   /* ไฟล์ล่าสุดที่มีค่า */
    let warn = [...new Set(occ[0].warn || [])];
    let row = { key: g.key, inv: ch.inv, seq: occ[0].seq, r: occ[0].r, file: occ[0].file, apl: ch.apl, cs: ch.cs, cf: ch.cf, v, d, warn, n: occ.length, files: seqs.slice().sort((a, b) => a - b), inFile: inF.length > 0, cross: seqs.length > 1,
      prior: occ.some((o) => ph.has(o.file.hash)), id: fi && fi.invoice_id, ino: fi && fi.invoice_no, cur: fi ? fi.current : null, curFile: fi && fi.current_file, sys: fi && fi.sys, imp: !fi, ex: !fi ? IM.get(g.key) || null : null, diff: [] };
    if (fz.length > 1) { row.st = "ERR"; row.why = "Invoice No. ตรงกับหลาย INVOICE ในระบบ"; }
    else if (cfIn) { row.st = "ERR"; row.why = "INVOICE ซ้ำในไฟล์เดียวกัน ข้อมูลขัดแย้ง — กรุณาตรวจไฟล์"; }
    else if (ch.cf && !sel) { row.st = "ERR"; row.why = "APL Billing ≠ CASE — กรุณาเลือกค่าที่ใช้"; row.need = !0; }
    else if (fi) {   /* INVOICE ในระบบ : อัปเดตเฉพาะ Billing Note no. (จาก APL Billing) และ CASE (จาก CASE) แยกกัน · ยอด / คอลัมน์อื่น = ข้อมูลจาก ACCOUNTING เดิม · V.828 (RUN-832) */
      let cs = d.case_no || "", cc = fi.case_cur == null ? null : fi.case_cur, cd = cc != null ? cc : fi.job_case || null;   /* CASE ที่แสดงอยู่ = CASE จาก UPLOAD (FINANCE) หรือ Case ของ JOB */
      let bn = !v ? 0 : row.cur == null ? 1 : row.cur === v ? 0 : 2, cn = !cs ? 0 : cd == null ? 1 : cd === cs ? 0 : 2;
      row.ccur = cd; row.cold = cc; row.bnS = bn > 0; row.csS = cn > 0;
      bn === 2 && row.diff.push(["billing_note", row.cur, v]); cn === 2 && row.diff.push(["case_no", cd, cs]);
      if (!bn && !cn) { row.st = "SAME"; row.why = !v && !cs ? (row.cur || cd ? "ค่าว่างในไฟล์ — คงค่าเดิม (ไม่ลบ)" : "INVOICE ในระบบ · ไม่มีค่า APL Billing / CASE") : "ข้อมูลซ้ำ ไม่เปลี่ยนแปลง"; }
      else if (bn === 2 || cn === 2) { row.st = "CHG"; row.why = "ข้อมูลซ้ำ มีการเปลี่ยนแปลง"; }
      else { row.st = "NEW"; row.why = "INVOICE ในระบบ · " + [bn ? "Billing Note no. ใหม่" : "", cn ? "CASE ใหม่" : ""].filter(Boolean).join(" · "); }
    } else if (!rx) { row.st = "ERR"; row.why = "ไม่พบ INVOICE ในระบบ — ระบบฐานข้อมูลยังไม่พร้อมนำเข้า (ต้องรัน RUN-823)"; }
    else {   /* ไม่มี INVOICE ในระบบ = รายการนำเข้าจาก Excel */
      let ex = row.ex, nv = Object.assign({}, d); v && (nv.billing_note = v);
      row.rv = RV823(Object.assign({}, ex ? Object.fromEntries(FLD823.map((k) => [k, ex[k] == null ? null : NUMK823.includes(k) ? Number(ex[k]) : ex[k]])) : {}, nv));
      if (!ex) { row.st = "IMP"; row.why = "เพิ่มใหม่ — รายการนำเข้าจาก Excel (ไม่สร้าง INVOICE)"; }
      else {
        FLD823.concat(["billing_note"]).forEach((k) => { if (nv[k] == null || nv[k] === "") return; EQ823(k, ex[k], nv[k]) || row.diff.push([k, ex[k], nv[k]]); });
        if (row.diff.length) { row.st = "CHG"; row.why = "ข้อมูลซ้ำ (รายการนำเข้าเดิม) มีการเปลี่ยนแปลง " + row.diff.length + " ช่อง"; } else { row.st = "SAME"; row.why = "ข้อมูลซ้ำ (รายการนำเข้าเดิม) ไม่เปลี่ยนแปลง"; }
      }
    }
    row.dup = !!fi || row.cur != null || !!row.ex || row.cross || row.inFile || row.prior;   /* V.828 : INVOICE ที่มีอยู่แล้ว (ในระบบ / นำเข้าเดิม) = ซ้ำ → เตือนก่อนบันทึก */
    out.push(row);
  });
  return out.concat(bad);
}
async function CK820(files) {   /* ตรวจที่ Server (อ่านอย่างเดียว · แบ่งชุด) */
  let keys = [...new Set(files.flatMap((f) => f.rows.map((x) => x.key)).filter(Boolean))], found = [], prior = [], imported = [], rx = !0;
  let hs = files.map((f) => f.hash).filter(Boolean);
  for (let j = 0; j < Math.max(1, keys.length); j += 5000) {
    let r = await V("njacc_bn820_check", { p: { invoice_nos: keys.slice(j, j + 5000), hashes: j ? [] : hs } });
    j || (prior = r && r.prior || []); found = found.concat(r && r.found || []);
    Array.isArray(r && r.imported) ? (imported = imported.concat(r.imported)) : (rx = !1);   /* ไม่มี imported = DB ยังไม่รัน RUN-823 */
  }
  return { found, prior, imported, rx };
}
function RE820(e) {
  let m = String(e && e.message || e || "");
  if (/NJACC_BN820_CHANGED/.test(m)) return "มีผู้ใช้อื่นบันทึกข้อมูลรายการเดียวกันระหว่างตรวจ — ระบบตรวจใหม่แล้ว กรุณาตรวจสอบและยืนยันอีกครั้ง (ยังไม่ได้บันทึก)";
  if (/NJACC_BN820_INVALID/.test(m)) return "มีรายการที่บันทึกไม่ได้ — " + m.replace(/^.*NJACC_BN820_INVALID:\s*/, "").slice(0, 300);
  if (/NJACC_(MODULE_)?FORBIDDEN/.test(m)) return "ไม่มีสิทธิ์";
  if (/njacc_bn820|njacc_rx823|PGRST202|schema cache/i.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-820 / RUN-823)";
  return m;
}
async function PV820(t, files) {   /* หน้าต่าง Preview */
  ST823(); ST829();
  let body = document.createElement("div"), foot = document.createElement("div"), st = { ck: null, rows: [], pick: new Map(), f: "ALL", busy: !1, req: "bn820-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)), done: !1 };
  body.className = "up820-m"; foot.className = "up820-foot";
  foot.innerHTML = '<button type="button" class="btn btn-o" data-close>ยกเลิก</button><button type="button" class="btn btn-o" id="up820-xl">EXPORT EXCEL รายการซ้ำ / ผิดพลาด</button><button type="button" class="btn btn-o" id="up820-dup">ดูรายการซ้ำ</button><button type="button" class="btn up820-ok" id="up820-ok" disabled>ยืนยันใช้ไฟล์ล่าสุด</button>';
  Q({ title: "UPLOAD EXCEL — ตรวจสอบก่อนบันทึก (รอรับชำระ)", body, footer: foot, fullscreen: !0, wide: !0 });
  body.innerHTML = '<div class="load-row"><div class="spin"></div><div class="mt-1">กำลังตรวจข้อมูลกับระบบ…</div></div>';
  let q = (s) => body.querySelector(s) || foot.querySelector(s), ok = q("#up820-ok");
  let L = { NEW: "ค่าใหม่ (INVOICE ในระบบ)", IMP: "เพิ่มใหม่ (นำเข้า Excel)", SAME: "ข้อมูลซ้ำ ไม่เปลี่ยนแปลง", CHG: "ข้อมูลซ้ำ มีการเปลี่ยนแปลง", ERR: "ข้อมูลผิดพลาด" };
  let cnt = () => { let R = st.rows, c = (fn) => R.filter(fn).length; return { all: R.length, okk: c((r) => r.st !== "ERR"), nw: c((r) => r.st === "NEW"), imp: c((r) => r.st === "IMP"), dup: c((r) => r.dup && r.key), chg: c((r) => r.st === "CHG"), same: c((r) => r.st === "SAME"),
    sys: c((r) => r.key && !r.imp && r.st !== "ERR"), rv: c((r) => r.imp && r.st !== "ERR" && r.rv), err: c((r) => r.st === "ERR"), need: c((r) => r.need), cross: c((r) => r.cross), inF: c((r) => r.inFile), save: c((r) => r.st === "NEW" || r.st === "IMP" || r.st === "CHG") }; };
  let flt = (f) => st.rows.filter((r) => f === "ALL" || (f === "DUP" ? r.dup && r.key : f === "OK" ? r.st !== "ERR" : f === "SYS" ? r.key && !r.imp && r.st !== "ERR" : f === "REV" ? r.imp && r.st !== "ERR" && r.rv : r.st === f));
  let am = (r) => { let d = r.imp ? Object.assign({}, r.ex || {}, Object.fromEntries(Object.entries(r.d || {}).filter((z) => z[1] != null && z[1] !== ""))) : r.d || {}; return d; };
  let draw = () => {
    let C = cnt(), fl = flt(st.f), show = fl.slice(0, 300);
    body.innerHTML = `<div class="up820-files"><table class="tbl up820-t"><thead><tr><th>ลำดับรับ</th><th>ชื่อไฟล์</th><th>วันที่ / เวลาที่ระบบรับ</th><th>Sheet</th><th class="r">แถว INVOICE</th><th>คอลัมน์ที่นำเข้าได้ (หัว Excel → คอลัมน์รายงาน)</th><th>คอลัมน์ที่ข้าม</th><th>สถานะไฟล์</th></tr></thead><tbody>`
      + files.map((f) => { let pr = (st.ck ? st.ck.prior : []).filter((p) => p.file_hash && p.file_hash === f.hash), nd = st.rows.filter((r) => r.key && r.files.includes(f.seq) && r.dup).length;
          return `<tr><td class="center" data-l="ลำดับรับ">${f.seq}</td><td data-l="ชื่อไฟล์"><b>${i(f.name)}</b></td><td class="nowrap" data-l="เวลาที่ระบบรับ">${DT820(f.at)}</td><td data-l="Sheet">${i(f.sheet || "-")}</td><td class="r" data-l="แถว INVOICE">${f.rows.length.toLocaleString("th-TH")}${f.total ? ` <small>(ข้าม TOTAL ${f.total})</small>` : ""}</td>`
            + `<td data-l="คอลัมน์ที่นำเข้าได้"><small class="u823-ok">${i(f.used.join(" · ") || "-")}</small></td><td data-l="คอลัมน์ที่ข้าม"><small>${i(f.skipped.join(" · ") || "-")}</small></td>`
            + `<td data-l="สถานะไฟล์">${f.err ? `<span class="up820-e">${i(f.err)}</span>` : pr.length ? `<span class="up820-w">⚠️ เคยอัปโหลดแล้ว : ${pr.map((p) => i(p.file_name) + " · " + DT820(p.uploaded_at) + (p.uploaded_by_name ? " · " + i(p.uploaded_by_name) : "")).join(" / ")} · INVOICE ซ้ำ ${nd.toLocaleString("th-TH")}</span>` : nd ? `<span class="up820-w">INVOICE ซ้ำ ${nd.toLocaleString("th-TH")}</span>` : "ไฟล์ใหม่"}</td></tr>`; }).join("")
      + `</tbody></table></div>`
      + `<div class="up820-sum">${[["ALL", "รายการทั้งหมด", C.all], ["OK", "INVOICE ที่นำเข้าได้", C.okk], ["DUP", "INVOICE ซ้ำ", C.dup], ["IMP", "INVOICE เพิ่มใหม่", C.imp], ["SYS", "INVOICE ในระบบ (Billing Note / CASE)", C.sys], ["CHG", "ข้อมูลเปลี่ยน", C.chg], ["SAME", "ไม่เปลี่ยน", C.same], ["REV", "รอตรวจสอบ (ยอดไม่ครบ)", C.rv], ["ERR", "ผิดพลาด", C.err]]
          .map((z) => `<button type="button" class="up820-c${st.f === z[0] ? " on" : ""}${z[0] === "ERR" && z[2] ? " u823-bad" : ""}" data-f820="${z[0]}"><span>${z[1]}</span><b>${z[2].toLocaleString("th-TH")}</b></button>`).join("")}</div>`
      + `<div class="up820-note">ซ้ำข้ามไฟล์ ${C.cross.toLocaleString("th-TH")} · ซ้ำในไฟล์เดียวกัน ${C.inF.toLocaleString("th-TH")} · ยึดข้อมูลจากไฟล์ที่ระบบรับล่าสุด (ทีละช่อง · ช่องว่างไม่เขียนทับ) · <b>APL Billing → Billing Note no. · CASE → Case (แยกกัน ไม่รวม / ไม่สลับ)</b> · INVOICE ที่มีในระบบ = อัปเดตเฉพาะ Billing Note no. และ CASE · INVOICE ที่ไม่มีในระบบ = เพิ่มเป็นรายการนำเข้าจาก Excel ในแถบรอรับชำระ (ไม่สร้าง INVOICE / ไม่ออกเลข RECEIPT / ออกใบเสร็จไม่ได้) · ไม่นำเข้า Status / Name CS / Contact</div>`
      + AN828(st.rows)   /* V.828 : ข้อสังเกต Billing Note no. ซ้ำผิดปกติ (ไม่ตัดข้อมูล) */
      + (C.need ? `<div class="up820-e">มี ${C.need.toLocaleString("th-TH")} รายการที่ APL Billing ≠ CASE — กรุณาเลือกค่าที่ใช้ก่อนบันทึก (ตัวกรอง "ผิดพลาด")</div>` : "")
      + `<div class="tbl-wrap up820-w2"><table class="tbl up820-t up820-r"><thead><tr><th>#</th><th>INVOICE NJ</th><th>DATE</th><th>ลูกค้า</th><th>บริษัท INVOICE</th><th>Invoice No. *</th><th class="r">SERVICE CHARGE</th><th class="r">ADVANCE</th><th class="r">VAT 7%</th><th class="r">AMOUNT</th><th class="r">WHT 3%</th><th class="r">TOTAL AMOUNT</th><th>Billing Note no. (APL Billing)</th><th>CASE</th><th>ค่าเดิม → ค่าใหม่</th><th>ไฟล์ (ลำดับ) · แถว</th><th>ผลการตรวจสอบ</th></tr></thead><tbody>`
      + (show.length ? show.map((r, j) => { let d = am(r), mn = (k) => `<td class="r" data-l="${LB823(k)}">${d[k] == null || d[k] === "" ? "-" : FV823(k, d[k])}</td>`, sv = (k) => (r.imp && d[k] != null && d[k] !== "" ? i(FV823(k, d[k])) : "-");   /* V.828 (RUN-832) : ลำดับตามสเปก — INVOICE NJ · DATE · ลูกค้า · บริษัท INVOICE · ยอด · Billing Note no. · CASE · ผลการตรวจสอบ */
          return `<tr class="s820-${r.st}"><td class="center" data-l="#">${j + 1}</td><td class="nowrap" data-l="INVOICE NJ"><b>${i(r.ino || r.inv || "-")}</b>${r.key ? `<div><small class="b823s ${r.imp ? "b823s-x" : "b823s-s"}">${r.imp ? "นำเข้า Excel" : "INVOICE ในระบบ"}</small></div>` : ""}</td>`
          + `<td class="nowrap" data-l="DATE">${sv("doc_date")}</td><td data-l="ลูกค้า">${r.imp ? i(d.customer_name || "-") : "(INVOICE ในระบบ)"}</td><td data-l="บริษัท INVOICE">${sv("company_invoice")}</td><td data-l="Invoice No. *">${sv("source_invoice_no")}</td>`
          + (r.imp ? NUMK823.map(mn).join("") : `<td colspan="6" class="t-3 center" data-l="ยอด"><small>ยอดตาม INVOICE ในระบบ (ไม่เปลี่ยน)</small></td>`)
          + `<td data-l="Billing Note no. (APL Billing)"><b>${i(r.v || "-")}</b></td><td data-l="CASE"><b>${i(r.cs || "-")}</b></td>`
          + `<td data-l="ค่าเดิม → ค่าใหม่">${r.diff.length ? r.diff.map((z) => `<div class="u823-df"><small>${i(LB823(z[0]))} :</small> <s>${i(FV823(z[0], z[1]))}</s> → <b>${i(FV823(z[0], z[2]))}</b></div>`).join("") : r.imp ? (r.ex ? '<small class="t-3">เหมือนเดิม</small>' : '<small class="t-3">-</small>') : `<small>Billing Note : ${i(r.cur == null ? "-" : r.cur)}${r.sys ? ` (BILLING : ${i(r.sys)})` : ""} · CASE : ${i(r.ccur == null ? "-" : r.ccur)}</small>`}</td>`
          + `<td data-l="ไฟล์ · แถว"><small>${i(r.file ? r.file.name : "-")} (${r.seq || "-"}) · แถว ${r.r || "-"}${r.cross ? " · พบในไฟล์ " + r.files.join(", ") : ""}${r.inFile ? " · ซ้ำในไฟล์" : ""}</small></td>`
          + `<td data-l="ผลการตรวจสอบ"><span class="b820 b820-${r.st === "IMP" ? "NEW" : r.st}">${L[r.st]}</span><small class="t-3"> ${i(r.why || "")}</small>${r.imp && r.st !== "ERR" && r.rv ? `<div><span class="b823r">รอตรวจสอบ</span> <small>${i(r.rv)}</small></div>` : ""}${(r.warn || []).length ? `<div><small class="up820-w">${i(r.warn.join(" · "))}</small></div>` : ""}</td></tr>`; }).join("")
        : '<tr><td colspan="17" class="empty">ไม่มีรายการ</td></tr>') + `</tbody></table></div>`
      + (fl.length > show.length ? `<div class="up820-note">แสดง ${show.length.toLocaleString("th-TH")} จาก ${fl.length.toLocaleString("th-TH")} รายการ — ดูทั้งหมดได้จาก EXPORT EXCEL</div>` : "");
    body.querySelectorAll("[data-f820]").forEach((b) => { b.onclick = () => { st.f = b.dataset.f820; draw(); }; });
    body.querySelectorAll("[data-p820]").forEach((x) => { x.onchange = () => { st.pick.set(x.dataset.p820, x.value); recalc(); }; });
    if (st.rcEl && !st.job) body.prepend(st.rcEl); if (st.pgEl) body.prepend(st.pgEl);   /* V.823 : คงแถบสถานะการบันทึกเมื่อวาดใหม่ */
    ok.disabled = st.busy || st.done || !files.some((f) => !f.err);
  };
  let recalc = () => { st.rows = MG820(files.filter((f) => !f.err), st.ck.found, st.ck.prior, st.pick, st.ck.imported, st.ck.rx); draw(); };
  let load = async () => { try { st.ck = await CK820(files.filter((f) => !f.err)); recalc(); } catch (e) { body.innerHTML = `<div class="up820-e">${i(RE820(e))}</div>`; } };
  q("#up820-dup").onclick = () => { if (!st.ck) return; st.f = "DUP"; draw(); };
  q("#up820-xl").onclick = async (ev) => {
    let b = ev.currentTarget; if (b.disabled || !st.ck) return; b.disabled = !0;
    try { let rows = st.rows.filter((r) => (r.dup && r.key) || r.st === "ERR" || (r.imp && r.rv));
      let fn = await XW734("FINANCE_RECEIPT_UPLOAD_CHECK", [["INVOICE NJ", (r) => r.inv], ["DATE", (r) => (r.imp ? am(r).doc_date : null), "date"], ["บริษัท INVOICE", (r) => (r.imp ? am(r).company_invoice : null)], ["Invoice No. *", (r) => (r.d || {}).source_invoice_no], ["แหล่งข้อมูล", (r) => (r.key ? (r.imp ? "นำเข้า Excel" : "INVOICE ในระบบ") : "")], ["ไฟล์", (r) => r.file && r.file.name], ["ลำดับไฟล์", (r) => r.seq, "int"], ["แถว", (r) => r.r, "int"],
        ["ลูกค้า", (r) => am(r).customer_name], ["Service charge", (r) => am(r).service_amount, "num"], ["Advance", (r) => am(r).advance_amount, "num"], ["VAT 7%", (r) => am(r).vat_amount, "num"], ["Amount", (r) => am(r).subtotal, "num"], ["WHT 3%", (r) => am(r).wht_amount, "num"], ["Total Amount", (r) => am(r).net_payable, "num"],
        ["APL Billing → Billing Note no.", (r) => r.v], ["CASE → Case", (r) => r.cs], ["ค่าเดิม (Billing Note)", (r) => r.cur], ["Billing Note (BILLING จริง)", (r) => r.sys], ["ค่าเดิม (CASE)", (r) => r.ccur],
        ["ค่าเดิม → ค่าใหม่", (r) => (r.diff || []).map((z) => LB823(z[0]) + " : " + FV823(z[0], z[1]) + " → " + FV823(z[0], z[2])).join(" | ")], ["สถานะ", (r) => L[r.st]], ["รายละเอียด", (r) => r.why], ["รอตรวจสอบ", (r) => r.rv || ""],
        ["ซ้ำข้ามไฟล์", (r) => (r.cross ? "ใช่ (" + r.files.join(", ") + ")" : "")], ["ซ้ำในไฟล์", (r) => (r.inFile ? "ใช่" : "")]], rows);
      k("ส่งออก Excel " + rows.length.toLocaleString("th-TH") + " รายการแล้ว (" + fn + ")", "ok"); }
    catch (e) { k("ส่งออก Excel ไม่สำเร็จ — " + (e && e.message || e), "err"); } finally { b.disabled = !1; }
  };
  ok.onclick = async () => {
    if (st.busy || st.done || !st.ck) return; let C = cnt();
    if (st.job && st.q828) { await SV828(); return; }   /* V.823 : ดำเนินการต่อ (เฉพาะ BATCH ที่ยังไม่สำเร็จ) */
    if (C.need) { st.f = "ERR"; draw(); k("กรุณาเลือกค่า APL Billing / CASE ที่ไม่ตรงกันก่อนบันทึก (" + C.need + " รายการ)", "err"); return; }
    if (!C.save) { k("ไม่มีรายการที่ต้องบันทึก — ข้อมูลเหมือนเดิมทั้งหมด", "ok"); return; }
    let a = await AK820(files, C); if (a === "dup") { st.f = "DUP"; draw(); return; } if (a !== "ok") return;
    let items = st.rows.filter((r) => !r.imp && (r.st === "NEW" || r.st === "CHG") && r.id && r.v && r.bnS).map((r) => ({ invoice_id: r.id, invoice_no: r.ino, value: r.v, old: r.cur, file_seq: r.seq }));
    let cases = st.rows.filter((r) => !r.imp && (r.st === "NEW" || r.st === "CHG") && r.id && r.csS && r.d && r.d.case_no).map((r) => ({ invoice_id: r.id, invoice_no: r.ino, value: r.d.case_no, old: r.cold, file_seq: r.seq }));   /* V.828 (RUN-832) */
    let imports = st.rows.filter((r) => r.imp && (r.st === "IMP" || r.st === "CHG")).map((r) => Object.assign({ invoice_no: r.inv, ver: r.ex ? r.ex.ver : null, file_seq: r.seq, row_no: r.r, billing_note: r.v || null }, r.d));
    let fz = files.filter((f) => !f.err).map((f) => ({ seq: f.seq, name: f.name, hash: f.hash, size: f.size, sheet: f.sheet, received_at: f.at, columns_used: f.used, columns_skipped: f.skipped,
      stats: { rows: f.rows.length, total_rows_skipped: f.total, new: st.rows.filter((r) => r.seq === f.seq && r.st === "NEW").length, imported_new: st.rows.filter((r) => r.seq === f.seq && r.st === "IMP").length, changed: st.rows.filter((r) => r.seq === f.seq && r.st === "CHG").length,
               unchanged: st.rows.filter((r) => r.seq === f.seq && r.st === "SAME").length, review: st.rows.filter((r) => r.seq === f.seq && r.imp && r.rv && r.st !== "ERR").length, errors: st.rows.filter((r) => r.seq === f.seq && r.st === "ERR").length } }));
    st.busy = !0; ok.disabled = !0; ok.textContent = "กำลังเริ่มบันทึก…";
    try {   /* V.823 (RUN-828) : เริ่ม Import (Import ID + ประวัติไฟล์ · ยังไม่บันทึกรายการ) → บันทึกทีละ BATCH */
      st.job = await V("njacc_rx828_begin", { p: { request_id: st.req, files: fz, total_items: items.length + cases.length, total_imports: imports.length } });
      if (!st.job || !st.job.job_id) throw new Error("NJACC_RX828_NO_JOB");
    } catch (e) {
      st.busy = !1; ok.disabled = !1; ok.textContent = "ยืนยันใช้ไฟล์ล่าสุด";
      st.job = null; if (/njacc_rx828|PGRST202|Could not find the function|NJACC_RX828_NO_JOB/i.test(String(e && e.message || e))) { k("ระบบฐานข้อมูลยังไม่พร้อมบันทึกแบบ BATCH (ต้องรัน RUN-828) — ยังไม่ได้บันทึก", "err"); return; }
      k("เริ่มบันทึกไม่สำเร็จ — " + RE820(e), "err"); return;
    }
    let units = items.map((o) => ({ i: o })).concat(cases.map((o) => ({ c: o })), imports.map((o) => ({ m: o })));
    st.same828 = C.same;   /* V.828 : รายการซ้ำที่ไม่เปลี่ยน = ข้าม (ไม่ส่งบันทึก) */
    st.sz828 = 500; st.seq828 = 0; st.q828 = [];
    for (let j = 0; j < units.length; j += st.sz828) st.q828.push({ seq: ++st.seq828, u: units.slice(j, j + st.sz828), done: !1, err: "" });
    st.tot828 = units.length; st.busy = !1;
    await SV828();
  };
  /* ═══ V.823 (RUN-828) · บันทึกทีละ BATCH (ธุรกรรมของตัวเอง · ทีละชุดตามลำดับ · ไม่ส่งพร้อมกัน)
     BATCH เริ่มต้น 500 รายการ (วัดจริง ≈ 130 ms / BATCH) · Timeout = ตรวจสถานะใน Database ก่อน → แบ่ง BATCH เล็กลง (ต่ำสุด 50) · Network / 5xx = ลองใหม่สูงสุด 3 ครั้ง (1 / 2 / 4 วินาที)
     ข้อมูลผิดเงื่อนไข (INVALID / CHANGED) = บันทึกสาเหตุ แล้วทำ BATCH ถัดไป (รายการอื่นไม่หาย) · จบ = ตรวจจำนวนจริงจาก Database (njacc_rx828_finish) ═══ */
  let SV828 = async () => {
    if (st.busy) return; st.busy = !0; ok.disabled = !0; ok.textContent = "กำลังบันทึก…";
    if (st.rcEl) { st.rcEl.remove(); st.rcEl = null; }   /* เริ่ม Import ใหม่แล้ว = ซ่อนแจ้งเตือน Import ค้าง */
    let em = (e) => { let m = String(e && e.message || e || ""); return /NJACC_BN820_CHANGED/.test(m) ? "ข้อมูลรายการนี้ถูกบันทึก / แก้ไขไปแล้วหลังการตรวจ (ไม่บันทึกทับ) — Refresh แล้วอัปโหลดไฟล์เดิมเพื่อตรวจใหม่" : RE820(e); };
    let biz = (m) => /NJACC_BN820_(INVALID|CHANGED|TOO_MANY)|NJACC_(MODULE_)?FORBIDDEN|NJACC_NO_PROFILE|NJACC_RX828_(NO_JOB|BAD_SEQ|EMPTY|BATCH_TOO_BIG)/.test(m);
    let tmo = (m) => /statement timeout|57014|canceling statement/i.test(m);
    let wait = (ms) => new Promise((z) => setTimeout(z, ms));
    let stop = null;
    PG828("run");
    for (let n = 0; n < st.q828.length; n++) {
      let b = st.q828[n]; if (b.done || b.skip) continue;
      for (let at = 0; ; at++) {
        st.cur828 = b.seq; let p = { job_id: st.job.job_id, seq: b.seq, items: b.u.filter((x) => x.i).map((x) => x.i), cases: b.u.filter((x) => x.c).map((x) => x.c), imports: b.u.filter((x) => x.m).map((x) => x.m) };
        try { let r = await V("njacc_rx828_run", { p }); b.done = !0; b.err = ""; b.biz = !1; b.res = r && r.result; PG828("run"); break; }
        catch (e) {
          let m = String(e && e.message || e || "") + (e && e.code ? " [" + e.code + "]" : "");
          if (biz(m)) {   /* ข้อมูลผิดเงื่อนไข = BATCH นี้ไม่ถูกบันทึก (Rollback ทั้งชุด) → แยกครึ่งเพื่อหารายการที่ผิดจริง · รายการอื่นบันทึกต่อได้ · สิทธิ์ / Import ไม่ถูกต้อง = หยุด */
            let fatal = /FORBIDDEN|NO_PROFILE|NJACC_RX828_/.test(m);
            try { await V("njacc_rx828_fail", { p: { job_id: st.job.job_id, seq: b.seq, units: b.u.length, error: m.slice(0, 1800) } }); } catch (x) {}
            if (!fatal && b.u.length > 1) { let h = Math.ceil(b.u.length / 2); b.skip = !0; b.err = "แยกตรวจรายการที่ผิดพลาด";
              st.q828.splice(n + 1, 0, { seq: ++st.seq828, u: b.u.slice(0, h), done: !1, err: "" }, { seq: ++st.seq828, u: b.u.slice(h), done: !1, err: "" }); PG828("run"); break; }
            b.err = em(e) + (b.u.length === 1 ? " — INVOICE " + ((b.u[0].i || b.u[0].c || b.u[0].m || {}).invoice_no || "-") : ""); b.biz = !0; if (fatal) stop = b; PG828("run"); break;
          }
          let s = null; try { s = await V("njacc_rx828_status", { p: { job_id: st.job.job_id } }); } catch (x) {}   /* ตรวจใน Database ก่อน Retry (คำขอเดิมอาจสำเร็จแล้วแต่ผลตอบกลับหาย) */
          let db = s && (s.batches || []).find((z) => z.seq === b.seq);
          if (db && db.status === "DONE") { b.done = !0; b.err = ""; PG828("run"); break; }
          if (tmo(m) && b.u.length > 50) {   /* Timeout = แบ่ง BATCH เล็กลง (เฉพาะชุดนี้และชุดถัดไป) */
            try { await V("njacc_rx828_fail", { p: { job_id: st.job.job_id, seq: b.seq, units: b.u.length, error: m.slice(0, 1800) } }); } catch (x) {}
            st.sz828 = Math.max(50, Math.floor(b.u.length / 2)); b.skip = !0; b.err = "แบ่งเป็น BATCH ย่อย (" + st.sz828 + " รายการ)";
            let parts = []; for (let j = 0; j < b.u.length; j += st.sz828) parts.push({ seq: ++st.seq828, u: b.u.slice(j, j + st.sz828), done: !1, err: "" });
            st.q828.splice(n + 1, 0, ...parts); PG828("run"); break;
          }
          if (at < 3) { b.err = "ลองใหม่ครั้งที่ " + (at + 1) + " — " + m.slice(0, 120); PG828("run"); await wait(1000 * Math.pow(2, at)); continue; }
          b.err = em(e); try { await V("njacc_rx828_fail", { p: { job_id: st.job.job_id, seq: b.seq, units: b.u.length, error: m.slice(0, 1800) } }); } catch (x) {}
          stop = b; break;
        }
      }
      if (stop) break;
    }
    let fin = null; try { fin = await V("njacc_rx828_finish", { p: { job_id: st.job.job_id } }); st.fin828 = fin; } catch (e) { st.fin828 = null; }
    if (!st.file828 && st.job && st.job.uploads) {   /* เก็บไฟล์ต้นทาง (ครั้งเดียว) */
      st.file828 = !0;
      for (let u of st.job.uploads || []) { let f = files.find((z) => z.seq === u.seq); if (!f || !f.raw || f.raw.size > 10e6) continue;
        try { let b64 = await new Promise((res, rej) => { let fr = new FileReader(); fr.onload = () => res(String(fr.result).replace(/^data:[^,]*,/, "")); fr.onerror = rej; fr.readAsDataURL(f.raw); }); await V("njacc_bn820_file", { p_upload: u.id, p_b64: b64 }); }
        catch (e) { try { console.warn("BN820 file", e); } catch (z) {} } }
    }
    let left = st.q828.filter((b) => !b.done && !b.skip), all = !!fin && fin.status === "DONE" && !left.length;
    st.busy = !1; st.done = all; ok.disabled = all; ok.textContent = all ? "✅ บันทึกแล้ว" : "ดำเนินการต่อ";
    PG828(all ? "ok" : "part", stop);
    let n0 = (v) => Number(v || 0).toLocaleString("th-TH");
    if (all) k("บันทึกลงฐานข้อมูลสำเร็จ " + n0(fin.saved) + " / " + n0(fin.total) + " รายการ (ตรวจใน Database : นำเข้า " + n0(fin.db_imported) + " · Billing Note " + n0(fin.db_billing) + ")", "ok");
    else k("บันทึกสำเร็จบางส่วน — สำเร็จ " + n0(fin ? fin.saved : st.q828.filter((b) => b.done).reduce((s, b) => s + b.u.length, 0)) + " / " + n0(st.tot828) + " · คงเหลือ " + n0(left.reduce((s, b) => s + b.u.length, 0)) + " รายการ — กด \"ดำเนินการต่อ\" เพื่อบันทึกเฉพาะส่วนที่เหลือ", "err");
    try { OP797(t, !0); } catch (e) {}   /* V.829 : ตัวเลือก Dropdown ใหม่ (ชื่อจาก Excel) */
    try { let g = t.querySelector("#rp-go"); g && g.click(); } catch (e) {}
  };
  /* แถบความคืบหน้า (จำนวนจาก BATCH ที่ Database ยืนยันแล้ว · จบ = จำนวนจาก njacc_rx828_finish) */
  let PG828 = (mode, stop) => {
    let el = st.pgEl || (st.pgEl = document.createElement("div")); el.className = "up828-pg" + (mode === "ok" ? " ok" : mode === "part" ? " part" : "");
    let ok8 = st.q828.filter((b) => b.done).reduce((s, b) => s + b.u.length, 0), bad = st.q828.filter((b) => !b.done && !b.skip && b.biz), badN = bad.reduce((s, b) => s + b.u.length, 0);
    let F = st.fin828, tot = st.tot828 || 0, sv = mode !== "run" && F ? Number(F.saved || 0) : ok8, rem = Math.max(0, tot - sv), pc = tot ? Math.floor((sv / tot) * 1000) / 10 : 0, n0 = (v) => Number(v || 0).toLocaleString("th-TH");
    let ttl = mode === "ok" ? "✅ UPLOAD EXCEL — บันทึกสำเร็จ (ตรวจจำนวนใน Database แล้ว)" : mode === "part" ? "⚠️ UPLOAD EXCEL — บันทึกสำเร็จบางส่วน" : "UPLOAD EXCEL — กำลังบันทึกข้อมูล";
    el.innerHTML = `<div class="up828-h">${ttl}${st.job ? ` <small>Import ID : ${i(String(st.job.job_id).slice(0, 8))}</small>` : ""}</div>`
      + `<div class="up828-g"><span>รายการทั้งหมด <b>${n0(tot)}</b></span><span>บันทึกสำเร็จ <b>${n0(sv)}</b></span><span>รายการซ้ำที่ข้าม (ไม่เปลี่ยน) <b>${n0(st.same828 || 0)}</b></span><span>คงเหลือ <b>${n0(rem)}</b></span><span>รายการผิดพลาด <b class="${badN ? "e" : ""}">${n0(badN)}</b></span><span>ความคืบหน้า <b>${pc.toFixed(1)}%</b></span>${mode === "run" && st.cur828 ? `<span>BATCH ปัจจุบัน <b>${st.cur828}</b></span>` : ""}</div>`
      + `<div class="up828-bar"><i style="width:${pc}%"></i></div>`
      + `<div class="up828-s">BATCH ${st.q828.filter((b) => b.done).length} / ${st.q828.filter((b) => !b.skip).length} สำเร็จ${F && mode !== "run" ? ` · ตรวจใน Database : รายการนำเข้า ${n0(F.db_imported)} · Billing Note ${n0(F.db_billing)}${F.db_case != null ? " · CASE " + n0(F.db_case) : ""} · นำเข้าใหม่ ${n0(F.inserted)} · อัปเดต ${n0(F.updated)} · Billing Note อัปเดต ${n0(F.bn_updated)} · ไม่เปลี่ยน ${n0(F.unchanged)}${F.review ? " · รอตรวจสอบ " + n0(F.review) : ""}` : ""}</div>`
      + (bad.length || stop ? `<div class="up820-e">${(stop && !bad.includes(stop) ? [stop] : []).concat(bad).map((b) => `BATCH ${b.seq} (${n0(b.u.length)} รายการ) : ${i(b.err || "")}`).join("<br>")}</div>` : "")
      + (mode === "part" ? `<div class="up828-s">รายการที่บันทึกแล้วคงอยู่ใน Database · กด <b>ดำเนินการต่อ</b> เพื่อบันทึกเฉพาะ BATCH ที่ยังไม่สำเร็จ (ไม่บันทึกซ้ำ) · หรือ Refresh แล้วอัปโหลดไฟล์เดิม — รายการที่บันทึกแล้วจะแสดงเป็น "ไม่เปลี่ยน"</div>` : "");
    if (mode === "run") ok.textContent = "กำลังบันทึก… " + pc.toFixed(1) + "%";
    body.firstChild !== el && body.prepend(el);
  };
  /* V.823 (RUN-828) : แจ้งการนำเข้าที่ยังไม่ครบ (หลัง Refresh / เน็ตหลุด) — ตรวจจาก Database จริง */
  let RC828 = async () => {
    try { let L8 = await V("njacc_rx828_recent", { p: {} }); if (!Array.isArray(L8) || !L8.length || st.job) return; let n0 = (v) => Number(v || 0).toLocaleString("th-TH");
      let el = st.rcEl = document.createElement("div"); el.className = "up828-rc";
      el.innerHTML = `<b>⚠️ พบการนำเข้าที่ยังบันทึกไม่ครบ (ข้อมูลจาก Database)</b>` + L8.map((j) => `<div>Import ID ${i(String(j.job_id).slice(0, 8))} · ${DT820(j.created_at)}${j.created_by_name ? " · " + i(j.created_by_name) : ""} · ${i((j.files || []).map((f) => f.name).join(", "))} · บันทึกแล้ว <b>${n0(j.saved)}</b> / ${n0(j.total)} · คงเหลือ <b>${n0(Math.max(0, Number(j.total || 0) - Number(j.saved || 0)))}</b></div>`).join("")
        + `<div class="up828-s">รายการที่บันทึกแล้วยังอยู่ใน Database · อัปโหลดไฟล์เดิมได้ — ระบบตรวจกับ Database ก่อนบันทึก รายการที่บันทึกแล้วจะแสดงเป็น "ไม่เปลี่ยน" และบันทึกเฉพาะส่วนที่เหลือ (ไม่บันทึกซ้ำ)</div>`;
      st.pgEl || body.prepend(el); } catch (e) {}
  };
  await load(); RC828();
}
/* V.828 (RUN-832) : ข้อสังเกตใน Preview — Billing Note no. (APL Billing) ค่าเดียวกันใช้กับ INVOICE จำนวนมาก (≥ 20) · แจ้งให้ตรวจสอบเท่านั้น ไม่ตัด / ไม่แก้ข้อมูล */
function AN828(rows) {
  try { let m = new Map(); (rows || []).forEach((r) => { if (r.key && r.st !== "ERR" && r.v) m.set(r.v, (m.get(r.v) || 0) + 1); });
    let a = [...m.entries()].filter((z) => z[1] >= 20).sort((x, y) => y[1] - x[1]); if (!a.length) return "";
    return `<div class="up820-note an828">ℹ️ ข้อสังเกต : Billing Note no. ค่าเดียวกันใช้กับหลาย INVOICE (≥ 20) — ${a.slice(0, 8).map((z) => `<b>${i(z[0])}</b> (${z[1].toLocaleString("th-TH")})`).join(" · ")}${a.length > 8 ? ` · และอีก ${a.length - 8} ค่า` : ""} — กรุณาตรวจสอบก่อนยืนยัน (ระบบไม่ตัดข้อมูล)</div>`; }
  catch (e) { return ""; }
}
/* V.823 (RUN-828) : CSS แถบความคืบหน้า UPLOAD EXCEL */
function ST829() {
  try {
    if (document.getElementById("st829-css")) return;
    let s = document.createElement("style"); s.id = "st829-css";
    s.textContent = ".up828-pg{padding:10px 12px;border:1px solid #bfdbfe;background:#eff6ff;border-radius:8px;margin-bottom:10px;display:grid;gap:6px}.up828-pg.ok{border-color:#bbf7d0;background:#f0fdf4}.up828-pg.part{border-color:#fde68a;background:#fffbeb}"
      + ".up828-h{font-weight:800;color:#1e3a8a}.up828-pg.ok .up828-h{color:#15803d}.up828-pg.part .up828-h{color:#b45309}.up828-h small{font-weight:600;color:#64748b;margin-left:6px}"
      + ".up828-g{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:#334155}.up828-g b{font-size:14px;color:#0f172a}.up828-g b.e{color:#b91c1c}"
      + ".up828-bar{height:10px;border-radius:999px;background:#e2e8f0;overflow:hidden}.up828-bar i{display:block;height:100%;background:#2563eb;transition:width .25s}.up828-pg.ok .up828-bar i{background:#16a34a}.up828-pg.part .up828-bar i{background:#f59e0b}"
      + ".up828-s{font-size:12.5px;color:#475569}.up828-rc{padding:10px 12px;border:1px solid #fde68a;background:#fffbeb;color:#92400e;border-radius:8px;margin-bottom:10px;display:grid;gap:4px;font-size:13px}";
    document.head.appendChild(s);
  } catch (e) {}
}
function AK820(files, C) {   /* Popup ยืนยันก่อนบันทึก (ปิด / ยกเลิก = ไม่บันทึก) */
  return new Promise((res) => {
    ST820(); let w = document.createElement("div"); w.className = "ak820";
    let dup = C.dup > 0, n = (v) => v.toLocaleString("th-TH");
    w.innerHTML = `<div class="ak820-b" role="dialog" aria-modal="true"><div class="ak820-h">${dup ? "⚠️ ตรวจพบข้อมูลซ้ำในการอัปโหลด Excel" : "ยืนยันบันทึกข้อมูลจาก Excel"}</div>`
      + `<div class="ak820-t">ไฟล์ : ${files.filter((f) => !f.err).map((f) => `<b>${i(f.name)}</b> <small>(ลำดับ ${f.seq} · ${DT820(f.at)})</small>`).join(", ")}<ul>`
      + `<li>รายการทั้งหมด : <b>${n(C.all)}</b> INVOICE · นำเข้าได้ <b>${n(C.okk)}</b></li><li>INVOICE ที่มีอยู่แล้ว (ซ้ำ) : <b>${n(C.dup)}</b></li><li>INVOICE เพิ่มใหม่ (นำเข้า Excel) : <b>${n(C.imp)}</b> · Billing Note ใหม่ (INVOICE ในระบบ) : <b>${n(C.nw)}</b></li>`
      + `<li>ข้อมูลเปลี่ยนแปลง : <b>${n(C.chg)}</b> · ไม่เปลี่ยน : ${n(C.same)}</li>${C.rv ? `<li>รอตรวจสอบ (ยอดไม่ครบ / ไม่สอดคล้อง) : <b>${n(C.rv)}</b> — บันทึกได้ แต่ออกใบเสร็จไม่ได้</li>` : ""}<li>ผิดพลาด : ${n(C.err)} (ไม่บันทึก)</li></ul>`
      + `<b>ระบบจะยึดข้อมูลจากไฟล์ล่าสุดเฉพาะหัวข้อที่อนุญาต หลังได้รับการยืนยัน</b><div><small>ช่องว่างไม่เขียนทับ · APL Billing → Billing Note no. · CASE → Case · INVOICE ในระบบ = เฉพาะ Billing Note no. และ CASE</small></div></div>`
      + `<div class="ak820-f"><button type="button" class="btn btn-o" data-a820="no">ยกเลิก</button><button type="button" class="btn btn-o" data-a820="dup">ดูรายการซ้ำ</button><button type="button" class="btn up820-ok" data-a820="ok">ยืนยันใช้ไฟล์ล่าสุด</button></div></div>`;
    document.body.appendChild(w);
    let done = (v) => { document.removeEventListener("keydown", key, !0); w.remove(); res(v); };
    let key = (ev) => { ev.key === "Escape" && (ev.preventDefault(), ev.stopPropagation(), done("no")); };
    document.addEventListener("keydown", key, !0);
    w.querySelectorAll("[data-a820]").forEach((b) => { b.onclick = () => done(b.dataset.a820); });
  });
}
/* ═══ V.900 · FINANCE → RECEIPT → 🚢 MAERSK → Export SOA
   · ใช้ปุ่ม / เมนู / ตัว Export SOA เดิมทั้งหมด — หน้านี้เพียงส่ง "ตัวกรองลูกค้าจริง" และ "แหล่งข้อมูลของแท็บที่เปิดอยู่" ให้
   · อนุญาตเฉพาะลูกค้า Maersk Logistics & Services (Thailand) Co., Ltd. — ตรวจรหัสลูกค้า + ชื่อเต็มจากฐานข้อมูล (njacc_masters)
   · รอรับชำระ = njacc_export_charges คิว receipt_active (ชุดเดียวกับรายการในแท็บ) · ใบเสร็จที่ออกแล้ว = njacc_rcp795_list (1 แถวต่อ INVOICE)
   · ดึงครบทุกหน้า · ไม่ข้ามแท็บ / ข้ามระบบ / ข้ามลูกค้า · อ่านอย่างเดียว ไม่เขียนข้อมูล ═══ */
var MKNM900 = "MAERSK LOGISTICS & SERVICES (THAILAND) CO., LTD.", MKCD900 = "MK";
var MKNM = "Maersk Logistics & Services (Thailand) Co., Ltd.";   /* V.901 : ชื่อเต็มสำหรับแสดงผล */
var LAST902 = null;   /* V.902 : สรุปผลการตรวจสอบของการส่งออกครั้งล่าสุด */
function NZ900(v) { return String(v == null ? "" : v).trim().replace(/\s+/g, " ").toUpperCase(); }
function SC901() { return I === "issued" ? "#rc-issued" : "#rc-pending"; }
function AT901() { return I === "issued" ? "f" : "pf"; }
function EL901(ky) { try { return document.querySelector(SC901() + ' [data-' + AT901() + '="' + ky + '"]'); } catch (e) { return null; } }
function VL901(ky) { let e = EL901(ky); return e ? String(e.value || "").trim() : ""; }
function CU901() {   /* V.901 : ค่าลูกค้าที่เลือกอยู่จริงบนหน้าจอ (อ่านจาก Dropdown โดยตรง — ไม่ใช้ค่าที่ค้างในตัวแปร) */
  let el = document.querySelector(SC901() + ' select.sel797[data-o797="customers"]') || EL901("f678_customer");
  let v = el ? String(el.value || "").trim() : "";
  let nm = "";
  if (v) {
    nm = NM797.get(v) || "";
    if (!nm && el && el.selectedOptions && el.selectedOptions[0]) nm = String(el.selectedOptions[0].textContent || "").trim();
    if (!nm && v.slice(0, 2) === "n:") nm = v.slice(2);
  }
  return { el: el, v: v, nm: String(nm || "").trim() };
}
function MKOPT901() {   /* V.901 : ลูกค้า Maersk ของ "หน้าต่างรายงาน" — เทียบชื่อบริษัทเต็ม แล้วใช้ Customer ID จริงของรายการนั้น */
  let tab = I === "issued" ? "issued" : "pending", out = { name: MKNM900, ids: [], src: "" };
  try {
    let L2 = (O797 && O797[tab] && O797[tab].customers) || [];
    let hit = L2.find((x) => x && NZ900(x.name) === MKNM900);
    if (hit) { out.name = hit.name || out.name; out.src = "opts797";
      out.ids = (Array.isArray(hit.ids) ? hit.ids : []).map((z) => String(z || "")).filter(Boolean); }
  } catch (e) {}
  if (!out.ids.length) {
    try { let m = ((L.masters && L.masters.customers) || []).find((c) => NZ900(c && c.name) === MKNM900);
      if (m && m.id) { out.ids = [String(m.id)]; out.name = m.name || out.name; out.src = "masters"; } } catch (e) {}
  }
  return out;
}
function TS902() {   /* V.902 : แหล่งข้อมูลของแท็บ / ระบบย่อยที่เปิดอยู่ (= แหล่งเดียวกับหน้าต่างรายงาน) */
  if (I === "issued") return SRC837 === "ACC" ? "rcp795" : "none";
  return "pending";
}
function GT900() {   /* V.902 : เงื่อนไขการใช้งาน Export SOA — ตรวจจากหน้าจอจริงทุกครั้งที่เรียก */
  let src = TS902();
  if (src === "none") return { ok: !1, why: "แท็บ ใบเสร็จที่ออกแล้ว · ระบบเก่า (UPLOAD EXCEL) : แหล่งข้อมูลของแท็บนี้เก็บเฉพาะใบเสร็จ ไม่มีรายการระดับ INVOICE / JOB (ไม่มีเลขที่งาน วันที่งาน และยอดต่อ INVOICE) จึงสร้าง SOA จากข้อมูลจริงไม่ได้ — ใช้แท็บ รอรับชำระ (ระบบเก่า) หรือ ใบเสร็จที่ออกแล้ว (ระบบใหม่)" };
  let cu = CU901(), mk = MKOPT901();
  if (!cu.v) return { ok: !1, why: "เลือกลูกค้า " + MKNM + " ในช่อง ค้นหาลูกค้า ก่อน จึงจะ Export SOA ได้ (ลูกค้าทั้งหมด = ส่งออก SOA ไม่ได้)" };
  if (NZ900(cu.nm) !== MKNM900) return { ok: !1, why: "Export SOA อนุญาตเฉพาะลูกค้า " + MKNM + " — ขณะนี้เลือก : " + (cu.nm || "-") };
  let byname = cu.v.slice(0, 2) === "n:", ids = byname ? [] : cu.v.split(",").map((x) => x.trim()).filter(Boolean);
  let nkey = byname ? cu.v.slice(2) : String(cu.nm || "").toLowerCase();
  if (!byname && !ids.length) ids = mk.ids.slice();
  if (!byname && !ids.length) return { ok: !1, why: "ไม่พบ Customer ID ของ " + MKNM + " ในรายการของหน้านี้" };
  let idsx = (ids.length ? ids : mk.ids).map(String).filter(Boolean);
  return { ok: !0, src: src, byname: byname, ids: ids, idsx: idsx, nkey: nkey, name: mk.name || cu.nm, tab: I, sub: SRC837 };
}
function FB902() {   /* V.902 : ตัวกรองของหน้าต่างรายงาน (ค่าที่ค้นหาแล้ว) ครบทุกช่องของแท็บนั้น */
  return I === "issued"
    ? Object.assign({ company_group: "NJ", q: b.q || null, customer_id: b.customer || null, from: b.from || null, to: b.to || null }, FP678(b), { sort853: "rcp" })
    : Object.assign({ company_group: "NJ", q: $.q || null, customer_id: $.customer || null }, FP678($));
}
function SE902(g2) {   /* V.902 : ชุดลูกค้าที่ต้องดึง — แต่ละชุดมีตัวนับหน้าของตัวเอง (ชื่อซ้ำหลาย Customer ID = หลายชุด) */
  if (g2.byname) return [{ key: "name:" + g2.nkey, f: { f833_customer_names: [g2.nkey] } }];
  return g2.ids.map((id) => ({ key: "id:" + id, f: { customer_id: id, f797_customer_ids: [id] } }));
}
function CF902(base, u) {   /* V.902 : แทนค่าลูกค้าในตัวกรองด้วยชุดที่กำลังดึง (ตัวกรองช่องอื่นคงเดิมทุกช่อง) */
  let o = Object.assign({}, base);
  delete o.customer_id; delete o.f678_customer; delete o.f797_customer_ids; delete o.f833_customer_names;
  return Object.assign(o, u.f);
}
function KY902(o, src) {   /* V.902 : รหัสอ้างอิงจริงของแถว (ห้ามกันซ้ำด้วยเลข INVOICE) */
  return src === "rcp795"
    ? [String(o && o.receipt_id || ""), String(o && o.invoice_id || ""), String(o && o.job_id || ""), String(o && o.line_no == null ? "" : o.line_no)].join("|")
    : [String(o && o.invoice_id || ""), String(o && o.job_id || ""), String(o && o.rx823_id || "")].join("|");
}
function NB902(v) { let n = Number(v); return isFinite(n) ? n : 0; }
function AK902(a, x) {
  let o = a || {};
  ["total_job", "service_charge", "advance_charge", "vat", "total_amount", "receipts", "jobs", "invoices", "amount"].forEach((ky) => {
    if (x && x[ky] != null) o[ky] = NB902(o[ky]) + NB902(x[ky]); });
  return o;
}
async function PG902(src, f) { return src === "rcp795" ? V("njacc_rcp795_list", { p: f }) : et(f); }
async function RW902(set, g2) {   /* V.902 : ดึงครบทุกหน้าของทุกชุดลูกค้า · ตัวนับแยกกัน · RPC ล้ม = หยุดทันที */
  let base = FB902(), units = SE902(g2), out = [], seen = new Set(), ref = { total: 0, kpi: null, per: [] };
  for (let ui = 0; ui < units.length; ui++) {
    let f = CF902(base, units[ui]), page = 1, total = null, got = 0;
    for (;;) {
      let d;
      try { d = await PG902(g2.src, Object.assign({}, f, { page: page, size: 200 })); }
      catch (e) { throw new Error("\u274c ดึงข้อมูลไม่สำเร็จ (" + units[ui].key + " หน้า " + page + ") : " + String((e && e.message) || e) + " — ยกเลิกการส่งออก ไม่สร้างไฟล์ที่ข้อมูลไม่ครบ"); }
      let rows = (d && d.rows) || [];
      if (total === null) { total = NB902(d && d.total); ref.total += total; if (d && d.kpi) ref.kpi = AK902(ref.kpi, d.kpi); }
      rows.forEach((o) => { let kk = KY902(o, g2.src); if (!seen.has(kk)) { seen.add(kk); out.push(o); } });
      got += rows.length; set && set(out.length, ref.total);
      if (!rows.length || got >= total || page >= 2000) break;
      page += 1;
    }
    if (got < total) throw new Error("\u274c ดึงข้อมูลไม่ครบของ " + units[ui].key + " (" + got + " / " + total + " รายการ) — ยกเลิกการส่งออก");
    ref.per.push({ key: units[ui].key, total: total, got: got });
    if (g2.src === "rcp795") { try { let z2 = await L835(Object.assign({}, f, { page: 1, size: 1 })); if (z2 && z2.kpi) ref.kpi = AK902(ref.kpi, z2.kpi); } catch (e) {} }
  }
  return { rows: out, ref: ref };
}
async function EN902(g2, rows) {   /* V.902 : เติมเฉพาะ 4 คอลัมน์ที่ RPC ของหน้ารายงานไม่มี (เบอร์ตู้ / ETD / ETA / Contact person) — จับคู่ด้วยรหัส JOB จริง ไม่เพิ่ม/ลดแถว ไม่แก้ยอดเงิน */
  let need = new Set(); (rows || []).forEach((o) => { let jid = o && o.job_id; jid && need.add(String(jid)); });
  let m = new Map(), note = "";
  if (!need.size) return { map: m, note: "" };
  if (!g2.idsx.length) return { map: m, note: "ไม่พบ Customer ID สำหรับเติมข้อมูล เบอร์ตู้ / ETD / ETA / Contact person" };
  try {
    for (let page = 1; page <= 20; page++) {
      let d = await V("njacc_export_charges", { p: { charge_type: "SERVICE", company_group: "NJ", customer_ids: g2.idsx.slice(),
        queue: I === "issued" ? null : "receipt_active", export_page: page, export_size: 1000, with_kpi: !1 } });
      let rs = (d && d.rows) || [];
      rs.forEach((x) => { let jid = String((x && x.id) || ""); if (jid && need.has(jid) && !m.has(jid)) m.set(jid, x); });
      if (!rs.length || !(d && d.has_more) || m.size >= need.size) break;
    }
  } catch (e) { note = "เติมข้อมูล เบอร์ตู้ / ETD / ETA / Contact person ไม่ได้ : " + String((e && e.message) || e); }
  if (!note && m.size < need.size) note = "เติมข้อมูลเสริมได้ " + m.size + " / " + need.size + " JOB";
  return { map: m, note: note };
}
function AP902(rows, m) {   /* V.902 : ใส่ค่าที่เติมได้ แล้วรายงานหัวข้อที่ไม่พบข้อมูลต้นทางเลย (ห้ามสร้างข้อมูลสมมติ) */
  let f4 = ["container_no", "etd", "eta", "company_contact"];
  (rows || []).forEach((o) => {
    let x = o && o.job_id ? m.get(String(o.job_id)) : null; if (!x) return;
    f4.forEach((ky) => { if ((o[ky] == null || o[ky] === "") && x[ky] != null && x[ky] !== "") o[ky] = x[ky]; });
  });
  let miss = [];
  [["JOB NO.", ["job_no"]], ["Amount", ["net_payable"]], ["Container number", ["container_no"]], ["BOL / AWB Number", ["house_bl_no", "master_bl_no"]],
   ["PO number", ["customer_job_no"]], ["Kewill / PO Received Date", ["etd"]], ["Kewill / PO requested Date", ["eta"]],
   ["Vendor Comment", ["case_no"]], ["Contact person", ["company_contact"]]].forEach((z) => {
    let has = (rows || []).some((o) => z[1].some((ky) => o && o[ky] != null && o[ky] !== ""));
    has || miss.push(z[0]);
  });
  return miss;
}
function CK902(rows, ref, g2) {   /* V.902 : กระทบยอดก่อนสร้างไฟล์ Excel ทุกครั้ง */
  let out = [], bad = [], dj = new Set(), di = new Set(), fst = new Map();
  (rows || []).forEach((o) => {
    let jk = String((o && (o.job_id || o.rx823_id)) || ""), ik = String((o && (o.invoice_id || o.rx823_id)) || "");
    jk && dj.add(jk); ik && di.add(ik); ik && !fst.has(ik) && fst.set(ik, o);
  });
  let one = [], S = (a2, ky) => a2.reduce((s2, o) => s2 + NB902(o && o[ky]), 0);
  fst.forEach((o) => one.push(o));
  let svc = S(one, "service_amount"), adv = S(one, "advance_amount"), vat = S(one, "vat_amount"),
      wht = S(one, "wht_amount"), tot = S(one, "net_payable"), amtG = S(rows || [], "net_payable");
  let NF = (n) => Number(n).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  out.push("แหล่งข้อมูล : " + (g2.src === "rcp795" ? "njacc_rcp795_list (ใบเสร็จที่ออกแล้ว · ระบบใหม่)" : "njacc_receipt_pending (รอรับชำระ · " + (g2.sub === "XLS" ? "ระบบเก่า UPLOAD EXCEL" : "ระบบใหม่ ACCOUNTING") + ")"));
  out.push("ชุดลูกค้าที่ดึง : " + ref.per.map((x) => x.key + " = " + x.got + "/" + x.total).join(" · "));
  out.push("จำนวนรายการในรายงาน " + ref.total.toLocaleString("th-TH") + " · ดึงได้จริง " + (rows || []).length.toLocaleString("th-TH") + " · เขียนลง Excel " + (rows || []).length.toLocaleString("th-TH"));
  out.push("จำนวน JOB " + dj.size.toLocaleString("th-TH") + " · จำนวน INVOICE " + di.size.toLocaleString("th-TH"));
  out.push("Service " + NF(svc) + " · Advance " + NF(adv) + " · VAT " + NF(vat) + " · WHT " + NF(wht) + " · Total " + NF(tot));
  out.push("ยอดรวมคอลัมน์ Amount ของ SOA " + NF(amtG) + ((rows || []).length !== di.size ? " (1 INVOICE มีหลาย JOB : " + (rows || []).length + " แถว / " + di.size + " INVOICE)" : ""));
  if ((rows || []).length !== ref.total) bad.push("จำนวนรายการที่ดึงได้ (" + (rows || []).length + ") ไม่เท่ากับจำนวนในรายงาน (" + ref.total + ")");
  let drop = (rows || []).filter((o) => !(o && (o.invoice_no || o.source_invoice_no))).length;
  drop && bad.push("มีรายการที่ไม่มีเลข INVOICE / INVOICE ต้นทาง " + drop + " รายการ (จะหายไปจากไฟล์)");
  let kp = ref.kpi;
  if (kp && g2.src === "pending" && kp.total_job != null) {
    [["จำนวน JOB", dj.size, NB902(kp.total_job), 0], ["Service Charge", svc, NB902(kp.service_charge), 0.01],
     ["Advance Charge", adv, NB902(kp.advance_charge), 0.01], ["VAT", vat, NB902(kp.vat), 0.01],
     ["Total Amount", tot, NB902(kp.total_amount), 0.01]].forEach((z) => {
      Math.abs(z[1] - z[2]) > z[3] && bad.push(z[0] + " ไม่ตรงกับยอดสรุปของรายงาน (" + NF(z[1]) + " \u2260 " + NF(z[2]) + ")"); });
    out.push("กระทบยอดกับยอดสรุปของรายงาน : " + (bad.length ? "ไม่ตรง" : "ตรงทุกค่า"));
  } else if (kp && g2.src === "rcp795") {
    out.push("ยอดสรุปของแถบใบเสร็จที่ออกแล้ว (รวมใบ ADVANCE ด้วย) : ใบเสร็จ " + NB902(kp.receipts) + " · INVOICE " + NB902(kp.invoices) + " · ยอดรับชำระ " + NF(NB902(kp.amount)) + " — แสดงเพื่อเทียบ ไม่ใช้ตัดสินหยุด");
  } else out.push("ยอดสรุป (KPI) : รายงานไม่ส่งค่ามาด้วย — ตรวจจำนวนรายการเทียบ total ของ RPC เดียวกัน");
  return { ok: !bad.length, why: bad.join(" · "), lines: out };
}
function UP900(t) {   /* V.901 : ปุ่มเมนูเดิม — เปิด / ปิดตามสถานะล่าสุดของหน้าจอ พร้อมเหตุผลใน Tooltip */
  try {
    let bt = (t || document).querySelector('[data-drop="maersk"] [data-tool="export-soa"]'); if (!bt) return;
    let g2 = GT900();
    bt.disabled = !1;
    bt.dataset.off901 = g2.ok ? "" : "1";
    bt.setAttribute("aria-disabled", g2.ok ? "false" : "true");
    bt.style.opacity = g2.ok ? "" : ".45";
    bt.style.cursor = g2.ok ? "" : "not-allowed";
    bt.title = g2.ok ? "Export SOA (SOA_WK9) \u2014 " + (I === "issued" ? "ใบเสร็จที่ออกแล้ว" : "รอรับชำระ") + " \u00b7 " + (SRC837 === "XLS" ? "ระบบเก่า" : "ระบบใหม่") + " \u00b7 " + g2.name : g2.why;
  } catch (e) {}
}
async function SOA900(t) {   /* V.902 : ตรวจซ้ำตอนกด · ดึงจากแหล่งของหน้าต่างรายงาน · กระทบยอด · ล้มเหลวต้องบอกสาเหตุเสมอ */
  try {
    let g2 = GT900();
    if (!g2.ok) { k(g2.why, "err"); return; }
    LAST902 = null;
    let ctx = { charge: "SERVICE", group: "NJ", mode: "receipt", scope: null, queue: null,
      filters: { customer: g2.idsx[0] || ("n:" + g2.nkey) },
      cust900: { id: g2.idsx[0] || "", ids: g2.idsx.slice(), name: g2.name },
      empty902: 1,
      empty900: "ไม่พบข้อมูล SOA ของลูกค้า " + MKNM + " ตามผลการค้นหาล่าสุดของหน้าต่างรายงาน",
      refresh: () => {},
      rows900: async (set) => {
        let r = await RW902(set, g2);
        let en = await EN902(g2, r.rows), miss = AP902(r.rows, en.map), ck = CK902(r.rows, r.ref, g2);
        try { console.log("[SOA V.902]", { tab: g2.tab, sub: g2.sub, src: g2.src, check: ck.lines, missing: miss, enrich: en.note }); } catch (e2) {}
        if (!ck.ok) throw new Error("\u274c ตรวจสอบก่อนส่งออกไม่ผ่าน : " + ck.why + " — ไม่สร้างไฟล์ Excel");
        LAST902 = { lines: ck.lines, miss: miss, note: en.note, rows: r.rows.length };
        return r.rows;
      } };
    await rt("export-soa", ctx);
    if (LAST902) {
      let ex = [];
      LAST902.miss.length && ex.push("ไม่พบข้อมูลต้นทางของคอลัมน์ : " + LAST902.miss.join(", "));
      LAST902.note && ex.push(LAST902.note);
      ex.length && setTimeout(() => { try { k(ex.join(" \u00b7 "), "ok"); } catch (e3) {} }, 1500);
    }
  } catch (e) {
    let m2 = String((e && e.message) || e);
    try { k(m2.slice(0, 1) === "\u274c" ? m2 : "Export SOA ไม่สำเร็จ \u2014 " + m2, "err"); } catch (e2) {}
  }
}
function BG823(o) {   /* หน้ารายงาน : ป้ายรายการนำเข้าจาก Excel (คอลัมน์เลขที่งาน) */
  ST823();
  return `<span class="b823" title="นำเข้าจาก UPLOAD EXCEL — ไม่ใช่ INVOICE ใน ACCOUNTING (ออกใบเสร็จไม่ได้)">EXCEL</span>${o.rx823_reason ? `<span class="b823r" title="${i(o.rx823_reason)}">รอตรวจสอบ</span>` : ""}${BS838(o)}`;
}
function ST898() {   /* V.898 : FINANCE → RECEIPT — ซ่อนบรรทัด "SRC: ..." ใต้เลขที่ INVOICE NJ (ทุกแถบ / ทั้งระบบใหม่และระบบเก่า)
   ซ่อนเฉพาะการแสดงผล — ไม่ลบข้อมูล ไม่แตะคอลัมน์ "Invoice ต้นทาง (Source)" และไม่แตะการค้นหา / EXPORT / PDF */
  try {
    if (document.getElementById("st898-css")) return;
    let s = document.createElement("style"); s.id = "st898-css";
    s.textContent = ".rcp898 .inv-src{display:none!important}"
      + ".rcp898 td.col-inv{vertical-align:middle!important}";
    document.head.appendChild(s);
  } catch (e) {}
}
function ST823() {
  try {
    if (document.getElementById("st823-css")) return;
    let s = document.createElement("style"); s.id = "st823-css";
    s.textContent = ".nsv864 .inv-src,.nsv864 .b823{display:none!important}"   /* V.864 */
      + ".b823{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:800;background:#ede9fe;color:#5b21b6;letter-spacing:.3px}"
      + ".b823r{display:inline-block;margin-left:4px;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:800;background:#fef3c7;color:#92400e}"
      + ".b823s{display:inline-block;padding:0 6px;border-radius:6px;font-weight:700}.b823s-x{background:#ede9fe;color:#5b21b6}.b823s-s{background:#e0f2fe;color:#075985}"
      + ".u823-df{white-space:nowrap}.u823-df s{color:#94a3b8}.u823-ok{color:#166534!important}.up820-c.u823-bad b{color:#b91c1c}";
    document.head.appendChild(s);
  } catch (e) {}
}
function ST820() {
  try {
    if (document.getElementById("st820-css")) return;
    let s = document.createElement("style"); s.id = "st820-css";
    s.textContent = [
      ".btn.up820,.btn.up820-ok{background:#f97316!important;border:1px solid #f97316!important;color:#fff!important;font-weight:700}.btn.up820:hover,.btn.up820-ok:hover{background:#ea580c!important;border-color:#ea580c!important}.btn.up820-ok:disabled{opacity:.6}",
      ".up820-m{display:flex;flex-direction:column;gap:10px}.up820-files{overflow-x:auto}.up820-t td,.up820-t th{vertical-align:top}.up820-t small{color:#475569}",
      ".up820-sum{display:flex;flex-wrap:wrap;gap:8px}.up820-c{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:118px;padding:8px 12px;border:1px solid #dbe4f0;border-radius:10px;background:#fff;cursor:pointer;text-align:left}",
      ".up820-c span{font-size:12px;color:#64748b}.up820-c b{font-size:18px;color:#0f2a4d}.up820-c.on{border-color:#f97316;box-shadow:0 0 0 2px rgba(249,115,22,.25)}",
      ".up820-note{font-size:12.5px;color:#475569}.up820-e{padding:8px 12px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;border-radius:8px;font-weight:600}.up820-w{color:#b45309;font-weight:700}",
      ".up820-okb{padding:10px 12px;border:1px solid #bbf7d0;background:#f0fdf4;color:#15803d;border-radius:8px;font-weight:700}.up820-w2{max-height:58vh;overflow:auto}",
      ".b820{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}.b820-NEW{background:#dcfce7;color:#166534}.b820-SAME{background:#e2e8f0;color:#334155}.b820-CHG{background:#ffedd5;color:#9a3412}.b820-NF{background:#f1f5f9;color:#64748b}.b820-ERR{background:#fee2e2;color:#b91c1c}",
      ".up820-p{display:block;white-space:nowrap;font-size:12.5px}.up820-foot{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;width:100%}",
      ".ak820{position:fixed;inset:0;z-index:3300;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}",
      ".ak820-b{background:#fff;border-radius:12px;max-width:600px;width:100%;max-height:90vh;overflow:auto;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:14px;line-height:1.55;color:#0f172a}",
      ".ak820-h{font-size:16px;font-weight:800;color:#b45309;margin-bottom:8px}.ak820-t ul{margin:6px 0 8px 18px;padding:0}.ak820-f{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px}",
      "@media (max-width:640px){.up820-t thead{display:none}.up820-t,.up820-t tbody{display:block;width:100%}.up820-t tr{display:block;border:1px solid #e2e8f0;border-radius:8px;margin:0 0 8px;padding:4px 8px}",
      ".up820-t td{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border:0!important;padding:4px 0!important;text-align:right;white-space:normal!important;height:auto!important;max-height:none!important;line-height:1.4!important;overflow:visible!important}.up820-t td>*{flex:1 1 60%;min-width:0;overflow-wrap:anywhere;text-align:right}.up820-t td>label{flex:1 1 100%}.up820-t td::before{content:attr(data-l);color:#64748b;font-size:12px;font-weight:600;text-align:left;flex:none}",
      ".up820-c{min-width:0;flex:1 1 30%}.up820-foot .btn{flex:1 1 45%}.ak820-f .btn{flex:1 1 100%}}"
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}
/* ═══ V.869 · FINANCE → RECEIPT : ใบเสร็จ SERVICE (RCP) — ตัวสร้าง PDF เวกเตอร์ชุดเดียวกันสำหรับ PREVIEW / PRINT / SAVE / DOWNLOAD
   หัวเอกสาร 3 บรรทัด : "ใบเสร็จรับเงิน / ใบกำกับภาษี" · "RECEIPT / TAX INVOICE" · แถบเขียว "ต้นฉบับ / ORIGINAL"
   ฟอนต์กลาง Prompt (ไทย+อังกฤษ · Regular/Bold) เก็บไว้กับระบบและ "ฝังใน PDF" ทุกครั้ง — ไม่พึ่งฟอนต์ในเครื่องผู้ใช้ ไม่ให้ระบบแทนฟอนต์เอง
   ตัวอักษร = ข้อความจริง (เลือก/ค้นหาได้) · เส้นตาราง = เวกเตอร์ · ไม่จับภาพหน้าจอ · A4 แนวตั้ง 100% ไม่มีหัว–ท้ายเว็บ/URL
   ใช้กับใบเสร็จที่ออกแล้วทั้งหมด (ระบบเก่า UPLOAD EXCEL + ระบบใหม่ ACCOUNTING) โดยสร้างจากข้อมูลใบเสร็จเดิม — ไม่ออกเลขใหม่ ไม่คำนวณยอดใหม่
   ไม่แตะ : ใบเสร็จ ADVANCE (ADV ใช้เส้นทางเดิมทั้งหมด) · สูตร SERVICE/ADVANCE/VAT/WHT · ข้อมูลเดิม · เลขรัน · สิทธิ์ · FLOW ═══ */
var FN869 = { f: "Prompt", R: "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", B: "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FeQWWxbJFx4XSRd1F8AX9xgwGIEYrxjxGTkZfhmbGakZvxnlGfEaJBpAGnAahRq9Gs8a2xr4GwYbEhtCG3IbhBuWG6obvhvLG9gb5Rv4HAscGBwlHDEcaBy4HQ8dRh1tHW0dpx3oHgweHx4xHkIeWx61Hske1h8wH4AfrB+9H8of3x/zH/8gCyAiIDogUiCKIMMg/iESISYhOSFMIV8hiSGzIeIh8CH+Ig4iHSJFImwifyKSIrsi6iMlI4EjuCPOI+Qj+SQOJDIkVSRiJHckoCTPJQolZiWdAAEAAAABAEIlUubaXw889QADA+gAAAAA0laXowAAAADVMhAf/WX+dAVlBEwAAQAHAAIAAAAAAAAB8QAbAVQAAAMPABkCmAAtAqoAGQK9AC0CNgAtAiIALQK3ABkCzgAtAQsALQGEAAUCzQAtAhMALQNCAC0CuwAtAyAAGQJ8AC0DIwAZAoYALQI5ABkCUAAKAssAKAMPABkD4AAZAvcAGQLuABkCYwAZAlEAGQKZAC0CGwAZApkAGQJYABkBdgAFApkAGQJsAC0BFgAtARX/pgJ4AC0BCgAtA2oALQJsAC0CggAZApkALQKZABkBnAAtAf0AGQGCAAUCbAAoAmsAGQNUABkClAAZAnEAGQIGABkCkQAFAo8ABQKNABQCjQAUApYAFAKNABQCkgAZApYAFAKbABkCmwAZApsAGQKbABkCmwAZA4oAGQOSABkD6wAUA+8AGQJqABkCegAZAm0AGQKFABkCkgAtApIALQKgAC0CuAAZArgAGQJ/AC0ChwAZAn8ALQJ/AC0D4QAUA94AFAQbABkCgwAZAjYAGQIMABkCTgAZAi8AGQKJABkCawAZAmsAGQJsABkCdwAZAoQAGQKQAC0CkAAtApwALQKMABkCngAtAp4ALQMGAA8DHQAPAnwALQKlAC0CpQAtAm4AGQKAABkBoAAFAZ3+9QGgAAUBXgAZATwALQJgAC0BYP/sAT7/5wFg/+wCtgAZAYUAGQJGABkCPgAZAmcABQJBABkCdAAZAhYADwJvABkCdAAZAxUAGQMiABkDWAAZAwAAGQMOABkDJQAZAz8AGQM0ABkDGgAZAlkAGQJWABkCzwAtApUAGQJsABkCbAAZAnQABQMsABkCiQAZAucAGQG4ABkCAwAZAQEAGQDeABkBOwAZAkMAGQDtABkDCAAZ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AAD/bwAA/+f/3f/nAAD/5//T/93/+//x/93/3f/n//H/2P/T/9P/0/+/AAD/v/+1AAAAAP/n/93/0/+//9P/vwAA/+cAAAAA/9MAAAAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAA/7//8f/n/93/5wAA/+f/tf/sAAAAAAAAAAAAAAAA/93/0//dAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+X/93/5wAAAAAAAAAAAAAAAP+c/7X/tf+1/93/q/+h/6H/vwAAAAAAAAAAAAAAAP/N/9P/tQAAAAD/tQAA/93/vwAAAAAAAAAAAAD/tQAAAAAAAAAAAAAAAAAAAAAAAP/dAAAAAP/TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/nAAAAAAAAAAAAAAAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/n/90AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/5//dAAAAAP/xAAD/3f/dAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0wAAAAAAAAAAAAAAAAAA/9P/0wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+c/+f/8f/n/+cAAP/d/7//3f/J/8n/yf/J/93/3f/T/9P/0wAAAAAAAAAAAAAAAAAAAAD/0wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/b/+//7//tQAAAAD/3f/d/+f/l/+X/5f/l/+1/6v/l/+X/5cAAAAAAAAAAAAAAAD/0/+r/6EAAAAA/5f/3f+//6sAAAAAAAAAAAAA/5cAAAAAAAAAAAAA/+f/tf+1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" };
var PJ869 = null, LG869 = null;
async function JS869() {   /* jsPDF (ตัวเดียวกับที่ระบบใช้อยู่) */
  await LS795("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js", () => !!(window.jspdf && window.jspdf.jsPDF));
  return window.jspdf.jsPDF;
}
function NW869(d) {   /* ฝังฟอนต์กลางลงเอกสารทุกครั้ง (ไม่พึ่งฟอนต์เครื่องผู้ใช้) */
  d.addFileToVFS("NJPrompt-Regular.ttf", FN869.R); d.addFont("NJPrompt-Regular.ttf", FN869.f, "normal");
  d.addFileToVFS("NJPrompt-Bold.ttf", FN869.B); d.addFont("NJPrompt-Bold.ttf", FN869.f, "bold");
  d.setFont(FN869.f, "normal");
}
function LD869(src) {   /* โลโก้ไฟล์ต้นฉบับ (คมชัด · รักษาสัดส่วน) */
  if (LG869 && LG869.src === src) return LG869.p;
  var p = new Promise(function (res) {
    try {
      var im = new Image();   /* โลโก้ไฟล์ต้นฉบับในระบบ (same-origin) */
      im.onload = function () { res({ im: im, w: im.naturalWidth || 1, h: im.naturalHeight || 1 }); };
      im.onerror = function () { res(null); };
      im.src = src; setTimeout(function () { im.complete || res(null); }, 4000);
    } catch (e) { res(null); }
  });
  LG869 = { src: src, p: p }; return p;
}
var PT869 = 25.4 / 72;                                  /* pt → mm */
function LH869(pt, k) { return pt * PT869 * (k || 1.3); }
function TX869(d, s, x, y, o) {
  o = o || {}; d.setFont(FN869.f, o.b ? "bold" : "normal"); d.setFontSize(o.sz || 10);
  d.setTextColor(o.c || "#0f172a");
  d.text(String(s == null ? "" : s), x, y, { align: o.a || "left", baseline: o.bl || "alphabetic" });
}
function WD869(d, s, pt, b) { d.setFont(FN869.f, b ? "bold" : "normal"); d.setFontSize(pt); return d.getTextWidth(String(s == null ? "" : s)); }
function FT869(d, s, max, pt, b) {   /* ย่อขนาดอัตโนมัติให้พอดี ไม่ตัดคำ ไม่ล้นขอบ */
  var p = pt; while (p > 5.5 && WD869(d, s, p, b) > max) p -= 0.25; return p;
}
function SP869(d, s, max, pt, b) {   /* ตัดบรรทัดตามความกว้าง (ไม่ตัดคำกลางคำอังกฤษ) */
  d.setFont(FN869.f, b ? "bold" : "normal"); d.setFontSize(pt);
  var out = [];
  String(s == null ? "" : s).split(/\r?\n/).forEach(function (ln) {
    var w = ln.split(/(\s+)/), cur = "";
    w.forEach(function (t) {
      if (!t) return;
      if (d.getTextWidth(cur + t) <= max || !cur.trim()) { cur += t; return; }
      out.push(cur.replace(/\s+$/, "")); cur = t.replace(/^\s+/, "");
    });
    out.push(cur.replace(/\s+$/, ""));
  });
  return out.length ? out : [""];
}
function BX869(d, x, y, w, h, tag) {   /* กรอบ + ป้ายหัวกรอบ (เวกเตอร์) */
  d.setDrawColor("#bcd0ee"); d.setLineWidth(1 * PT869); d.roundedRect(x, y, w, h, 2.5, 2.5, "S");
  if (tag) {
    var pt = 8.2, tw = WD869(d, tag, pt, !0) + 6;
    d.setFillColor("#12305f"); d.roundedRect(x + 3, y - 2.6, tw, 4.4, 1.6, 1.6, "F");
    TX869(d, tag, x + 3 + tw / 2, y - 2.6 + 3.1, { sz: pt, b: !0, c: "#ffffff", a: "center" });
  }
}
function KV869(d, x, y, lw, k, v, pt) {   /* แถว key : value */
  TX869(d, k, x, y, { sz: pt, b: !0, c: "#1e3a5f" });
  TX869(d, ":", x + lw + 1.5, y, { sz: pt, b: !0, c: "#1e3a5f", a: "center" });
  TX869(d, v, x + lw + 3, y, { sz: pt });
}
function HD869(d, I, lg) {   /* หัวเอกสาร — คืนค่า y ใต้เส้นคั่น */
  var L = 12, R = 198, top = 10, cx = L, ch = 0;
  if (lg) { var lw = 20, lh = Math.max(6, Math.min(26, 20 * lg.h / lg.w)); try { d.addImage(lg.im, "PNG", L, top + 0.6, lw, lh, void 0, "SLOW"); } catch (e) {} cx = L + lw + 3.5; ch = lh + 0.6; }
  var ty = top + LH869(11, 1.25) * 0.78, co = [String(I.address || "").replace(HO795, "").trim(),
    "Tax ID: " + (I.taxId || "-") + "   Branch : " + BR795(I.branch || "0000"), "Tel. " + (I.tel || "-") + " | Fax. " + (I.fax || "-")];
  var tw = 80, aw = Math.max(40, R - 80 - cx - 4);
  var nmp = FT869(d, CO795(I), aw, 11, !0);
  TX869(d, CO795(I), cx, ty, { sz: nmp, b: !0, c: "#12305f" });
  var cy = ty + 1.2;
  co.forEach(function (s) { cy += LH869(8.6, 1.38); TX869(d, s, cx, cy, { sz: FT869(d, s, aw, 8.6), c: "#334155" }); });
  var coH = Math.max(ch, cy - top);
  /* บล็อกหัวเอกสารด้านขวา (3 บรรทัด) */
  var t1 = "ใบเสร็จรับเงิน / ใบกำกับภาษี", t2 = "RECEIPT / TAX INVOICE", t3 = "ต้นฉบับ / ORIGINAL";
  var p1 = FT869(d, t1, tw, 13.5, !0), p2 = FT869(d, t2, tw, 13.5, !0), p3 = FT869(d, t3, tw - 8, 10, !0);
  var y1 = top + LH869(p1, 1.15) * 0.82;
  TX869(d, t1, R, y1, { sz: p1, b: !0, c: "#12305f", a: "right" });
  var y2 = y1 + LH869(p1, 1.18);
  TX869(d, t2, R, y2, { sz: p2, b: !0, c: "#12305f", a: "right" });
  d.setDrawColor("#ef4444"); d.setLineWidth(2.4 * PT869);
  var uw = Math.max(WD869(d, t1, p1, !0), WD869(d, t2, p2, !0));
  d.line(R - uw, y2 + 1.4, R, y2 + 1.4);
  var bh = LH869(p3, 1.1) + 2.6, bw = WD869(d, t3, p3, !0) + 8, by = y2 + 3.4;
  d.setFillColor("#12305f"); d.roundedRect(R - bw, by, bw, bh, 1.2, 1.2, "F");   /* V.872 : น้ำเงินเข้มเดียวกับป้าย CUSTOMER */
  TX869(d, t3, R - bw / 2, by + bh / 2 + LH869(p3, 1) * 0.35, { sz: p3, b: !0, c: "#ffffff", a: "center" });
  var hb = Math.max(top + coH, by + bh) + 3;
  d.setDrawColor("#12305f"); d.setLineWidth(1.2 * PT869); d.line(L, hb, R, hb);
  return hb;
}
function FO869(d, nm, p, n) {   /* ท้ายกระดาษ */
  var L = 12, R = 198, y = 289;
  TX869(d, nm, L, y, { sz: 8.6, b: !0 });
  TX869(d, "This receipt confirms the payment recorded above.", L, y + LH869(8.6, 1.35), { sz: 8.6, c: "#334155" });
  TX869(d, "PAGE " + p + " / " + n, R, y + LH869(8.6, 1.35), { sz: 8.6, b: !0, a: "right" });
  var by = y + LH869(8.6, 1.35) + 2, bw = R - L;
  d.setFillColor("#1e3a8a"); d.rect(L, by, bw * 0.8, 1.6, "F");
  d.setFillColor("#ef4444"); d.rect(L + bw * 0.8, by, bw * 0.2, 1.6, "F");
}
function BS869(d, y, C, doc) {   /* กรอบ CUSTOMER / RECEIPT DETAILS — คืนความสูง */
  var L = 12, W = 186, g = 4, lw = (W - g) * 1.6 / 2.6, rw = (W - g) - lw, pt = 8.4;
  var addr = SP869(d, String(C.address || "-"), lw - 8 - 27 - 3, 8.2);
  var lh = 4.2 + 1 + (LH869(pt, 1.3) + 1) * 2 + addr.length * LH869(8.2, 1.3) + 3;
  var rh = 4.2 + 1 + (LH869(8.8, 1.3) + 1) * 2 + 3, h = Math.max(lh, rh, 20);
  BX869(d, L, y, lw, h, "CUSTOMER"); BX869(d, L + lw + g, y, rw, h, "RECEIPT DETAILS");
  var x = L + 3.4, yy = y + 4.2 + LH869(pt, 1) * 0.8;
  KV869(d, x, yy, 27, "Customer Name", NM795(C.name) || "-", pt);
  yy += LH869(pt, 1.3) + 1;
  KV869(d, x, yy, 27, "Tax ID", (C.tax_id || "-"), pt);
  TX869(d, "Branch : " + BR795(C.branch_code), x + 27 + 3 + 34, yy, { sz: pt, c: "#1e3a5f" });
  yy += LH869(pt, 1.3) + 1;
  TX869(d, "Address", x, yy, { sz: pt, b: !0, c: "#1e3a5f" });
  TX869(d, ":", x + 27 + 1.5, yy, { sz: pt, b: !0, c: "#1e3a5f", a: "center" });
  addr.forEach(function (s, k) { TX869(d, s, x + 27 + 3, yy + k * LH869(8.2, 1.3), { sz: 8.2 }); });
  var rx = L + lw + g + 3.4, ry = y + 4.2 + LH869(8.8, 1) * 0.8 + (h - rh) / 2;
  KV869(d, rx, ry, 23, "Receipt No.", "", 8.8);
  TX869(d, String(doc.receipt_no || "-"), rx + 23 + 3, ry, { sz: 8.8, b: !0, c: "#12305f" });
  ry += LH869(8.8, 1.3) + 1;
  KV869(d, rx, ry, 23, "Receipt Date", D795(doc.receipt_date), 8.8);
  return h;
}
var TC869 = [6, 22, 17, 31, 24], TH869 = ["No.", "Invoice", "Invoice Date", "Description", "Amount Charge"];
function TW869() { var W = 186; return TC869.map(function (p) { return W * p / 100; }); }
function TR869(d, y, cells, o) {   /* 1 แถวตาราง (เวกเตอร์) */
  o = o || {}; var L = 12, w = TW869(), h = o.h, x = L;
  if (o.fill) { d.setFillColor(o.fill); d.rect(L, y, 186, h, "F"); }
  d.setDrawColor(o.bd || "#cbd5e1"); d.setLineWidth(0.6 * PT869);
  if (o.span) {
    d.rect(L, y, w[0] + w[1] + w[2] + w[3], h, "S"); d.rect(L + w[0] + w[1] + w[2] + w[3], y, w[4], h, "S");
  } else w.forEach(function (c) { d.rect(x, y, c, h, "S"); x += c; });
  var ty = y + h / 2 + LH869(o.sz || 8.3, 1) * 0.34; x = L;
  if (o.span) {
    var sw = w[0] + w[1] + w[2] + w[3];
    TX869(d, cells[0], L + sw / 2, ty, { sz: o.sz, b: o.b, c: o.c, a: "center" });
    TX869(d, cells[1], L + sw + w[4] - 1.6, ty, { sz: o.sz, b: o.b, c: o.c, a: "right" });
    return;
  }
  cells.forEach(function (v, k) {
    var al = o.head ? (k === 4 ? "right" : "center") : (k === 4 ? "right" : "center");
    var tx = al === "right" ? x + w[k] - 1.6 : x + w[k] / 2;
    var mx = w[k] - 3.2, pt = FT869(d, v, mx, o.sz || 8.3, o.b);
    TX869(d, v, tx, ty, { sz: pt, b: o.b, c: o.c, a: al });
    x += w[k];
  });
}
function SM869(d, y, R7, kz) {   /* Payment / Amounts — คืนความสูง · V.876 : kz = ระดับย่อส่วนท้าย (ไม่ลดจำนวนรายการ) */
  kz = kz || 1;
  var L = 12, W = 186, g = 4, lw = (W - g) * 1.2 / 2.2, rw = (W - g) - lw;
  var z1 = Math.max(7.2, 8.8 * kz), z2 = Math.max(8.6, 10.5 * kz), z3 = Math.max(7, 8.3 * kz);
  var rows = R7.rows, ah = rows.length * (LH869(z1, 1.2) + 4.2 * kz) + (LH869(z2, 1.2) + 4.8 * kz);
  var words = SP869(d, "Amount in Words : " + R7.words, lw - 8, z3);
  var lh = 3 * kz + LH869(z3, 1.55) + words.length * LH869(z3, 1.55) + 3 * kz, h = Math.max(ah, lh, 18 * kz);
  BX869(d, L, y, lw, h); BX869(d, L + lw + g, y, rw, h);
  var ty = y + 3 * kz + LH869(z3, 1) * 0.8;
  TX869(d, "Payment Method : " + R7.pm, L + 4, ty, { sz: z3 });
  words.forEach(function (s, k) { TX869(d, s, L + 4, ty + (k + 1) * LH869(z3, 1.55), { sz: z3 }); });
  var ax = L + lw + g, yy = y;
  rows.forEach(function (r, k) {
    var rh = LH869(z1, 1.2) + 4.2 * kz;
    if (k) { d.setDrawColor("#dbe3ef"); d.setLineWidth(0.6 * PT869); d.line(ax + 1, yy, ax + rw - 1, yy); }
    TX869(d, r[0], ax + 3.4, yy + rh / 2 + LH869(z1, 1) * 0.34, { sz: z1, b: !0 });
    TX869(d, r[1], ax + rw - 3.4, yy + rh / 2 + LH869(z1, 1) * 0.34, { sz: z1, b: !0, a: "right" });
    yy += rh;
  });
  var lrh = y + h - yy;
  d.setFillColor("#12305f"); d.rect(ax + 0.4, yy, rw - 0.8, lrh - 0.4, "F");
  TX869(d, "Payment Received", ax + 4, yy + lrh / 2 + LH869(z2, 1) * 0.34, { sz: z2, b: !0, c: "#ffffff" });
  TX869(d, R7.recv, ax + rw - 4, yy + lrh / 2 + LH869(z2, 1) * 0.34, { sz: z2, b: !0, c: "#ffffff", a: "right" });
  return h;
}
function SG869(d, y, nm, dt, hh) {   /* ลายเซ็น 2 กรอบ · V.876 : hh = ความสูงกรอบ (ย่อได้ โดยข้อความไม่ทับ/ไม่ล้น) */
  var L = 12, W = 186, g = 4, w = (W - g) / 2, h = hh > 0 ? hh : 35;
  var tz = h >= 30 ? 10 : (h >= 26 ? 9 : 8.4), nz = h >= 30 ? 9 : 8, bz = h >= 30 ? 8 : 7.4;
  var pad = h >= 30 ? 3 : 2, blh = LH869(bz, 1.4);
  [0, 1].forEach(function (k) {
    var x = L + k * (w + g); BX869(d, x, y, w, h);
    var hy = y + pad + LH869(tz, 1) * 0.86;
    TX869(d, k ? "AUTHORIZED RECEIVER" : "PAYER SIGNATURE", x + 3.4, hy, { sz: tz, b: !0, c: "#12305f" });
    if (k) TX869(d, nm, x + 3.4, hy + LH869(nz, 1.5), { sz: nz, c: "#334155" });
    var ly = y + h - 2 * blh - pad * 0.5;
    d.setDrawColor("#64748b"); d.setLineWidth(0.8 * PT869); d.setLineDashPattern([0.8, 0.8], 0);
    d.line(x + 4, ly, x + w - 4, ly); d.setLineDashPattern([], 0);
    TX869(d, "Signature / Printed Name", x + w / 2, ly + blh * 0.85, { sz: bz, c: "#334155", a: "center" });
    TX869(d, k ? "Date: " + dt : "Date: ________ / ________ / ____________", x + 4, ly + blh * 1.85, { sz: bz });
  });
  return h;
}
function AM869(doc) {   /* ยอดเงิน — ใช้สูตร/ค่าของเดิมทุกตัว (ไม่คำนวณใหม่) */
  var items = doc.items || [];
  var sInv = doc.invoice_amount != null ? Number(doc.invoice_amount) : items.reduce(function (s, z) { return s + C795(z.invoice_amount); }, 0) / 100;
  var sW = doc.wht_amount != null ? Number(doc.wht_amount) : items.reduce(function (s, z) { return s + C795(z.wht_amount); }, 0) / 100;
  var sR = doc.total != null ? Number(doc.total) : items.reduce(function (s, z) { return s + C795(z.received); }, 0) / 100;
  var n7 = items.length > 0 && items.every(function (z) { return z && z.service_amount != null && z.service_amount !== ""; });
  var cS = 0, cI = 0, cW = 0;
  items.forEach(function (z) { cS += C795(z.service_amount); cI += C795(z.invoice_amount); cW += C795(z.wht_amount); });
  if (n7) { sInv = cI / 100; sW = cW / 100; sR = (cI - cW) / 100; }
  var rows = n7
    ? [["Service Amount", M795(cS / 100)], ["VAT 7%", M795((cI - cS) / 100)], ["Total Amount", M795(cI / 100)], ["Withholding Tax (3%)", "-" + M795(cW / 100)]]
    : [["Invoice Amount", M795(sInv)], ["Withholding Tax", M795(sW)]];
  return { n7: n7, cS: cS, cI: cI, cW: cW, sR: sR, rows: rows, recv: M795(sR), words: W795(sR), pm: PML795(doc.payment_method), tot: M795(n7 ? cS / 100 : sR) };
}
function DR869(d, JP, doc, lg, first) {   /* วาดใบเสร็จ 1 ฉบับลงเอกสารเดิม (A4 แนวตั้ง · ข้อความจริง + เส้นเวกเตอร์)
   V.876 : 25 รายการ/หน้าเสมอ (1-25 / 26-50 / ...) · พื้นที่ไม่พอให้ย่อความสูงแถวและส่วนท้าย ไม่ลดจำนวนรายการ */
  var I = doc.issuer || {}, C = doc.customer || {}, items = doc.items || [];
  var nm = String(I.nameEn || "").replace(HO795, "").trim(), R7 = AM869(doc);
  var BOT = 273, RHX = LH869(8.3, 1.35) + 3.6, HH = LH869(8.8, 1.2) + 3.8, TOTH = LH869(9, 1.2) + 4.2;
  /* วัดความสูงบล็อกคงที่ด้วยเอกสารชั่วคราว (ไม่พิมพ์) */
  var d0 = new JP({ orientation: "portrait", unit: "mm", format: "a4" }); NW869(d0);
  var hb = HD869(d0, I, lg), bh = BS869(d0, hb + 4.2, C, doc);
  var tTop = hb + 4.2 + bh + 4.2, avail = BOT - tTop - HH;
  var n = items.length, counts = PG856(n), N = counts.length, lastN = counts[N - 1];
  var LV = [1, 0.92, 0.84, 0.76, 0.7], kz = 1, SGH = 35, RH = RHX, q, rh, tail;
  for (q = 0; q < LV.length; q++) {
    kz = LV[q]; SGH = Math.max(24, 35 * kz);
    tail = TOTH + 4.2 + SM869(d0, 0, R7, kz) + 4.2 * kz + SGH;
    rh = RHX;
    if (N > 1) rh = Math.min(rh, avail / PP856);
    if (lastN > 0) rh = Math.min(rh, (avail - tail) / lastN);
    RH = rh;
    if (rh >= 4.8) break;
  }
  RH = Math.max(3, RH);
  var SZ = Math.max(5.6, Math.min(8.3, (RH - 1) / LH869(1, 1.35)));
  var a = 0;
  counts.forEach(function (kk, p) {
    if (p || !first) d.addPage("a4", "portrait");
    first = !1;
    var last = p === N - 1, rows = items.slice(a, a + kk), base = a; a += kk;
    var y = HD869(d, I, lg) + 4.2;
    y += BS869(d, y, C, doc) + 4.2;
    TR869(d, y, TH869, { h: HH, sz: 8.8, b: !0, c: "#ffffff", fill: "#12305f", bd: "#12305f", head: !0 }); y += HH;
    rows.forEach(function (z, j) {
      TR869(d, y, [String(base + j + 1), String(z.invoice_no == null ? "" : z.invoice_no), D795(z.invoice_date),
        String(z.description || "SERVICE CHARGE"), M795(R7.n7 ? z.service_amount : z.received)], { h: RH, sz: SZ });
      y += RH;
    });
    if (last) {
      TR869(d, y, ["TOTAL", R7.tot], { h: TOTH, sz: 9, b: !0, fill: "#e8f1fc", span: !0 }); y += TOTH + 4.2;
      y += SM869(d, y, R7, kz) + 4.2 * kz;
      SG869(d, y, nm, D795(doc.receipt_date), SGH);
    }
    FO869(d, nm, p + 1, N);
  });
  return nm;
}
async function MK869(docs) {   /* สร้าง PDF (1 ฉบับ หรือหลายฉบับเรียงตามลำดับเดิม) ด้วยตัวสร้างชุดเดียวกัน */
  var JP = await JS869(), list = Array.isArray(docs) ? docs : [docs];
  var I0 = (list[0] && list[0].issuer) || {}, lg = await LD869(String(I0.logo || "assets/img/nj-logo.png"));
  var d = new JP({ orientation: "portrait", unit: "mm", format: "a4", compress: !0 });
  NW869(d);
  var nm = "", j;
  for (j = 0; j < list.length; j++) nm = DR869(d, JP, list[j], lg, j === 0) || nm;
  d.setProperties({ title: "RECEIPT " + list.map(function (z) { return z.receipt_no || ""; }).join(" "), subject: "RECEIPT / TAX INVOICE", creator: nm });
  return d;
}
function UR869(d) { var b = d.output("blob"); return { blob: b, url: URL.createObjectURL(b) }; }
async function PR869(url) {   /* PRINT : พิมพ์จาก PDF ที่ฝังฟอนต์แล้ว (ไม่มีหัว–ท้ายเว็บ/URL · 100% Actual size) */
  return new Promise(function (res) {
    var old = document.getElementById("pr869"); old && old.remove();
    var f = document.createElement("iframe"); f.id = "pr869";
    f.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;opacity:0;border:0";
    f.src = url;
    f.onload = function () {
      setTimeout(function () {
        try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { try { window.open(url, "_blank"); } catch (z) {} }
        res();
      }, 350);
    };
    document.body.appendChild(f);
    setTimeout(res, 6000);
  });
}
async function CV869(url, host) {   /* PREVIEW : วาดหน้า PDF ชุดเดียวกันด้วย pdf.js (เห็นตรงกับไฟล์ที่พิมพ์/บันทึกทุกจุด) */
  var pdfjs = await PJ869L();
  var task = pdfjs.getDocument({ url: url }), pdf = await task.promise, j;
  host.innerHTML = "";
  for (j = 1; j <= pdf.numPages; j++) {
    var pg = await pdf.getPage(j), vp = pg.getViewport({ scale: 2 });
    var cv = document.createElement("canvas"); cv.width = vp.width; cv.height = vp.height;
    cv.className = "rcp869-cv"; cv.style.cssText = "width:210mm;height:297mm;display:block;margin:0 auto 12px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.15)";
    host.appendChild(cv);
    await pg.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
  }
}
async function PJ869L() {
  if (PJ869) return PJ869;
  await LS795("assets/vendor/pdf.min.js", function () { return !!(window.pdfjsLib || window["pdfjs-dist/build/pdf"]); });
  var L = window.pdfjsLib || window["pdfjs-dist/build/pdf"];
  try { L.GlobalWorkerOptions.workerSrc = "assets/vendor/pdf.worker.min.js"; } catch (e) {}
  PJ869 = L; return L;
}
async function PV869(opt, docs, groups, o) {   /* PREVIEW / PRINT / SAVE — PDF ชุดเดียวกันทั้งหมด */
  var d, u;
  try { d = await MK869(docs); u = UR869(d); }
  catch (e) { try { console.warn("V.869", e); } catch (z) {} k("สร้าง PDF ไม่สำเร็จ — แสดงรูปแบบเดิมชั่วคราว", "err"); PV813(opt); return; }
  var prev = opt.onClose;
  opt.html = '<div id="rcp869-host"></div>';
  opt.parts = groups;
  if (!(o.sample && o.printX)) opt.print = function () { return PR869(u.url); };
  if (!o.sample) opt.save = async function (dc, nm, b) {
    if (b && b.disabled) return; b && (b.disabled = !0);
    try { var one = await MK869(dc); one.save(String(nm || "RECEIPT") + ".pdf"); }
    catch (e) { k("ดาวน์โหลด PDF ไม่สำเร็จ", "err"); }
    finally { b && (b.disabled = !1); }
  };
  opt.onClose = function () { try { URL.revokeObjectURL(u.url); } catch (e) {} try { var f = document.getElementById("pr869"); f && f.remove(); } catch (e2) {} prev && prev(); };
  PV813(opt);
  try { await CV869(u.url, document.getElementById("rcp869-host")); }
  catch (e) { try { console.warn("CV869", e); } catch (z) {} k("แสดงตัวอย่างไม่สำเร็จ — กด SAVE PDF เพื่อเปิดไฟล์", "err"); }
}
async function PX869(ds, fname, b, save) {   /* ปุ่มพิมพ์ / SAVE PDF ในรายการ + หลังออกใบเสร็จ : ใช้ตัวสร้าง PDF ชุดเดียวกัน (RCP เท่านั้น) */
  var adv = (ds || []).some(function (d) { return d && d.kind === "ADV"; });
  if (adv || !ds || !ds.length) return !1;
  try {
    var d = await MK869(ds);
    if (save) { d.save(String(fname || "RECEIPT") + ".pdf"); return !0; }
    var u = UR869(d); await PR869(u.url);
    setTimeout(function () { try { URL.revokeObjectURL(u.url); } catch (e) {} }, 60000);
    return !0;
  } catch (e) { try { console.warn("PX869", e); } catch (z) {} return !1; }
}
/* ═══ V.880 · FINANCE → RECEIPT : ลูกค้า ↔ บริษัท สัมพันธ์กัน (แยกแท็บ รอรับชำระ / ใบเสร็จที่ออกแล้ว · แยกระบบใหม่ / ระบบเก่า)
   ข้อมูล = pairs880 ของ njacc_receipt_opts797 (RUN-880 · คู่ที่มีรายการจริง) · เลือกบริษัท → ลูกค้าเฉพาะที่มีรายการของบริษัทนั้น · เลือกลูกค้า → บริษัทเฉพาะของลูกค้านั้น
   ค่าที่เลือกไว้แต่ไม่มีรายการรองรับ = ล้าง (กลไก OP797 เดิม) · ยังไม่รัน RUN-880 = รายชื่อเดิมทั้งหมด ═══ */
function FP880(box, src, d, tab) {
  try {
    let P = d && d.pairs880 && d.pairs880[tab]; if (!Array.isArray(P)) return {};
    let val = (x) => (tab === "pending" || SRC837 === "XLS") && x && x.key ? "n:" + String(x.key) : (Array.isArray(x && x.ids) ? x.ids : []).map(String).filter(Boolean).join(",");
    let keyOf = (o) => { let s = box.querySelector('select.sel797[data-o797="' + o + '"]'), v = s ? String(s.value || "") : ""; if (!v) return ""; let x = (Array.isArray(src[o]) ? src[o] : []).find((x) => x && val(x) === v); return x && x.key != null ? String(x.key) : ""; };
    let kk = keyOf("companies"), ck = keyOf("customers"), R = {};
    if (kk) { R.customers = new Set(P.filter((p) => String(p[1]) === kk).map((p) => String(p[0]))); ck && !R.customers.has(ck) && (ck = ""); }
    if (ck) R.companies = new Set(P.filter((p) => String(p[0]) === ck).map((p) => String(p[1])));
    return R;
  } catch (e) { return {}; }
}
/* ═══ V.881 · FINANCE → RECEIPT : ปุ่ม "⟳ รีเฟรช" (รอรับชำระ / ใบเสร็จที่ออกแล้ว × ระบบใหม่ / ระบบเก่า) — สีน้ำเงิน · ต่อจาก ล้างค้นหา ก่อน EXPORT EXCEL
   โหลดรายการ / จำนวน / ยอดรวม / Pagination ใหม่จากฐานข้อมูลด้วยตัวโหลดเดิม (M / t.__ld811 · RPC เดิม) + ตัวเลือก Dropdown ใหม่ (OP797 force) · คงตัวกรอง / หน้า / แท็บ / ระบบ ที่ใช้อยู่
   ระหว่างโหลด = "กำลังรีเฟรช…" + กดซ้ำไม่ได้ · โหลดไม่สำเร็จ = ตัวโหลดเดิมแจ้งข้อผิดพลาดและคงรายการเดิม (ไม่ล้างตาราง) ═══ */
function RF881(t) {
  try {
    if (!document.getElementById("st881")) { let s = document.createElement("style"); s.id = "st881";
      s.textContent = ".btn.rf881{background:#2563eb!important;border:1px solid #2563eb!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.rf881:hover:not(:disabled){background:#1d4ed8!important;border-color:#1d4ed8!important}.btn.rf881:disabled{opacity:.65;cursor:wait}"; document.head.appendChild(s); }
    [["#rp-rf881", () => M(t)], ["#rc-rf881", () => t.__ld811 && t.__ld811()]].forEach(([id, ld]) => {
      let b = t.querySelector(id); if (!b || b.__rf881) return; b.__rf881 = 1;
      b.onclick = async (ev) => {
        ev.preventDefault(); if (b.disabled) return; let t0 = b.textContent; b.disabled = !0; b.setAttribute("aria-busy", "true"); b.textContent = "กำลังรีเฟรช…";
        try { await Promise.all([ld(), OP797(t, !0)]); } catch (e) { try { R(e); } catch (_) {} }
        finally { b.disabled = !1; b.removeAttribute("aria-busy"); b.textContent = t0; }
      };
    });
  } catch (e) {}
}

/* ═══ V.925 (RUN-925) · FINANCE → RECEIPT : แท็บที่ 3 "รายการย่อยชำระ" (READ-ONLY)
   แผงอยู่ใน #rc-sub925 · โมดูลกลาง sub925 (adv-legacy-L836.js) · ระบบตามแถบ "ข้อมูล :" เดิม (SRC837) · สลับแท็บ / ระบบ = วาดใหม่ → ตัวกรองเริ่มต้นใหม่ + โหลดทันที
   แท็บรอรับชำระ / ใบเสร็จที่ออกแล้ว และ FLOW เดิมไม่เปลี่ยน ═══ */
function SB925(t) {
  let h = t && t.querySelector("#rc-sub925"); if (!h) return;
  import("./adv-legacy-L836.js").then((m) => {
    t.isConnected && I === "sub925" && m.sub925(h, { menu: "RECEIPT", sys: SRC837 === "XLS" ? "xls" : "new", reset: !0,
      onCount: (nn) => { let z = t.querySelector('[data-rtab="sub925"] .n925'); z && (z.textContent = Number(nn || 0).toLocaleString("th-TH")); } });
  }).catch((e) => { h.innerHTML = '<div class="card empty">โหลดรายการย่อยชำระไม่สำเร็จ — ' + i(String(e && e.message || e)) + "</div>"; });
}

/* ═══ V.931 (RUN-931) · FINANCE → RECEIPT : แท็บ "ฉบับร่าง (DRAFT)" — ระบบใหม่ / ระบบเก่า ตามแถบย่อยเดิม (SRC837)
   รายการ : njacc_rdf931_list · เปิด / แก้ไข / ดูตัวอย่าง / POST = หน้าต่างออกใบเสร็จเดิม (RO795 · ข้อมูลตรวจใหม่จาก Server ทุกครั้งที่เปิด) · ลบ = njacc_rdf931_delete (INVOICE กลับไปรอรับชำระ)
   ฉบับร่างไม่ออกเลข RCP / ADV และไม่ตัดยอดรับชำระ · POST = ฟังก์ชันออกใบเสร็จเดิมในธุรกรรมเดียวกับการปิดฉบับร่าง ═══ */
var DQ931 = { q: "", page: 1, size: 20 };
function ST931() {
  if (document.getElementById("st931")) return;
  let s = document.createElement("style"); s.id = "st931";
  s.textContent = ".n931{display:inline-block;margin-left:6px;padding:0 7px;border-radius:999px;background:rgba(180,83,9,.16);font-size:11.5px;font-weight:700;line-height:18px}.rep-tab.active .n931{background:rgba(255,255,255,.28)}.n931:empty{display:none}"
    + ".rdf931-bn{margin:0 0 10px;padding:8px 12px;border:1px solid #F5A623;background:#FFF7E6;color:#92400e;border-radius:8px;font-size:13px}.rdf931-dt{color:#b91c1c;font-weight:700}"
    + ".btn.rdf931-sv{background:#2563EB!important;border:1px solid #2563EB!important;color:#fff!important;font-weight:700}.btn.rdf931-sv:disabled{opacity:.5}.btn.rdf931-po{background:#15803D!important;border-color:#15803D!important;color:#fff!important;font-weight:700}.btn.rdf931-po:disabled{opacity:.5}"
    + ".rdf931-foot{flex-wrap:wrap;gap:8px}.btn.rdf931-rm{min-width:0;padding:0 8px;height:26px;line-height:1;border:1px solid #fca5a5!important;background:#fff!important;color:#b91c1c!important;font-weight:700}"
    + ".df931-t td,.df931-t th{white-space:nowrap}.df931-t td.df931-c{white-space:normal;min-width:160px;max-width:300px}.df931-s{display:block;font-size:12px;color:#64748b}.rcp898 .fbar #df931-go{background:#1D4ED8!important;border-color:#1D4ED8!important;color:#fff!important}.df931-a{display:flex;gap:6px;flex-wrap:nowrap}.df931-a .btn{height:30px;padding:0 8px;font-size:12.5px;font-weight:700;white-space:nowrap}"
    + ".btn.df931-op{background:#fff!important;border:1px solid #B45309!important;color:#B45309!important}.btn.df931-pv{background:#fff!important;border:1px solid #17365D!important;color:#17365D!important}.btn.df931-po{background:#15803D!important;border:1px solid #15803D!important;color:#fff!important}.btn.df931-dl{background:#fff!important;border:1px solid #dc2626!important;color:#dc2626!important}"
    + ".df931-info{font-size:13px;color:#475569;margin-left:auto}.df931-pg{display:flex;gap:8px;align-items:center;justify-content:flex-end;padding:8px 4px;font-size:13px}.df931-no{font-weight:700;color:#B45309}.df931-miss{color:#b91c1c}"
    + "@media (max-width:640px){.rdf931-foot .btn{flex:1 1 45%}.df931-info{margin-left:0;flex:1 1 100%}}";
  document.head.appendChild(s);
}
function NB931(t, r) { let z = t && t.querySelector('[data-rtab="drf931"] .n931'); if (!z) return; let n = r && r.counts ? Number(r.counts[SRC837] || 0) : null; z.textContent = n == null ? "" : n.toLocaleString("th-TH"); }
function NC931(t) { ST931(); V("njacc_rdf931_list", { p: { src837: SRC837, page: 1, size: 1 } }).then((r) => { t && t.isConnected && NB931(t, r); }).catch(() => {}); }   /* จำนวนบนแท็บ (ยังไม่รัน RUN-931 = ไม่แสดง) */
function DR931(t) { try { t && t.isConnected && (I === "drf931" ? DF931(t, !0) : NC931(t)); } catch (e) {} }
function DT931(v) { try { let d = new Date(v); if (isNaN(d)) return ""; return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: !1 }).format(d).replace(",", ""); } catch (e) { return ""; } }
async function DF931(t, keep) {
  ST931(); let h = t && t.querySelector("#rc-drf931"); if (!h) return;
  if (!keep) { DQ931.q = ""; DQ931.page = 1; }
  let can = CAN795();
  if (!h.__b931) {
    h.__b931 = 1;
    h.innerHTML = `<div class="ch-panel"><div class="fbar"><input class="inp" id="df931-q" placeholder="เลขฉบับร่าง / ลูกค้า / INVOICE" title="ค้นหา เลขฉบับร่าง / ลูกค้า / INVOICE No."><button type="button" class="btn btn-o btn-sm" id="df931-go">ค้นหา</button><button type="button" class="btn btn-o btn-sm clr797" id="df931-clr">ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" id="df931-rf" title="โหลดรายการฉบับร่างล่าสุดจากฐานข้อมูล">⟳ รีเฟรช</button><span class="df931-info" id="df931-info"></span></div>`
      + `<div class="tbl-wrap lp-scroll"><table class="tbl df931-t"><thead><tr><th class="center">ลำดับ</th><th>เลขฉบับร่าง</th><th class="center">จัดการ</th><th>ลูกค้า</th><th class="r">INVOICE</th><th class="center">RCP / ADV (ฉบับ)</th><th class="r">Payment Received</th><th class="r">Advance Amount</th><th>วันที่ใบเสร็จ / วิธีรับชำระ</th><th>บันทึกล่าสุด</th></tr></thead><tbody id="df931-tb"></tbody></table></div><div class="df931-pg" id="df931-pg"></div></div>`;
    let go = () => { DQ931.q = h.querySelector("#df931-q").value.trim(); DQ931.page = 1; DF931(t, !0); };
    h.querySelector("#df931-go").onclick = go;
    h.querySelector("#df931-q").onkeydown = (ev) => { ev.key === "Enter" && go(); };
    h.querySelector("#df931-clr").onclick = () => { h.querySelector("#df931-q").value = ""; go(); };
    h.querySelector("#df931-rf").onclick = () => DF931(t, !0);
    h.addEventListener("click", async (ev) => {
      let b = ev.target.closest && ev.target.closest("[data-d931],[data-pg931]"); if (!b || !h.contains(b) || b.disabled) return;
      ev.preventDefault();
      if (b.dataset.pg931) { DQ931.page = Math.max(1, DQ931.page + Number(b.dataset.pg931)); DF931(t, !0); return; }
      if (h.__busy931) return; h.__busy931 = 1; b.disabled = !0;
      try {
        let act = b.dataset.d931, id = b.dataset.id;
        if (act === "del") {
          if (!(await Y("ลบฉบับร่าง", "ต้องการลบฉบับร่าง " + (b.dataset.no || "") + " ใช่หรือไม่ — INVOICE ในฉบับร่างนี้จะกลับไปอยู่ที่ รอรับชำระ (ไม่กระทบ INVOICE และใบเสร็จที่ออกแล้ว)"))) return;
          await V("njacc_rdf931_delete", { p: { id, ver: Number(b.dataset.ver) } });
          k("ลบฉบับร่าง " + (b.dataset.no || "") + " แล้ว — INVOICE กลับไปรอรับชำระ", "ok"); await DF931(t, !0); return;
        }
        let d = await V("njacc_rdf931_get", { p: { id } });
        if (!d || d.status !== "DRAFT") { k(d && d.status === "POSTED" ? "ฉบับร่างนี้ POST ออกเลขใบเสร็จไปแล้ว — ดูได้ที่แท็บ ใบเสร็จที่ออกแล้ว" : "ไม่พบฉบับร่างนี้ (อาจถูกลบแล้ว)", "err"); await DF931(t, !0); return; }
        let w = await RO795(t, d);
        if (w && act !== "open") { w.preview() ? act === "post" && k("ตรวจสอบตัวอย่างแล้วกด SAVE เพื่อ POST ออกเลขใบเสร็จ", "ok") : k("ยังดูตัวอย่าง / POST ไม่ได้ — กรุณาเลือกวันที่ใบเสร็จและวิธีรับชำระ และแก้รายการที่มีปัญหาให้ครบก่อน", "err"); }
      } catch (e) { k("ดำเนินการไม่สำเร็จ — " + RE795(e), "err"); DF931(t, !0); }
      finally { h.__busy931 = 0; b.isConnected && (b.disabled = !1); }
    });
  }
  let tb = h.querySelector("#df931-tb"), info = h.querySelector("#df931-info"), pg = h.querySelector("#df931-pg"), qi = h.querySelector("#df931-q");
  qi && document.activeElement !== qi && (qi.value = DQ931.q);
  let sq = (h.__sq931 = (h.__sq931 || 0) + 1);
  tb.innerHTML = '<tr><td colspan="10" class="load-row"><div class="spin"></div></td></tr>';
  try {
    let r = await V("njacc_rdf931_list", { p: { src837: SRC837, q: DQ931.q || null, page: DQ931.page, size: DQ931.size } });
    if (sq !== h.__sq931 || !h.isConnected) return;
    let rows = r && r.rows || [], total = Number(r && r.total || 0), pages = Math.max(1, Math.ceil(total / DQ931.size));
    if (!rows.length && DQ931.page > 1) { DQ931.page = pages; return DF931(t, !0); }
    NB931(t, r);
    info.textContent = "ฉบับร่าง " + total.toLocaleString("th-TH") + " รายการ (" + (SRC837 === "XLS" ? "ระบบเก่า" : "ระบบใหม่") + ") · ยังไม่ออกเลขใบเสร็จ";
    tb.innerHTML = rows.length ? rows.map((o, n) => `<tr><td class="center">${(DQ931.page - 1) * DQ931.size + n + 1}</td><td class="df931-no">${i(o.draft_label || "")}${S997(o, 1)}</td><td>${can ? `<div class="df931-a"><button type="button" class="btn btn-sm df931-op" data-d931="open" data-id="${i(o.id)}" title="เปิดดู / แก้ไข / บันทึกเพิ่มเติม">เปิด / แก้ไข</button><button type="button" class="btn btn-sm df931-pv" data-d931="pv" data-id="${i(o.id)}" title="ดูตัวอย่าง PDF (SAMPLE · ยังไม่ออกเลข)">👁️ ดูตัวอย่าง</button><button type="button" class="btn btn-sm df931-po" data-d931="post" data-id="${i(o.id)}" title="POST ออกเลขใบเสร็จ">🟢 POST</button><button type="button" class="btn btn-sm df931-dl" data-d931="del" data-id="${i(o.id)}" data-ver="${Number(o.ver)}" data-no="${i(o.draft_label || "")}" title="ลบฉบับร่าง — INVOICE กลับไปรอรับชำระ">ลบ</button></div>` : ""}</td><td class="df931-c">${i(o.customer_names || "-")}</td><td class="r">${Number(o.item_count || 0).toLocaleString("th-TH")}</td><td class="center">${Number(o.rcp_count || 0)} / ${Number(o.adv_count || 0)}</td><td class="r">${M795(o.total_received)}</td><td class="r">${M795(o.total_advance)}</td><td>${o.receipt_date ? D795(o.receipt_date) : '<span class="df931-miss">ยังไม่ระบุวันที่</span>'}<span class="df931-s">${o.payment_method ? i(PML795(o.payment_method)) : '<span class="df931-miss">ยังไม่ระบุวิธีรับชำระ</span>'}</span></td><td>${DT931(o.updated_at)}<span class="df931-s">${i(o.updated_by_name || o.created_by_name || "")}</span></td></tr>`).join("")
      : `<tr><td colspan="10" class="empty">${DQ931.q ? "ไม่พบฉบับร่างตามคำค้นหา" : "ยังไม่มีฉบับร่าง — เลือก INVOICE ที่แท็บ รอรับชำระ แล้วกด “บันทึกฉบับร่าง (SAVE DRAFT)”"}</td></tr>`;
    pg.innerHTML = total > DQ931.size ? `<button type="button" class="btn btn-o btn-sm" data-pg931="-1"${DQ931.page <= 1 ? " disabled" : ""}>‹ ก่อนหน้า</button><span>หน้า ${DQ931.page} / ${pages}</span><button type="button" class="btn btn-o btn-sm" data-pg931="1"${DQ931.page >= pages ? " disabled" : ""}>ถัดไป ›</button>` : "";
  } catch (e) {
    if (sq !== h.__sq931 || !h.isConnected) return;
    info.textContent = ""; pg.innerHTML = ""; tb.innerHTML = '<tr><td colspan="10" class="empty">โหลดรายการฉบับร่างไม่สำเร็จ — ' + i(RE795(e)) + "</td></tr>";
  }
}
/* ═══ V.942 (RUN-941) · FINANCE — RECEIPT แท็บ "ยกเลิก" : รายการที่ CANCEL จาก ACCOUNTING — SERVICE / ADVANCE เท่านั้น (njacc_acc941_list · อ่านอย่างเดียว)
   หัวตาราง / ตัวกรองชุดเดียวกับ "รอรับชำระ" (ค้นหาทั่วไป · ลูกค้า · บริษัท · INVOICE NO. · Customer Job No.) + สถานะ · ประเภทต้นทาง · เลขงาน · เหตุผล · ผู้ยกเลิก · วันเวลา
   ไม่มีช่องเลือก = ออกใบเสร็จ / รับชำระไม่ได้ · ระบบเก่า (UPLOAD EXCEL) ไม่มีรายการ ═══ */
var X942 = { q: "", cust: "", comp: "", inv: "", cjob: "", src: "", page: 1, size: 20 }, O942 = null, Q942 = 0;
function ST942() { try { if (document.getElementById("st941r")) return; let s = document.createElement("style"); s.id = "st941r";
  s.textContent = ".p942x .fbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.p942x .fbar .inp[data-x941=q]{flex:1 1 260px;min-width:200px}.p942x .fbar .sel{max-width:240px}"
    + ".nt941{font-size:13px;color:#9F1239;background:#FFF1F2;border:1px solid #FECDD3;border-radius:8px;padding:7px 10px;margin-top:8px}#rc-cx941 .nt941{display:none!important}/* V.1015 : FINANCE — RECEIPT > ยกเลิก ซ่อนแถบข้อความกำกับ (เฉพาะเมนูนี้ · FINANCE — ADVANCE ใช้ #cx1011 ไม่กระทบ) */"
    + ".st941{display:inline-block;background:#FFE4E6;color:#BE123C;font-weight:800;border-radius:999px;padding:2px 10px;font-size:12px;white-space:nowrap}"
    + ".sr941{display:inline-block;font-weight:700;font-size:12px;border-radius:6px;padding:2px 8px;white-space:nowrap}.sr941.s{background:#DBEAFE;color:#1D4ED8}.sr941.a{background:#FFEDD5;color:#C2410C}"
    + ".tbl941 td.rs941{min-width:200px;max-width:360px;white-space:normal;color:#9F1239;font-weight:600}.tbl941 td.dt941{white-space:nowrap}";
  document.head.appendChild(s); } catch (e) {} }
function DT942(v) { try { if (!v) return "-"; let d = new Date(v); if (isNaN(d)) return "-"; let z = new Date(d.getTime() + 7 * 3600e3), p = (x) => String(x).padStart(2, "0");
  return p(z.getUTCDate()) + "/" + p(z.getUTCMonth() + 1) + "/" + z.getUTCFullYear() + " " + p(z.getUTCHours()) + ":" + p(z.getUTCMinutes()); } catch (e) { return "-"; } }
/* ═══ V.1011 (local1011 · RUN-1011) · แท็บ "ยกเลิก" แยกตามประเภท INVOICE — ใช้ตาราง / ตัวกรอง / RPC เดิม (njacc_acc941_list · อ่านอย่างเดียว)
   FINANCE — RECEIPT > ยกเลิก = src941 "SERVICE" (CANCEL จาก ACCOUNTING — SERVICE เท่านั้น) · FINANCE — ADVANCE > ยกเลิก = src941 "ADVANCE" (cancelTab1011 → หน้า charge-page)
   ส่ง src941 ทุกครั้ง : โหลดรายการ / จำนวนบนแท็บ / ค้นหา / กรองลูกค้า-บริษัท / เปลี่ยนหน้า / รีเฟรช · ไม่มีตัวเลือกสลับประเภทข้ามเมนู · State ตัวกรองแยกกันต่อเมนู
   เปิดหน้าค้างไว้ : njacc:jobs-changed (Realtime เดิม) / กลับมาที่แท็บ = โหลดจำนวน + รายการใหม่เอง (RT1011) ═══ */
var K1011 = { SERVICE: { X: X942, O: null, Q: 0, src: "SERVICE", lb: "ACCOUNTING — SERVICE", fn: "FINANCE — RECEIPT", xls: () => SRC837 === "XLS", s837: () => SRC837, cnt: null },
              ADVANCE: { X: { q: "", cust: "", comp: "", inv: "", cjob: "", src: "", page: 1, size: 20 }, O: null, Q: 0, src: "ADVANCE", lb: "ACCOUNTING — ADVANCE", fn: "FINANCE — ADVANCE", xls: () => !1, s837: () => "ACC", cnt: null } };
function PQ942(size, k) {
  let c = K1011[k || "SERVICE"], X = c.X, o = { company_group: "NJ", src837: c.s837(), src941: c.src, page: size ? 1 : X.page, size: size || X.size };
  X.q && (o.q = X.q); X.cust && (o.f833_customer_names = [X.cust]); X.comp && (o.f833_company_names = [X.comp]);
  X.inv && (o.f678_invoice = X.inv); X.cjob && (o.f678_cjob = X.cjob); return o;
}
function NS1011(c, t, v) { try { if (c.cnt) { c.cnt(v || 0); return; } let z = t && t.querySelector('[data-rtab="cx941"] .n941'); z && z.isConnected && (z.textContent = v ? Number(v).toLocaleString("th-TH") : ""); } catch (e) {} }
async function NC942(t, k) { try { let c = K1011[k || "SERVICE"]; if (!c.cnt && !(t && t.querySelector('[data-rtab="cx941"] .n941'))) return; if (c.xls()) { NS1011(c, t, 0); return; }
  let r = await V("njacc_acc941_list", { p: { company_group: "NJ", src837: c.s837(), src941: c.src, page: 1, size: 1 } }); NS1011(c, t, r && r.total); } catch (e) {} }
function CX942(t, k, bx) {
  let c = K1011[k || "SERVICE"], X = c.X, box = bx || t.querySelector("#rc-cx941"); if (!box) return; ST942();
  let opt = (list, cur, all) => `<option value="">${all}</option>` + (list || []).map((x) => `<option value="${i(x)}"${x === cur ? " selected" : ""}>${i(x)}</option>`).join("");
  box.innerHTML = `<div class="ch-panel"><div class="fbar">
      <input class="inp" data-x941="q" value="${i(X.q)}" placeholder="ค้นหา INVOICE / เลขงาน / ลูกค้า / Customer Job No. / เลขใบขน / เหตุผล" title="ค้นหาทั่วไป (บางส่วนได้)">
      <select class="sel" data-x941="cust" title="ค้นหาลูกค้า">${opt(c.O && c.O.customers, X.cust, "ลูกค้าทั้งหมด")}</select>
      <select class="sel" data-x941="comp" title="ค้นหาบริษัท">${opt(c.O && c.O.companies, X.comp, "บริษัททั้งหมด")}</select>
      <input class="inp inp678" data-x941="inv" value="${i(X.inv)}" placeholder="INVOICE NO." title="ค้นหา INVOICE NO. (บางส่วนของข้อความได้)">
      <input class="inp inp678" data-x941="cjob" value="${i(X.cjob)}" placeholder="Customer Job No." title="ค้นหา Customer Job No. (บางส่วนของข้อความได้)">
      <button class="btn btn-o btn-sm" id="cx941-go">ค้นหา</button><button type="button" class="btn btn-o btn-sm clr797" id="cx941-clr" title="คืนค่าตัวกรองทั้งหมดเป็นค่าเริ่มต้น">ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" id="cx941-rf" title="โหลดรายการล่าสุดจากฐานข้อมูล">⟳ รีเฟรช</button></div>
    <div class="nt941">${i(c.fn)} → ยกเลิก : รายการ ${i(c.src)} ที่ยกเลิกแล้วทั้งหมด — CANCEL จาก ${i(c.lb)} ทุกสถานะ (มี / ไม่มี INVOICE NJ · POST / ยังไม่ POST · INVOICE รวม) และรายการเก่าที่ยกเลิก JOB หลัง UNPOST (ดูช่อง ประเภทต้นทาง) · อ่านอย่างเดียว · ไม่อยู่ในรายการรอรับชำระ และ${c.src === "ADVANCE" ? "ออก ADVANCE PDF / PAY / รับชำระไม่ได้" : "ออกใบเสร็จ / รับชำระไม่ได้"}</div>
    <div class="card mt-2" id="cx941-pgn"></div>
    <div class="tbl-wrap lp-scroll"><table class="tbl tbl941"><thead><tr><th>สถานะ</th><th>ประเภทต้นทาง</th><th>สถานะก่อนยกเลิก</th><th>เลขงาน</th>${RH522}<th>เหตุผลการยกเลิก</th><th>ผู้ยกเลิก</th><th>วันและเวลาที่ยกเลิก</th></tr></thead>
      <tbody id="cx941-tb"><tr><td colspan="40" class="load-row"><div class="spin"></div></td></tr></tbody></table></div></div>`;
  let rd = () => { box.querySelectorAll("[data-x941]").forEach((x) => { X[x.dataset.x941] = String(x.value || "").trim(); }); };
  let go = () => { rd(); X.page = 1; LD942(t, box, k); };
  box.__rf1011 = () => { box.isConnected && LD942(t, box, k, !0); };   /* โหลดใหม่ (คงหน้า / ตัวกรองที่ค้นหาไว้) — ใช้กับ Realtime / กลับมาที่แท็บ */
  box.querySelector("#cx941-go").onclick = go;
  box.querySelector("#cx941-rf").onclick = () => { rd(); LD942(t, box, k); NC942(t, k); };
  box.querySelector("#cx941-clr").onclick = () => { box.querySelectorAll("[data-x941]").forEach((x) => { x.value = ""; }); go(); };
  let tm = 0; box.querySelector(".fbar").addEventListener("input", (e) => { if (!e.target.dataset || !e.target.dataset.x941 || e.target.tagName === "SELECT") return; clearTimeout(tm); tm = setTimeout(go, 300); });
  box.querySelector(".fbar").addEventListener("change", (e) => { e.target.tagName === "SELECT" && e.target.dataset.x941 && go(); });
  box.querySelector(".fbar").addEventListener("keydown", (e) => { e.key === "Enter" && e.target.dataset && e.target.dataset.x941 && (e.preventDefault(), go()); });
  LD942(t, box, k);
}
async function LD942(t, box, k, quiet) {
  let c = K1011[k || "SERVICE"], X = c.X, tb = box.querySelector("#cx941-tb"), nc = box.querySelectorAll("thead th").length, my = ++c.Q;
  if (c.xls()) { tb.innerHTML = `<tr><td colspan="${nc}" class="empty">ระบบเก่า (UPLOAD EXCEL) ไม่มีรายการ CANCEL จาก ACCOUNTING</td></tr>`; box.querySelector("#cx941-pgn").innerHTML = ""; NS1011(c, t, 0); return; }
  quiet || (tb.innerHTML = `<tr><td colspan="${nc}" class="load-row"><div class="spin"></div></td></tr>`);
  try {
    let r = await V("njacc_acc941_list", { p: PQ942(0, k) }); if (my !== c.Q || !box.isConnected) return;
    if (r && r.opts) { c.O = r.opts; let fill = (kk, all) => { let sel = box.querySelector(`select[data-x941="${kk}"]`); if (!sel) return; let cur = sel.value, L = (kk === "cust" ? c.O.customers : c.O.companies) || [];
      let h = `<option value="">${all}</option>` + L.map((x) => `<option value="${i(x)}">${i(x)}</option>`).join(""); if (sel.__h941 !== h) { sel.__h941 = h; sel.innerHTML = h; } sel.value = L.includes(cur) ? cur : ""; };
      fill("cust", "ลูกค้าทั้งหมด"); fill("comp", "บริษัททั้งหมด"); }
    let rows = (r && r.rows || []).filter((o) => String(o.charge_type || "").toUpperCase() === c.src);   /* กันรายการข้ามประเภท (ฐานข้อมูลที่ยังไม่รัน RUN-1011 ก็กรอง src941 อยู่แล้ว) */
    tb.innerHTML = rows.map((o) => `<tr data-inv941="${i(o.invoice_id || "")}" data-job941="${i(o.job_id || "")}"><td class="center"><span class="st941">CANCELLED</span></td>`
      + `<td><span class="sr941 ${o.charge_type === "ADVANCE" ? "a" : "s"}">${i(o.source_label || (o.charge_type === "ADVANCE" ? "ACCOUNTING — ADVANCE" : "ACCOUNTING — SERVICE"))}</span></td>`
      + `<td class="sb1017">${i(o.status_before || "-")}</td>`   /* V.1017 : สถานะก่อนยกเลิก */
      + `<td class="nowrap t-b">${i(o.job_no || "-")}</td>${RR522(o).replace(/<span class="t-3">[^<]*<\/span>/, (m) => o.invoice_no ? m : '<span class="t-3">-</span>')}`   /* V.1017 : ไม่มี INVOICE NJ = "-" */
      + `<td class="rs941">${i(o.cancel_reason || "-")}</td><td class="nowrap">${i(o.cancelled_by_name || "-")}</td><td class="dt941">${DT942(o.cancelled_at)}</td></tr>`).join("")
      || `<tr><td colspan="${nc}" class="empty">ไม่มีรายการที่ยกเลิก</td></tr>`;
    B(box.querySelector("#cx941-pgn"), { page: r && r.page || 1, size: r && r.size || X.size, total: r && r.total || 0 }, ({ page: pg, size: sz }) => { X.page = pg; X.size = sz; LD942(t, box, k); }, { lp: !0 });
    !X.q && !X.cust && !X.comp && !X.inv && !X.cjob && NS1011(c, t, r && r.total);
  } catch (e) {
    if (my !== c.Q || !box.isConnected) return;
    let m = String(e && (e.message || e.code) || e || "");
    tb.innerHTML = `<tr><td colspan="${nc}" class="empty">โหลดข้อมูลไม่สำเร็จ — ${i(/njacc_acc941_list|PGRST202|schema cache/i.test(m) ? "ระบบยังไม่พร้อม (ต้องรัน RUN-941)" : m)}</td></tr>`;
  }
}
/* FINANCE — RECEIPT เปิดค้างไว้ : มี JOB เปลี่ยน (Realtime เดิม njacc:jobs-changed) / กลับมาที่แท็บ → จำนวนบนแท็บ "ยกเลิก" + รายการ (ถ้าเปิดแท็บยกเลิกอยู่) อัปเดตเอง · รวมเหตุการณ์ถี่ ๆ เป็นครั้งเดียว */
function RT1011(t, tab) {
  if (!t || t.__rt1011) return; t.__rt1011 = 1; let tm = 0, pend = !1;
  let off = () => { window.removeEventListener("njacc:jobs-changed", on); document.removeEventListener("visibilitychange", vis); };
  let go = () => { tm = 0; if (!t.isConnected) { off(); return; } if (document.hidden) { pend = !0; return; }
    try { let box = t.querySelector("#rc-cx941"); if (tab() === "cx941" && box && box.__rf1011) box.__rf1011(); else NC942(t, "SERVICE"); } catch (e) {} };
  let on = () => { if (!t.isConnected) { off(); return; } tm || (tm = setTimeout(go, 1500)); };
  let vis = () => { if (!t.isConnected) { off(); return; } if (!document.hidden && pend) { pend = !1; go(); } };
  window.addEventListener("njacc:jobs-changed", on); document.addEventListener("visibilitychange", vis);
}
/* FINANCE — ADVANCE > ยกเลิก (เรียกจาก charge-page · แผง p) */
function AX1011(p, cfg) {
  let c = K1011.ADVANCE; c.xls = () => !!(cfg && cfg.xls); c.cnt = cfg && cfg.onCount || null;
  if (cfg && cfg.q) { Object.assign(c.X, { q: String(cfg.q), cust: "", comp: "", inv: "", cjob: "", page: 1 }); }   /* V.1013 : คำค้นจาก Global Search */
  p.classList.add("p942x"); CX942(p, "ADVANCE", p);
}

/* ===== V.983 (local983) : FINANCE -> RECEIPT — Freeze Columns + Sticky Header =====
   - ตรึง 5 คอลัมน์แรกที่มองเห็นจริง (แท็บ รอออกใบเสร็จ = Checkbox / INVOICE NJ / DATE / ลูกค้า / บริษัท INVOICE)
   - ตรึงหัวตารางด้านบน และให้จุดตัดหัวตาราง x คอลัมน์ที่ตรึง อยู่กับที่ทั้งสองทิศทาง
   - ใช้กับตารางรายการของเมนูนี้ทุกแท็บ (รอออกใบเสร็จ #rp-tbody · ออกใบเสร็จแล้ว #rc-tbody)
   - ถ้าคอลัมน์ที่ตรึงรวมกันกว้างเกิน 55% ของพื้นที่ตาราง จะลดจำนวนลงอัตโนมัติ (เหลืออย่างน้อย 2)
   - ไม่แตะ Checkbox, ค้นหา, ตัวกรอง, แบ่งหน้า, ออกใบเสร็จ, PRINT, EXPORT, สิทธิ์ และเมนูอื่น */
var FZ983W = 0, FZ983L = [];
function ST983() {
  try {
    if (document.getElementById("st983-css")) return;
    var e = document.createElement("style"); e.id = "st983-css";
    e.textContent =
        "table.tbl.fz983>thead>tr>th{position:sticky;top:0;z-index:6}"
      + "table.tbl.fz983 th.fz983,table.tbl.fz983 td.fz983{position:sticky;left:var(--fz983-x,0px);background:var(--surface);z-index:3}"
      + "table.tbl.fz983>thead>tr>th.fz983{z-index:9;background:#EEF4FC}"
      + "table.tbl.fz983 tbody tr:hover td.fz983{background:var(--blue-50)}"
      + "table.tbl.fz983 th.fz983-end,table.tbl.fz983 td.fz983-end{box-shadow:6px 0 6px -6px rgba(15,23,42,.18)}";
    document.head.appendChild(e);
  } catch (x) {}
}
function FZ983one(tb, want) {
  if (!tb || tb.__fz983) return;
  tb.__fz983 = 1; ST983();
  var run = function () {
    try {
      if (!tb.isConnected) return;
      var ths = [].slice.call(tb.querySelectorAll("thead>tr>th")), vis = [], w = [], i;
      for (i = 0; i < ths.length && vis.length < want; i++) {
        if (ths[i].hidden) continue;
        var bw = ths[i].getBoundingClientRect().width;
        if (bw > 0) { vis.push(i); w.push(bw); }
      }
      [].forEach.call(tb.querySelectorAll("th.fz983,td.fz983"), function (c) {
        c.classList.remove("fz983", "fz983-end"); c.style.removeProperty("--fz983-x");
      });
      var wrap = tb.parentElement, room = wrap ? wrap.clientWidth : 0, actw = 0;
      try { var ac = tb.querySelector("thead>tr>th.col-act"); if (ac && !ac.hidden) actw = ac.getBoundingClientRect().width; } catch (x) {}
      if (room > 0) {
        var cap = Math.max(0, room - actw) * 0.55, sum = function () { var t2 = 0, m2; for (m2 = 0; m2 < vis.length; m2++) t2 += w[m2]; return t2; };
        while (vis.length > 2 && sum() > cap) { vis.pop(); w.pop(); }
      }
      if (vis.length < 2) { tb.classList.remove("fz983"); return; }
      var xs = [], acc = 0, j;
      for (j = 0; j < vis.length; j++) { xs.push(acc - j); acc += w[j]; }
      var mark = function (cs) {
        for (var m = 0; m < vis.length; m++) {
          var c = cs[vis[m]]; if (!c) return;
          c.classList.add("fz983"); if (m === vis.length - 1) c.classList.add("fz983-end");
          c.style.setProperty("--fz983-x", xs[m] + "px");
        }
      };
      tb.classList.add("fz983"); mark(ths);
      [].forEach.call(tb.querySelectorAll("tbody>tr"), function (tr) {
        var cs = [].slice.call(tr.children);
        if (cs.length === ths.length && !cs[0].hasAttribute("colspan")) mark(cs);
      });
    } catch (x) {}
  };
  var tick = 0, go = function () { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; run(); }); };
  FZ983L.push(go);
  try { new MutationObserver(go).observe(tb, { childList: true, subtree: true }); } catch (x) {}
  try { if (window.ResizeObserver) new ResizeObserver(go).observe(tb); } catch (x) {}
  if (!FZ983W) { FZ983W = 1; try { window.addEventListener("resize", function () { FZ983L.forEach(function (f) { try { f(); } catch (y) {} }); }); } catch (x) {} }
  go();
}
function FZ983(root) {
  try {
    if (!root) return;
    ["#rp-tbody", "#rc-tbody"].forEach(function (sel) {
      var tbody = root.querySelector(sel); if (!tbody) return;
      var tb = tbody.parentElement;
      while (tb && String(tb.tagName || "").toLowerCase() !== "table") tb = tb.parentElement;
      if (tb) FZ983one(tb, 5);
    });
  } catch (x) {}
}
/* \u2550\u2550\u2550 V.1006 \u00b7 V.1007 \u00b7 V.1025 : EXCEL SOA DSV \u2014 FINANCE \u2192 RECEIPT (\u0e23\u0e2d\u0e23\u0e31\u0e1a\u0e0a\u0e33\u0e23\u0e30 \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48 / \u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32 \u0e15\u0e32\u0e21\u0e41\u0e16\u0e1a\u0e22\u0e48\u0e2d\u0e22\u0e17\u0e35\u0e48\u0e40\u0e1b\u0e34\u0e14)
   V.1025 : \u0e01\u0e14\u0e41\u0e25\u0e49\u0e27\u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14\u0e17\u0e31\u0e19\u0e17\u0e35 (\u0e44\u0e21\u0e48\u0e21\u0e35 Popup) \u2014 \u0e17\u0e38\u0e01\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 / \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 / \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e1b\u0e31\u0e08\u0e08\u0e38\u0e1a\u0e31\u0e19\u0e02\u0e2d\u0e07\u0e2b\u0e19\u0e49\u0e32\u0e23\u0e32\u0e22\u0e07\u0e32\u0e19 (\u0e0a\u0e38\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a EXPORT EXCEL \u0e40\u0e14\u0e34\u0e21)
            \u0e44\u0e1f\u0e25\u0e4c\u0e40\u0e14\u0e35\u0e22\u0e27 \u00b7 \u0e21\u0e35\u0e04\u0e2d\u0e25\u0e31\u0e21\u0e19\u0e4c \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 + \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 \u0e17\u0e38\u0e01\u0e41\u0e16\u0e27 \u00b7 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27 \u0e44\u0e21\u0e48\u0e41\u0e15\u0e30\u0e2a\u0e16\u0e32\u0e19\u0e30 / \u0e22\u0e2d\u0e14 \u2550\u2550\u2550 */
function XB1006() { return `<button type="button" class="btn btn-sm xl734 dsv1006" id="rp-dsv1006" title="EXCEL SOA DSV \u2014 \u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA) \u00b7 \u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14\u0e17\u0e31\u0e19\u0e17\u0e35\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e1b\u0e31\u0e08\u0e08\u0e38\u0e1a\u0e31\u0e19 (\u0e17\u0e38\u0e01\u0e2b\u0e19\u0e49\u0e32) \u00b7 \u0e21\u0e35\u0e04\u0e2d\u0e25\u0e31\u0e21\u0e19\u0e4c \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 \u0e41\u0e25\u0e30 \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32">${XI734}EXCEL SOA DSV</button>`; }
function XD1006(t) {
  let b = t.querySelector("#rp-dsv1006"); if (!b) return;
  let xl = t.querySelector("#rp-xl734"); xl && xl.nextElementSibling !== b && xl.after(b);   /* \u0e2d\u0e22\u0e39\u0e48\u0e02\u0e49\u0e32\u0e07\u0e1b\u0e38\u0e48\u0e21 EXPORT EXCEL \u0e40\u0e14\u0e34\u0e21\u0e40\u0e2a\u0e21\u0e2d */
  if (b.__d1006) return; b.__d1006 = 1;
  b.onclick = async () => {
    if (b.disabled) return; b.disabled = !0; let lb = b.innerHTML; b.textContent = "\u0e01\u0e33\u0e25\u0e31\u0e07\u0e2a\u0e23\u0e49\u0e32\u0e07 EXCEL SOA DSV\u2026";
    try {
      let xls = SRC837 === "XLS", f = { company_group: "NJ", q: $.q || null, customer_id: $.customer || null, ...FP678($) };
      let rows = (await XF734(async (pg, sz) => { let x = await et(Object.assign({}, f, { page: pg, size: sz })); ((x && x.rows) || []).forEach((o) => { o.__k734 = o.invoice_id || o.rx823_id || null; }); return x; }, 200)).rows;
      let m = await import("./soa-export-IJ44BMZQ.js"), r = await m.exportSoaDsv1025({ kind: xls ? "RCP_XLS" : "RCP_ACC", rows: rows, rpc: (n, a) => V(n, a) });
      k(m.soaDsvMsg1025(r), "ok");
    } catch (e) { k(String((e && e.message) || e), "err"); }
    finally { b.disabled = !1; b.innerHTML = lb; }
  };
}
/* \u2550\u2550\u2550 V.1031 (local1031) \u00b7 FINANCE \u2192 RECEIPT : \u0e1b\u0e38\u0e48\u0e21 EXPORT EXCEL \u0e40\u0e14\u0e34\u0e21 (\u0e23\u0e39\u0e1b\u0e41\u0e1a\u0e1a\u0e40\u0e14\u0e34\u0e21\u0e17\u0e38\u0e01\u0e2d\u0e22\u0e48\u0e32\u0e07) \u0e04\u0e25\u0e34\u0e01\u0e41\u0e25\u0e49\u0e27\u0e41\u0e2a\u0e14\u0e07 Dropdown \u0e43\u0e15\u0e49\u0e1b\u0e38\u0e48\u0e21 3 \u0e40\u0e21\u0e19\u0e39 \u2014 EXPORT EXCEL \u00b7 EXCEL SOA DSV \u00b7 SOA KN (SERVICE DAY 30)
   EXPORT EXCEL / EXCEL SOA DSV = \u0e40\u0e23\u0e35\u0e22\u0e01\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07\u0e1b\u0e38\u0e48\u0e21\u0e19\u0e31\u0e49\u0e19\u0e42\u0e14\u0e22\u0e15\u0e23\u0e07 (\u0e1b\u0e38\u0e48\u0e21 EXCEL SOA DSV \u0e44\u0e21\u0e48\u0e41\u0e2a\u0e14\u0e07\u0e14\u0e49\u0e32\u0e19\u0e19\u0e2d\u0e01) \u00b7 SOA KN = \u0e1f\u0e31\u0e07\u0e01\u0e4c\u0e0a\u0e31\u0e19\u0e43\u0e2b\u0e21\u0e48 \u0e41\u0e22\u0e01\u0e2d\u0e34\u0e2a\u0e23\u0e30 \u2014 \u0e17\u0e38\u0e01\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e1b\u0e31\u0e08\u0e08\u0e38\u0e1a\u0e31\u0e19 (\u0e0a\u0e38\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a EXPORT EXCEL \u0e40\u0e14\u0e34\u0e21) \u00b7 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27 \u2550\u2550\u2550 */
async function KN1031RUN(btn) {
  if (btn.disabled) return; btn.disabled = !0;
  try {
    let xls = SRC837 === "XLS", f = { company_group: "NJ", q: $.q || null, customer_id: $.customer || null, ...FP678($) };
    let rows = (await XF734(async (pg, sz) => { let x = await et(Object.assign({}, f, { page: pg, size: sz })); ((x && x.rows) || []).forEach((o) => { o.__k734 = o.invoice_id || o.rx823_id || null; }); return x; }, 200)).rows;
    let m = await import("./soa-export-IJ44BMZQ.js"), r = await m.exportSoaKn1031({ kind: xls ? "RCP_XLS" : "RCP_ACC", rows: rows, rpc: (n, a) => V(n, a) });
    k(m.soaKnMsg1031(r), "ok");
  } catch (e) { k(String((e && e.message) || e), "err"); }
  finally { btn.isConnected && (btn.disabled = !1); }
}
/* ═══ V.1045 (local1045) · FINANCE → RECEIPT : เมนู SOA MAERSK ในปุ่ม EXPORT EXCEL (รอรับชำระ · ระบบใหม่ / ระบบเก่า ตามแถบย่อยที่เปิด)
   ดึงทุกหน้าตามคำค้น / ตัวกรองปัจจุบันของหน้า เฉพาะลูกค้า Maersk (ตัวดึงเดิม RW902 · เติมเบอร์ตู้ / Contact person ด้วย EN902 เดิม) → แบบฟอร์ม SOA_WK9 เดิม · อ่านอย่างเดียว
   Export SOA เดิมในเมนู MAERSK / EXCEL SOA DSV / SOA KN ไม่เปลี่ยน ═══ */
async function MK1045RUN(btn) {
  if (btn.disabled) return; btn.disabled = !0;
  try {
    if (I === "issued") throw new Error("ใช้ได้ในแท็บ รอรับชำระ");
    let hit = null; try { hit = ((O797 && O797.pending && O797.pending.customers) || []).find((x) => x && NZ900(x.name) === MKNM900) || null; } catch (e) {}
    let ids = hit && Array.isArray(hit.ids) ? hit.ids.map((z) => String(z || "")).filter(Boolean) : [];
    if (!ids.length) { try { let m0 = ((L.masters && L.masters.customers) || []).find((c) => NZ900(c && c.name) === MKNM900); m0 && m0.id && (ids = [String(m0.id)]); } catch (e) {} }
    let byname = !!(hit && hit.key);
    if (!byname && !ids.length) throw new Error("ไม่พบลูกค้า " + MKNM + " ในรายการรอรับชำระของหน้านี้");
    let g2 = { ok: !0, src: "pending", byname: byname, ids: byname ? [] : ids, idsx: ids.slice(), nkey: byname ? String(hit.key) : MKNM.toLowerCase(), name: (hit && hit.name) || MKNM, tab: "pending", sub: SRC837 };
    let r = await RW902(null, g2), en = await EN902(g2, r.rows); AP902(r.rows, en.map);
    let m = await import("./soa-export-IJ44BMZQ.js"), x = await m.exportSoaMaersk1045({ kind: SRC837 === "XLS" ? "RCP_XLS" : "RCP_ACC", rows: r.rows, strict: !0 });
    k(m.soaMaerskMsg1045(x), "ok");
  } catch (e) { let s = String((e && e.message) || e); k(s.slice(0, 1) === "❌" ? s : "SOA MAERSK ไม่สำเร็จ — " + s, "err"); }
  finally { btn.isConnected && (btn.disabled = !1); }
}
(function () {
  if (typeof document === "undefined" || window.__dd1031r) return; window.__dd1031r = 1;
  var MAIN = "#rp-xl734", DSV = "#rp-dsv1006", ITEMS = ["EXPORT EXCEL", "EXCEL SOA DSV", "SOA KN", "SOA MAERSK"/* V.1045 */], menu = null, owner = null;
  var st = document.createElement("style"); st.textContent = "#rp-dsv1006{display:none!important}.dd1031{position:fixed;z-index:99999;min-width:200px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.18);padding:4px;font-family:inherit}.dd1031 button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:0;background:transparent;padding:8px 12px;border-radius:6px;font:inherit;font-size:13px;font-weight:600;color:#14532d;cursor:pointer;white-space:nowrap}.dd1031 button svg{color:#16a34a;flex:none}.dd1031 button:hover,.dd1031 button:focus{background:#dcfce7;outline:0}"; document.head.appendChild(st);
  function close() { menu && menu.remove(); menu = null; owner = null; }
  function open(btn) {
    close(); owner = btn; menu = document.createElement("div"); menu.className = "dd1031"; menu.setAttribute("role", "menu");
    ITEMS.forEach(function (lb, ix) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); b.innerHTML = XI734 + "<span></span>"; b.lastChild.textContent = lb;
      b.onclick = function (ev) {
        ev.stopPropagation(); close(); if (btn.disabled) return;
        if (ix === 0) { btn.__dd1031 = 1; try { btn.click(); } finally { btn.__dd1031 = 0; } return; }   /* EXPORT EXCEL \u0e40\u0e14\u0e34\u0e21 */
        if (ix === 3) { MK1045RUN(btn); return; }   /* V.1045 : SOA MAERSK */
        if (ix === 2) { KN1031RUN(btn); return; }                                                         /* SOA KN SERVICE DAY 30 */
        var tg = document.querySelector(DSV); if (!tg || tg.disabled) return; tg.click();                  /* EXCEL SOA DSV \u0e40\u0e14\u0e34\u0e21 */
        var tk = setInterval(function () { if (!tg.isConnected || !tg.disabled) { clearInterval(tk); btn.isConnected && (btn.disabled = !1); } else btn.disabled = !0; }, 150);
      };
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect(), w = menu.offsetWidth, l = r.left + w > window.innerWidth - 8 ? r.right - w : r.left; menu.style.top = Math.round(r.bottom + 4) + "px"; menu.style.left = Math.round(Math.max(8, l)) + "px";
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target, btn = t && t.closest ? t.closest(MAIN) : null;
    if (menu && menu.contains(t)) return;
    if (!btn) { close(); return; }
    if (btn.__dd1031) return;   /* \u0e40\u0e21\u0e19\u0e39 EXPORT EXCEL \u2192 \u0e1b\u0e25\u0e48\u0e2d\u0e22\u0e43\u0e2b\u0e49\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07\u0e1b\u0e38\u0e48\u0e21\u0e17\u0e33\u0e15\u0e48\u0e2d */
    ev.preventDefault(); ev.stopImmediatePropagation(); ev.stopPropagation();
    if (btn.disabled) return;
    menu && owner === btn ? close() : open(btn);
  }, !0);
  document.addEventListener("keydown", function (ev) { ev.key === "Escape" && close(); });
  window.addEventListener("resize", close); window.addEventListener("scroll", close, !0); window.addEventListener("hashchange", close);
})();
/* \u2550\u2550\u2550 V.1037 (local1037) \u00b7 FINANCE \u2014 RECEIPT : \u0e2a\u0e35\u0e1b\u0e38\u0e48\u0e21\u0e0a\u0e38\u0e14\u0e2d\u0e2d\u0e01\u0e43\u0e1a\u0e40\u0e2a\u0e23\u0e47\u0e08 (\u0e41\u0e16\u0e1a #rcp795-bar) \u2014 \u0e23\u0e39\u0e1b\u0e41\u0e1a\u0e1a\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e1b\u0e38\u0e48\u0e21 "\u0e25\u0e49\u0e32\u0e07\u0e04\u0e49\u0e19\u0e2b\u0e32" (\u0e2a\u0e35\u0e17\u0e36\u0e1a \u00b7 \u0e15\u0e31\u0e27\u0e2d\u0e31\u0e01\u0e29\u0e23\u0e02\u0e32\u0e27\u0e2b\u0e19\u0e32 \u00b7 \u0e02\u0e2d\u0e1a\u0e21\u0e19)
   \u0e40\u0e09\u0e1e\u0e32\u0e30 CSS \u0e02\u0e2d\u0e07 4 \u0e1b\u0e38\u0e48\u0e21 (\u0e23\u0e30\u0e1a\u0e38\u0e14\u0e49\u0e27\u0e22 id) \u00b7 \u0e44\u0e21\u0e48\u0e41\u0e01\u0e49\u0e40\u0e07\u0e37\u0e48\u0e2d\u0e19\u0e44\u0e02\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19 / \u0e01\u0e32\u0e23\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e02\u0e49\u0e32\u0e21\u0e2b\u0e19\u0e49\u0e32 / \u0e01\u0e32\u0e23\u0e2d\u0e2d\u0e01\u0e43\u0e1a\u0e40\u0e2a\u0e23\u0e47\u0e08 \u00b7 \u0e1b\u0e38\u0e48\u0e21 "\u0e25\u0e49\u0e32\u0e07\u0e04\u0e49\u0e19\u0e2b\u0e32" (\u0e41\u0e14\u0e07) \u0e41\u0e25\u0e30\u0e02\u0e49\u0e2d\u0e04\u0e27\u0e32\u0e21 "\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23" \u0e04\u0e07\u0e40\u0e14\u0e34\u0e21 \u2550\u2550\u2550 */
(function () {
  try {
    if (document.getElementById("st1037")) return; var s = document.createElement("style"); s.id = "st1037";
    var b = function (id, c, h) { var k = "#rcp795-bar #" + id; return k + "{background:" + c + "!important;border:1px solid " + c + "!important;color:#fff!important;font-weight:700!important;white-space:nowrap;box-sizing:border-box;border-radius:8px!important;height:34px;min-height:34px;padding-top:0;padding-bottom:0;display:inline-flex;align-items:center;justify-content:center;gap:5px;line-height:1;opacity:1}"
      + k + ":hover:not(:disabled){background:" + h + "!important;border-color:" + h + "!important}" + k + ":disabled{opacity:.5!important;cursor:not-allowed}"; };
    s.textContent = "#rcp795-bar{gap:8px;align-items:center}"
      + b("rcp795-btn", "#2563EB", "#1D4ED8") + b("rcp795-allp", "#15803D", "#166534") + b("rcp969", "#7E22CE", "#6B21A8") + b("rcp795-clear", "#C2410C", "#9A3412");
    document.head.appendChild(s);
  } catch (e) {}
})();
