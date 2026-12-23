import{DW1038}from"./dup-warn-W1038.js";/* V.1038 */import{DP1032}from"./dup-panel-D1032.js";/* V.1032 */import{m as RPC886}from"./chunk-SGWIBJH6.js";/* V.886 */import{n as PF569}from"./chunk-SGWIBJH6.js";import{SF551,AC546,AD698}from"./job-form-4IHODUQT.js";import{mount717 as XP717m,after717 as XP717a}from"./xp-X717.js";import{a as me}from"./chunk-UFHC6FLX.js";import{h as H,i as ie,j as le,k as de,l as ue,o as XP1024}from"./chunk-JXQJ6337.js";import{a as zt,b as LC956,c as SV956}from"./chunk-QTAG4IVE.js";import{a as Wt,b as Yt,d as Xt,g as Qt,k as Zt,o as U,p as te,q as ee,r as ne,s as ae,t as oe,u as re,v as se,w as ce,XF619,XV619,FC620,PS782,VS782,IN782}from"./chunk-VWRH4JCR.js";import"./chunk-NG45Y6KB.js";import{i as Ut,k as Ht,l as ht,m as yt,n as gt,q as Et,r as Nt,t as X,u as xt}from"./chunk-L5Z2NDJ3.js";import{g as Pt,j as _t}from"./chunk-2B2FLIKC.js";import{b as vt,e as Rt,f as Mt}from"./chunk-4ATLROGD.js";import{c as Jt}from"./chunk-VS5POHCJ.js";import{a as _}from"./chunk-EVZDPOX3.js";import{c as Q,d as Kt,e as Gt,g as Z}from"./chunk-IOOV4VJU.js";import{e as P,f as B}from"./chunk-OPGKUGLK.js";import{a as S}from"./chunk-YM5GFE6V.js";import{a as ft}from"./chunk-GDT6F23K.js";import{a as p}from"./chunk-OFOOXWUM.js";import{a as Ft,b as j,c as Bt}from"./chunk-LNP7HEMP.js";import{a as V,c as L,d as Y,e as h}from"./chunk-NQOCXXA2.js";import"./chunk-SGWIBJH6.js";function tt(b){return b.forEach((f,m)=>{f.line_no=m+1}),b}/* V.630 *//* ═══ V.912 : แถวว่าง = ยังไม่ได้เลือก CODE และยังไม่กรอกรายละเอียด / ยอดเงินใด ๆ ═══ */function BK912(x){if(!x)return!1;var v=function(k){return String(x[k]==null?"":x[k]).trim()};return!v("code")&&!String(x._codeTyped||"").trim()&&!v("description")&&!v("amount")&&!v("price")&&!v("cost")}/* V.912 : คืนโฟกัสให้แถวเดิมที่กำลังทำงานอยู่ (ไม่ย้ายแถว ไม่เปลี่ยนรูปแบบหน้าต่าง) */function FC912(N,i,k){try{var tr=N.querySelector('tr[data-i="'+i+'"]');if(!tr)return;var el=tr.querySelector('[data-k="'+k+'"]')||tr.querySelector('[data-k="description"]');el&&el.focus&&el.focus()}catch(e912){}}function R630(x){let v=Number(Number(x).toPrecision(12));if(!Number.isFinite(v))return"";let g=v<0?-1:1;return g*Number(Math.round(Math.abs(v)+"e2")+"e-2")}var be=b=>b&&b.code||"";function et(b){let f=[],m=new Map,I=new Set;return b.forEach((T,k)=>{let d=T.line_no,y=Number(d);if(d===""||d==null||!Number.isFinite(y)){f.push(`\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 ${k+1}: \u0E25\u0E33\u0E14\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02`);return}if(!Number.isInteger(y)){f.push(`\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 ${k+1}: \u0E25\u0E33\u0E14\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E15\u0E47\u0E21`);return}if(y<=0){f.push(`\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 ${k+1}: \u0E25\u0E33\u0E14\u0E31\u0E1A\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32 0`);return}m.has(y)?(I.add(y),f.push(`\u0E25\u0E33\u0E14\u0E31\u0E1A ${y} \u0E0B\u0E49\u0E33\u0E01\u0E31\u0E19 (\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 ${m.get(y)+1} \u0E41\u0E25\u0E30 ${k+1})`)):m.set(y,k)}),{ok:f.length===0,errors:[...new Set(f)],dupes:I}}function sf484(b){let K=x=>String(x&&x.charge_kind).toUpperCase()==="ADVANCE"?1:0,N=x=>x&&x.line_no!==""&&x.line_no!=null&&Number.isFinite(Number(x.line_no))?Number(x.line_no):null;return b.map((f,m)=>[f,m]).sort((f,m)=>{let a=K(f[0])-K(m[0]);if(a)return a;let I=N(f[0]),T=N(m[0]);return I!=null&&T!=null?I-T||f[1]-m[1]:I!=null?-1:T!=null?1:f[1]-m[1]}).map(f=>f[0])}function pe(b){return b.map((f,m)=>[f,m]).sort((f,m)=>{let I=Number(f[0].line_no),T=Number(m[0].line_no),k=Number.isFinite(I),d=Number.isFinite(T);return k&&d?I-T||f[1]-m[1]:k?-1:d?1:f[1]-m[1]}).map(f=>f[0])}async function De({jobId:b,charge:f,onSaved:m}){/* V.569 : แบบฟอร์มพิมพ์ + ร่างรอบที่ 2 (pt) เดิมโหลดต่อกันทีละขั้น → เริ่มคู่ขนาน (อ่านอย่างเดียว · args เดิม) */PF569("njacc_print_templates_for_print",{});let I=Ht(),T=Jt(b),k=H(b).catch(()=>null);await I;let d=await T,y=null;try{y=await k}catch{y=null}if(!y&&d.invoice_id){p("\u0E43\u0E1A\u0E19\u0E35\u0E49\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E22\u0E39\u0E48\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E23\u0E48\u0E32\u0E07/POSTED \u2014 \u0E40\u0E1B\u0E34\u0E14\u0E41\u0E1A\u0E1A\u0E14\u0E39\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27","err"),await(await import("./invoice-modal-7DTDD7RG.js")).openInvoiceModal({id:d.invoice_id,onChanged:m});return}PF569("njacc_invoice_draft_view",{p_job:b});let Ct=Number(ft.masters.vat_rate||7),fe=B(),w=(f||d.charge_type)==="ADVANCE"?"ADVANCE":"SERVICE",CT484=w==="ADVANCE"?7:45,x=[],nt=[];try{let t=await Ut();x=t&&t.templates||[],nt=t&&t.fields||[]}catch{x=[],nt=[]}let _e=t=>r[t]&&String(r[t].charge_kind).toUpperCase()==="ADVANCE"?"ADVANCE":"SERVICE",at=t=>gt().map(e=>({id:e.code,code:e.code,name:e.description})),J=t=>gt().find(e=>e.code===t)||null,we=()=>at(w),ot=t=>({line_no:t,code:"",description:"",qty:1,unit:"",price:"",amount:"",cost:"",charge:"",charge_kind:w,vat_applicable:!0,wht_applicable:!1,_calc630:!0}),r=[ot(1)],Oe=t=>`<input class="inp" value="${h(t??"")}" readonly disabled>`,rt=(()=>{if(d.company_invoice_id||!d.company_invoice)return d;let t=yt().find(e=>String(e.name||"").trim()===String(d.company_invoice).trim());return t?{...d,company_invoice_id:t.id}:d})(),C=t=>Object.prototype.hasOwnProperty.call(d,t),st=C("lift_on_wharf_flag")&&C("storage_charge_flag"),ct=d.updated_at||null,l=document.createElement("div");l.innerHTML=`
    
    <div class="bm-state is-new" id="bm-state" hidden></div>

    
    <div class="jm-auto" data-bmhead>
      <span class="jm-auto-lb">JOB NJ:</span>
      <input class="inp" id="bm-jobno" value="${h(d.job_no||"-")}" readonly disabled>
      <span class="jm-auto-lb">${w==="ADVANCE"?"INVOICE ADV:":"INVOICE NJ:"}</span>
      <input class="inp" id="bm-invno" value="\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02" readonly disabled>
      <span class="jm-auto-lb">\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25</span>
      <input class="inp jm-auto-date" id="bm-invdate" value="-" readonly disabled><input type="date" class="inp jm-auto-date bm-pdate-inp" id="bm-pdate" hidden title="\u0E41\u0E01\u0E49\u0E44\u0E02\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE \u0E2B\u0E25\u0E31\u0E07 POST"><button type="button" class="btn btn-sm btn-save bm-pdate-btn" id="bm-pdate-save" hidden title="\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE \u2014 \u0E40\u0E25\u0E02 INVOICE / \u0E2A\u0E16\u0E32\u0E19\u0E30 / \u0E22\u0E2D\u0E14\u0E40\u0E07\u0E34\u0E19 \u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 \u00B7 Due Date \u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E2B\u0E21\u0E48 : SERVICE 45 \u0E27\u0E31\u0E19 \u00B7 ADVANCE 7 \u0E27\u0E31\u0E19">\u{1F4BE} \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48</button>
      
      <span class="jm-auto-lb">\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19</span>
      <input class="inp jm-auto-date" id="bm-jobdate" value="${h(L(d.job_date)||"-")}" readonly disabled>
    </div>

    ${Rt("bm-sync")}
    <div class="jm-sec jm-doc">
      <button type="button" class="jm-sec-t jm-sec-tg" id="bm-doc-tg"
        aria-expanded="false" aria-controls="bm-doc-body">
        <span class="jm-sec-lb">DOCUMENT</span><span class="jm-cav" aria-hidden="true">\u25B8</span>
      </button>
      <div class="jm-sec-body" id="bm-doc-body" hidden>
      
      <div class="jm-auto jm-auto-wrap">
        ${ee(rt,{p:"bmd-",receiptBox:st,form615:w==="SERVICE"})}
      </div>
      ${ne(rt,{p:"bmd-",receiptBox:st,custName:!0,cnt606:!0,ch619:w})}
      </div>
    </div>

    
    <input type="hidden" id="bm-date" value="${h(d.invoice_date||Y(new Date))}">
    <input type="hidden" id="bm-term" value="${d.credit_term_days??""}">
    <input type="hidden" id="bm-due" value="${h(d.due_date||"")}">
    <div id="bm-due-pv" class="jm-hint bm-due-pv"></div>

    <div class="jm-sec jm-inv">
      <div class="jm-sec-t">INVOICE</div>
      <div class="row mb-2">
        <button type="button" class="btn btn-p btn-sm" id="bm-add">+ \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</button>
        
        <span class="t-xs t-3">SERVICE \u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E19\u0E40\u0E2A\u0E21\u0E2D \u0E15\u0E32\u0E21\u0E14\u0E49\u0E27\u0E22 RECEIPT \u00B7 \u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E25\u0E02\u0E43\u0E19\u0E0A\u0E48\u0E2D\u0E07 \u201C\u0E25\u0E33\u0E14\u0E31\u0E1A\u201D \u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21\u0E19\u0E35\u0E49 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E08\u0E31\u0E14\u0E43\u0E2B\u0E21\u0E48\u0E20\u0E32\u0E22\u0E43\u0E19\u0E41\u0E15\u0E48\u0E25\u0E30\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E25\u0E48\u0E40\u0E25\u0E02\u0E40\u0E1B\u0E47\u0E19 1, 2, 3 \u2026</span>
      </div>
      <div class="bm-err" id="bm-err" hidden></div>
      <div class="bm-locked" id="bm-locked" hidden>
        \u0E43\u0E1A\u0E19\u0E35\u0E49 POST \u0E41\u0E25\u0E49\u0E27 \u2014 \u0E41\u0E01\u0E49\u0E44\u0E02\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E15\u0E49\u0E2D\u0E07\u0E01\u0E14 UNPOST \u0E01\u0E48\u0E2D\u0E19</div>
      ${SF551.invTable({p:"bm",vat:Ct})}
    </div>`;let g=document.createElement("div");g.style.display="contents",g.innerHTML=`
    
    
    <div class="mf-left">
      <button class="btn btn-unpost" id="bm-unpost" disabled>\u21A9 <span>UNPOST</span></button>
      <button class="btn btn-warn-soft" id="bm-void" disabled>CANCEL</button>
      <button class="btn btn-del"  id="bm-del"     disabled>\u{1F5D1} <span>DELETE</span></button>
      
      <button class="btn btn-warn-soft" id="bm-back-doc">\u21A9 <span>\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB</span></button>
    </div>
    <div class="mf-right">
      
      <label class="bm-tpl">
        <span class="bm-tpl-lb">\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1B\u0E23\u0E34\u0E49\u0E19</span>
        <select class="sel bm-tpl-sel" id="bm-print-tpl">
          <option value="">Default</option>
          ${x.map(t=>`<option value="${h(t.id)}">${h(t.template_name)}</option>`).join("")}
        </select>
      </label>
      
      ${w==="SERVICE"?'<button class="btn btn-o" id="bm-xls">\u{1F4CA} <span>EXCEL EXPORT</span></button>':""}
      <button class="btn btn-prn"  id="bm-print"   disabled>\u{1F5A8} <span>Print</span></button>
      <button class="btn btn-post" id="bm-post"    disabled>\u2B06 <span>POST</span></button>
      ${w==="SERVICE"?'<button class="btn" id="bm-wait886" type="button" style="background:#ea580c;border:1px solid #ea580c;color:#fff;font-weight:700" title="บันทึกรายการค่าบริการของ JOB นี้ไว้รอรวมกับ JOB อื่น — ไม่ POST · ไม่ออกเลข INVOICE · ไม่สร้างลูกหนี้">\u{1F4CC} <span>บันทึก — รอรวมวางบิล</span></button>':""}
      <button class="btn btn-save" id="bm-draft"          >\u{1F4BE} <span>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01</span></button>
      <button class="btn btn-gray" data-close             >\u2715 <span>\u0E1B\u0E34\u0E14</span></button>
    </div>`;let St=t=>t?t.status==="POSTED"?"INVOICE "+(t.invoice_no||"")+" (POSTED)":"\u0E41\u0E01\u0E49\u0E44\u0E02\u0E43\u0E1A\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 (\u0E23\u0E48\u0E32\u0E07)":"\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25";St=TT560(St,w);Ft({title:St(y),body:l,footer:g,fullscreen:!0,wide:!0,cls:"modal-flow"}),document.querySelector("#nj-modal .modal-f").classList.add("mf-row"),ae(l,{p:"bmd-"}),te(l,{p:"bmd-"}),Zt(l,"bmd-relport");IN782(l,"bmd-",w==="SERVICE"&&C("doc_print_sheets"))/* V.782 */;let kt=C("checklist_enabled")?zt(l,rt,{p:"bmd-"}):null;let lc956=w==="SERVICE"?LC956(l,rt,{p:"bmd-"}):null;/* V.956 */oe(l,{p:"bmd-",charge:w});LY544(l);LY546B(l,w,rt);/* V.1004 : + ข้อมูล JOB (kevin_job_no) */w==="SERVICE"&&XP717m(l,{jobId:b,src:"ACCOUNTING",saveBtns:["#bm-draft","#bm-post"]});LY551A(l,w);w==="ADVANCE"&&AD698.mount(l,"bmd-",{src:"accounting",jobId:b,jobNo:d&&d.job_no||"",ro:()=>{let x698=l.querySelector("#bm-add");return!!x698&&x698.disabled},watch:"#bm-add"});HB560(l,w,St);GR565(l,w);MG567(l,w);RO574(l);let it=!1,Dt=()=>{it=!0};l.addEventListener("input",Dt),l.addEventListener("change",Dt),Mt(l.querySelector("#bm-sync"),()=>b,()=>{j(),De({jobId:b,charge:f,onSaved:m}).catch(S)},()=>it,w==="SERVICE"?{keepOnReconnect:!0}:void 0)/* V.629 : COPY \u0E41\u0E25\u0E49\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E44\u0E21\u0E48\u0E1B\u0E34\u0E14\u0E40\u0E2D\u0E07 */,l.querySelectorAll("#bm-doc-body input[type=checkbox]").forEach(t=>{t.addEventListener("click",e=>{t.dataset.ro==="1"&&e.preventDefault()}),t.addEventListener("keydown",e=>{t.dataset.ro==="1"&&e.preventDefault()})}),SF551.pickers(l,"bmd-"),Bt(l);let wt=document.getElementById("nj-modal");wt&&(wt.scrollTop=0);let Ot=document.querySelector("#nj-modal .modal-b");Ot&&(Ot.scrollTop=0);let u=t=>l.querySelector(t),N=u("#bm-tbody"),z=u("#bm-doc-tg"),lt=u("#bm-doc-body");if(z&&lt){let t=e=>{lt.hidden=!e,z.setAttribute("aria-expanded",e?"true":"false");let n=z.querySelector(".jm-cav");n&&(n.textContent=e?"\u25BE":"\u25B8")};t(lt.classList.contains("sf551")),z.addEventListener("click",()=>t(lt.hidden))}function R(t,{reason:e=!1,okLabel:n="\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19",danger:a=!1}={}){return new Promise(c=>{let o=document.createElement("div");o.className="bm-ask"+(a?" bm-ask-danger":""),o.setAttribute("data-enter-skip",""),o.innerHTML=`<div class="bm-ask-msg">${t}</div>
        ${e?'<input class="inp" id="bm-ask-reason" placeholder="\u0E23\u0E30\u0E1A\u0E38\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25 (\u0E08\u0E33\u0E40\u0E1B\u0E47\u0E19)">':""}
        <div class="bm-ask-act">
          <button class="btn btn-gray btn-sm" data-no>\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button>
          <button class="btn ${a?"btn-del":"btn-save"} btn-sm" data-yes>${h(n)}</button>
        </div>`,l.prepend(o);let s=o.querySelector("#bm-ask-reason");s?s.focus():o.querySelector("[data-yes]").focus();let i=A=>{o.remove(),c(A)};o.querySelector("[data-no]").onclick=()=>i(null),o.querySelector("[data-yes]").onclick=()=>{if(e){let A=(s.value||"").trim();if(!A){s.classList.add("inp-bad"),s.focus();return}i(A)}else i(!0)}})}let dt=()=>{let t=ht().find(e=>e.id===d.customer_id)||(ft.masters.customers||[]).find(e=>e.id===d.customer_id);return t?t.credit_term_days:null};function ut(x484){let t=u("#bm-due-pv"),P484=(()=>{let k0;try{k0=K}catch{k0=null}return k0?k0==="POSTED":!!(y&&y.status==="POSTED")})(),e=u("#bm-due").value,a1=l.querySelector("#bmd-term"),b1=l.querySelector("#bmd-due");a1&&(a1.readOnly=!0,a1.title="FIX "+CT484+" DAYS ("+w+")"),b1&&(b1.readOnly=!0,b1.title="\u0E04\u0E33\u0E19\u0E27\u0E13\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34 = \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 + "+CT484+" \u0E27\u0E31\u0E19");if(P484&&e){t.textContent="Credit Term \u00B7 Due Date: "+L(e)+" (POSTED \u00B7 \u0E44\u0E21\u0E48\u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E2B\u0E21\u0E48)",delete t.dataset.calc;return}let n=u("#bm-date").value;if(!n){t.textContent="\u0E23\u0E30\u0E1A\u0E38\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E33\u0E19\u0E27\u0E13 Due Date",delete t.dataset.calc;return}let c=new Date(n+"T00:00:00");c.setDate(c.getDate()+CT484),t.dataset.calc=Y(c);let s0="Credit Term "+CT484+" DAYS ("+w+") \u00B7 Due Date: "+L(Y(c));if(w!=="ADVANCE"&&r.some(i=>String(i.charge_kind).toUpperCase()==="ADVANCE")){let c2=new Date(n+"T00:00:00");c2.setDate(c2.getDate()+7),t.dataset.calcAdv=Y(c2),s0+=" \u00B7 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 RECEIPT (ADVANCE) 7 DAYS \u00B7 Due Date: "+L(Y(c2))}else delete t.dataset.calcAdv;t.textContent=s0,x484===!0&&!P484&&(a1&&(a1.value=String(CT484)),b1&&(b1.value=t.dataset.calc))}["#bm-date","#bm-term","#bm-due"].forEach(t=>u(t).addEventListener("input",ut)),u("#bm-date").addEventListener("input",()=>{let t=l.querySelector("#bm-invdate");t&&(t.value=u("#bm-date").value?L(u("#bm-date").value):"-")}),u("#bm-term").value===""&&dt()!=null&&(u("#bm-term").value=dt()),(()=>{let c=l.querySelector("#bmd-invdate");c&&(!c.value&&u("#bm-date").value&&(c.value=u("#bm-date").value),c.addEventListener("input",()=>{c.value&&(u("#bm-date").value=c.value,u("#bm-date").dispatchEvent(new Event("input")),ut(!0))}))})(),ut(!0);
/* ═══ V.890 · ACCOUNTING → SERVICE / ADVANCE (ออกวางบิล) ส่วนที่ 7 ตารางรายการ INVOICE / วางบิล
   ENTER = TAB : เลื่อนไปช่องถัดไปภายในแถวเดียวกันตามลำดับ ลำดับ → CODE → DESCRIPTION → COST → QUANTITY → UNIT → UNIT PRICE → AMOUNT (เฉพาะกรณีแก้ไขได้)
   ครบทุกช่องของแถวแล้วจึงไปช่องแรกที่แก้ไขได้ของแถวถัดไป · แถวสุดท้ายหยุดที่ช่องสุดท้าย (ไม่สร้างแถวใหม่)
   ช่อง Read-only (AMOUNT คำนวณอัตโนมัติ) / Disabled / Hidden ข้ามได้ · ไม่ข้ามช่องที่แก้ไขได้ · ENTER ไม่กดปุ่มลบและไม่บันทึก/Submit
   Dropdown CODE / UNIT ที่เปิดอยู่ : ปล่อยให้กลไกเดิมยืนยันค่าก่อน (ไม่เลื่อน Focus)
   อ้างอิงแถวด้วยรหัสรายการจริง (data-uid890) ไม่ใช่ตำแหน่งใน DOM → เพิ่ม / ลบ / เรียงลำดับใหม่ / Re-render / คำนวณใหม่ แล้ว Focus ยังอยู่ที่รายการและช่องเดิม ═══ */
var UID890 = 0, COL890 = ["line_no", "code", "description", "cost", "qty", "unit", "price", "amount"];
function OK890(e) { return !!e && !e.disabled && !e.readOnly && e.type !== "hidden" && e.tabIndex !== -1 && !!e.offsetParent; }
function CEL890(tr, k) { return k === "code" ? tr.querySelector(".cbx-inp") : tr.querySelector('[data-k="' + k + '"]'); }
function FA890(tr) { var out = []; COL890.forEach(function (k) { var e = CEL890(tr, k); if (OK890(e)) out.push(e); }); return out; }
function CK890(el) { return el && el.dataset && el.dataset.k ? el.dataset.k : (el && el.classList && el.classList.contains("cbx-inp") ? "code" : null); }
function NF890(tr, el) { var f = FA890(tr), i = f.indexOf(el); if (i < 0) return null; if (i + 1 < f.length) return f[i + 1];
  for (var t = tr.nextElementSibling; t; t = t.nextElementSibling) { var g = FA890(t); if (g.length) return g[0]; } return null; }
function EN890(box) {
  if (!box || box.__en890) return; box.__en890 = 1;
  box.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter" || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey || ev.isComposing || ev.keyCode === 229) return;
    var el = ev.target; if (!el || !el.tagName || el.tagName !== "INPUT" && el.tagName !== "SELECT") return;
    if (ev.defaultPrevented) return;   /* Dropdown (CODE / UNIT) จัดการ ENTER นี้เอง — ยืนยันค่าก่อน ตามกลไกเดิม */
    var tr = el.closest("tr"); if (!tr || !box.contains(tr)) return;
    ev.preventDefault(); ev.stopPropagation();   /* กัน Submit / ปุ่มลบ / Handler ซ้ำที่ทำให้เลื่อนสองครั้ง */
    try { UC713c(); } catch (e) {}
    var nx = NF890(tr, el); if (!nx) return;     /* ช่องสุดท้ายของแถวสุดท้าย : อยู่ช่องเดิม */
    try { nx.focus(); } catch (e) {}
  }, !1);
}
function GF890() {
  var a = document.activeElement; if (!a || !N.contains(a)) return null;
  var tr = a.closest("tr"); if (!tr) return null;
  var uid = tr.dataset.uid890 || null, rw = [].indexOf.call(N.children, tr);   /* Row ID อ่านจากแถวจริง — ไม่พึ่งลำดับใน r ที่อาจถูกเรียงใหม่ก่อน Re-render */
  if (a.closest("[data-del]")) return { u: uid, k: null, i: rw };
  var k = CK890(a); if (!k || !uid) return null;
  var o = { u: uid, k: k, i: rw };
  try { if (a.type !== "number" && a.setSelectionRange) { o.s = a.selectionStart; o.e = a.selectionEnd; } } catch (e) {}
  return o;
}
function RS890(f) {
  if (!f) return;
  var tr = f.u ? N.querySelector('tr[data-uid890="' + f.u + '"]') : null, el = null;
  if (tr && f.k) el = CEL890(tr, f.k);
  if (!OK890(el)) { var L = N.children, t2 = L[Math.min(f.i, L.length - 1)]; el = t2 ? (FA890(t2)[0] || null) : null; if (!OK890(el)) return; }
  try { el.focus({ preventScroll: !0 }); } catch (e) { try { el.focus(); } catch (e2) {} }
  try { if (f.s != null && el.setSelectionRange) el.setSelectionRange(f.s, f.e); } catch (e) {}
}
function ve(t,e,n){let a=(o,s="")=>`<input class="inp r" data-k="${o}" type="number" step="0.01" min="0"
      value="${t[o]??""}" ${s}>`,c=n.has(Number(t.line_no))?" inp-bad":"";return`<tr data-i="${e}" data-uid890="${t._uid890||""}">
      <td class="center"><input class="inp bm-seq${c}" data-k="line_no" type="number" min="1" step="1"
        value="${t.line_no??""}"></td>
      <td>${Gt("bm-code-"+e,at(String(t.charge_kind).toUpperCase()==="ADVANCE"?"ADVANCE":"SERVICE"),t.code||"","\u0E04\u0E49\u0E19\u0E2B\u0E32 CODE / \u0E0A\u0E37\u0E48\u0E2D\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23",be)}</td>
      <td><input class="inp" data-k="description" value="${h(t.description||"")}"
        placeholder="\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23"></td>
      <td hidden><select class="sel" data-k="charge_kind">
        <option value="SERVICE" ${t.charge_kind!=="ADVANCE"?"selected":""}>Service</option>
        <option value="ADVANCE" ${t.charge_kind==="ADVANCE"?"selected":""}>Receipt</option>
      </select></td>
      
      <td>${a("cost")}</td>
      <td><input class="inp r" data-k="qty" type="number" step="0.01" min="0" value="${t.qty??""}"></td>
      <td>${UC713(t.unit)}</td>
      <td>${a("price")}</td>
      <td>${a("amount","data-calc readonly tabindex=\"-1\"")}</td>
      
      <td class="center bm-act"><button type="button" class="btn btn-danger-soft btn-sm" data-del title="\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49">\u{1F5D1}</button></td>
    </tr>`}function q(){let F890=GF890();r.forEach(i890=>{i890._uid890||(i890._uid890="u"+ ++UID890)});let{dupes:t}=et(r);N.innerHTML=r.map((e,n)=>ve(e,n,t)).join(""),r.forEach((e,n)=>{Z(N,"bm-code-"+n,{getItems:()=>at(_e(n)),display:be,codeFirst:!0,limit:20,exactFirst:!0,radio:!0,fixedList:!0,searchFirst:!0,hideWhenEmpty:!0,canCreate:!1,emptyHint:"\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48 SYSTEM > \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23",onChange:a=>he(n,a)})}),$(),ut(),RS890(F890)}function he(t,e){let n=N.querySelector(`tr[data-i="${t}"]`);if(!n)return;let a=J(e);if(!a){$();return}let c=X(a),ok484=r[t]&&String(r[t].charge_kind).toUpperCase();if(c){let s=n.querySelector('[data-k="charge_kind"]');s&&(s.value=c),r[t]&&(r[t].charge_kind=c)}let o=n.querySelector('[data-k="description"]');o.value=a.description,r[t]&&(r[t].description=a.description,r[t]._autoDesc=!0),r[t]&&(r[t].vat_rate=Et(a),r[t].wht_rate=Nt(a),r[t].vat_applicable=r[t].vat_rate>0,r[t].wht_applicable=r[t].wht_rate>0),$()/* V.912 : เลือก CODE แล้วไม่จัดเรียง / ไม่ขยับแถว (เดิมเด้งแถว ADVANCE ลงล่างทันที) — จัดเรียงหลังบันทึกสำเร็จเท่านั้น */}function M(t,e){let n=i=>t.querySelector(`[data-k="${i}"]`),a=r[e]||{},c=n("cost").value===""?"":Number(n("cost").value),o=n("price").value===""?"":Number(n("price").value),s=n("amount").value===""?"":Number(n("amount").value),q630=n("qty").value===""?"":R630(n("qty").value),u630=n("unit").value;a._calc630&&(s=q630===""||o===""?"":R630(q630*R630(o)),n("amount").value=s===""?"":String(s)),r[e]={...a,line_no:n("line_no").value===""?"":Number(n("line_no").value),code:Q(t.querySelector(".cbx-inp"))||null,_codeTyped:Kt(t.querySelector(".cbx-inp")),description:n("description").value.trim(),charge_kind:n("charge_kind").value==="ADVANCE"?"ADVANCE":"SERVICE",price:o,amount:s===""?"":Number(s),cost:c,qty:q630,unit:u630,charge:a.charge,vat_applicable:a.vat_applicable!==!1,wht_applicable:!!a.wht_applicable,vat_rate:a.vat_rate,wht_rate:a.wht_rate},s!==""&&n("amount").value!==""&&Number(n("amount").value)!==s&&(r[e]._autoAmt=!1)}function mt(t){let e=u("#bm-err");if(!t.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML="<b>\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E25\u0E33\u0E14\u0E31\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</b><ul>"+t.map(n=>`<li>${h(n)}</li>`).join("")+"</ul>"}function $(){N.querySelectorAll("tr").forEach(n=>M(n,Number(n.dataset.i)));let t=r.filter(n=>Number(n.amount)>0||n.description),e=me(t.map(n=>({...n,amount:Number(n.amount)||0})),Ct);return u("#bm-sub").textContent=V(e.sub),u("#bm-vat").textContent=V(e.vat),u("#bm-wht").textContent=V(e.wht),u("#bm-total").textContent=V(e.total),mt(et(r).errors.concat(At())),e}function At(){let t=[];return r.forEach((e,n)=>{let a=String(e.code||"").trim();if(!a){let i=String(e._codeTyped||"").trim();if(i){let F=!!J(i);t.push("\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 "+(Number(e.line_no)||n+1)+" : CODE \u201C"+i+"\u201D "+(F?"\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E04\u0E49\u0E19\u0E40\u0E08\u0E2D (\u0E04\u0E25\u0E34\u0E01\u0E40\u0E25\u0E37\u0E2D\u0E01 CODE \u0E19\u0E35\u0E49\u0E43\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23)":"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23 \u2014 \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E04\u0E49\u0E19\u0E40\u0E08\u0E2D\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19"));return}(String(e.description||"").trim()!==""||String(e.cost??"").trim()!==""||String(e.price??"").trim()!==""||String(e.amount??"").trim()!=="")&&t.push("\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 "+(Number(e.line_no)||n+1)+" : \u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E25\u0E37\u0E2D\u0E01 CODE \u0E08\u0E32\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23");return}let c=String(e.charge_kind).toUpperCase()==="ADVANCE"?"ADVANCE":"SERVICE",o=J(a);if(!o){t.push("\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 "+(Number(e.line_no)||n+1)+" : CODE \u201C"+a+"\u201D \u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23 (\u0E2B\u0E23\u0E37\u0E2D\u0E16\u0E39\u0E01\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19) \u2014 \u0E40\u0E25\u0E37\u0E2D\u0E01 CODE \u0E43\u0E2B\u0E21\u0E48");return}let s=X(o);s&&s!==c&&t.push("\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48 "+(Number(e.line_no)||n+1)+" : CODE \u201C"+a+"\u201D \u0E43\u0E0A\u0E49\u0E01\u0E31\u0E1A "+s+" \u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19 "+(s==="ADVANCE"?"Receipt":"Service")+" \u2014 \u0E40\u0E25\u0E37\u0E2D\u0E01 CODE \u0E43\u0E2B\u0E21\u0E48 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01 CODE \u0E40\u0E14\u0E34\u0E21\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E1B\u0E23\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17")}),t}N.addEventListener("input",t=>{if(t.target.closest('[data-k="qty"],[data-k="price"]')){let e=Number(t.target.closest("tr").dataset.i);r[e]&&(r[e]._calc630=!0)}if(t.target.closest('[data-k="description"]')){let e=Number(t.target.closest("tr").dataset.i);r[e]&&(r[e]._autoDesc=!1)}if(t.target.closest('[data-k="amount"]')){let e=Number(t.target.closest("tr").dataset.i);r[e]&&(r[e]._autoAmt=!1)}$()}),N.addEventListener("change",t=>{if(t.target.closest('[data-k="charge_kind"]')){let pv484=(t.target.querySelector("option[selected]")||{}).value;N.querySelectorAll("tr").forEach(c=>M(c,Number(c.dataset.i)));let e=Number(t.target.closest("tr").dataset.i),n=r[e]&&r[e].code?J(r[e].code):null,a=n?X(n):null;a&&r[e].charge_kind!==a&&(r[e].charge_kind=a,p("\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E16\u0E39\u0E01\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E15\u0E32\u0E21 CODE \u201C"+r[e].code+"\u201D = "+(a==="ADVANCE"?"Receipt":"Service"),"err")),r=tt(r),q(),FC912(N,e,"charge_kind")/* V.912 : ไม่จัดเรียงระหว่างกรอก */;return}if(t.target.closest('[data-k="qty"],[data-k="price"]')&&t.target.value!==""){let v630=R630(t.target.value);v630!==""&&String(v630)!==t.target.value&&(t.target.value=String(v630))}if(t.target.closest('[data-k="unit"]')){let o630=t.target.querySelector("[data-old630]");o630&&t.target.value!==o630.value&&o630.remove()}$()}),N.addEventListener("click",t=>{let e=t.target.closest("[data-del]");if(!e)return;let n=Number(e.closest("tr").dataset.i);N.querySelectorAll("tr").forEach(a=>M(a,Number(a.dataset.i))),r.splice(n,1),r.length||r.push(ot(1)),r=tt(r)/* V.912 */,q()}),EN890(N),u("#bm-add").onclick=()=>{N.querySelectorAll("tr").forEach(e=>M(e,Number(e.dataset.i)));/* V.929 : กดแล้วเพิ่มแถวใหม่ต่อท้ายทันทีทุกครั้ง — ไม่ตรวจว่าแถวก่อนหน้ากรอกครบหรือยัง (แถวว่างไม่ถูกคำนวณ / ไม่ถูกบันทึก ตามกฎเดิมตอนบันทึก) *//* V.912 : เพิ่มต่อจากรายการสุดท้ายตามลำดับ — ไม่จัดเรียงระหว่างกรอก */let nr484=ot(r.length+1);r.push(nr484),r=tt(r),q();let t=N.querySelector('tr[data-uid890="'+(nr484._uid890||"\0")+'"] [data-k="description"]')||N.querySelector('tr[data-i="'+r.indexOf(nr484)+'"] [data-k="description"]');t&&t.focus()},u("#bm-sort").onclick=()=>{N.querySelectorAll("tr").forEach(e=>M(e,Number(e.dataset.i)));let t=et(r);r=tt(sf484(r)),q(),p(t.ok?"\u0E40\u0E23\u0E35\u0E22\u0E07\u0E25\u0E33\u0E14\u0E31\u0E1A\u0E43\u0E2B\u0E21\u0E48\u0E40\u0E1B\u0E47\u0E19 1\u2013"+r.length+" \u0E41\u0E25\u0E49\u0E27":"\u0E40\u0E23\u0E35\u0E22\u0E07\u0E41\u0E25\u0E30\u0E44\u0E25\u0E48\u0E40\u0E25\u0E02\u0E43\u0E2B\u0E21\u0E48\u0E41\u0E25\u0E49\u0E27 \u2014 \u0E15\u0E23\u0E27\u0E08\u0E25\u0E33\u0E14\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E23\u0E2D\u0E01\u0E44\u0E27\u0E49\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07",t.ok?"ok":"err")};let O=null,K=null,E=y||null,v=t=>g.querySelector(t);function G(t,e,n){O=t,K=e||(t?"DRAFT":null);let a=K==="POSTED",c=!!t;n!==void 0&&(E=n);let o=document.querySelector("#nj-modal .modal-h h3");o&&(o.textContent=St(E));let s=E&&E.invoice_no&&!/^DRAFT-/.test(E.invoice_no)?E.invoice_no:null,i=l.querySelector("#bm-invno");i&&(i.value=s||"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02");let A=l.querySelector("#bm-invdate");if(A){let D=E&&E.invoice_date||u("#bm-date").value||"";A.value=D?L(D):"-"}let F=l.querySelector("#bm-state");if(F){let D=s;F.className="bm-state "+(a?"is-posted":c?"is-draft":"is-new"),F.innerHTML=a?`<span class="bm-state-b">POSTED</span>
           <span>\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 INVOICE <b>${h(D||"-")}</b></span>
           <span class="bm-state-n">\u0E40\u0E02\u0E49\u0E32\u0E04\u0E34\u0E27 ${w==="ADVANCE"?"FINANCE \u203A Advance (\u0E23\u0E2D\u0E08\u0E48\u0E32\u0E22/\u0E40\u0E04\u0E25\u0E35\u0E22\u0E23\u0E4C)":"FINANCE \u203A Receipt (\u0E23\u0E2D\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30)"} \u0E41\u0E25\u0E49\u0E27
             \xB7 \u0E41\u0E01\u0E49\u0E44\u0E02\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E14 UNPOST \u0E01\u0E48\u0E2D\u0E19</span>`:c?s?`<span class="bm-state-b">\u0E23\u0E48\u0E32\u0E07</span>
               <span>\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 INVOICE <b>${h(s)}</b></span>
               <span class="bm-state-n">\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02 INVOICE \u0E41\u0E25\u0E49\u0E27 \xB7 \u0E22\u0E31\u0E07\u0E41\u0E01\u0E49\u0E44\u0E02\u0E44\u0E14\u0E49 \xB7 \u0E01\u0E14 POST \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E44\u0E1B
                 ${w==="ADVANCE"?"FINANCE \u203A Advance":"FINANCE \u203A Receipt"}</span>`:`<span class="bm-state-b">\u0E23\u0E48\u0E32\u0E07</span>
               <span class="bm-state-n">\u0E23\u0E48\u0E32\u0E07\u0E40\u0E14\u0E34\u0E21\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E25\u0E02 \u2014 \u0E01\u0E14\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02 INVOICE</span>`:`<span class="bm-state-b">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01</span>
             <span class="bm-state-n">\u0E01\u0E23\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01</span>`}v("#bm-del").hidden=!1,v("#bm-unpost").hidden=!1,v("#bm-del").disabled=a||!c||!!s||!Pt("ACCOUNTING"),v("#bm-del").title=s?"\u0E25\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2014 \u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02 INVOICE "+(s||"")+" \u0E41\u0E25\u0E49\u0E27 \u0E15\u0E49\u0E2D\u0E07\u0E43\u0E0A\u0E49 \u201C\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 INVOICE / VOID\u201D \u0E41\u0E17\u0E19":"",v("#bm-unpost").disabled=!a,v("#bm-back-doc").hidden=!1,v("#bm-back-doc").disabled=a,v("#bm-back-doc").title=a?"\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2014 INVOICE POST \u0E41\u0E25\u0E49\u0E27 \u0E15\u0E49\u0E2D\u0E07 UNPOST \u0E2B\u0E23\u0E37\u0E2D CANCEL \u0E01\u0E48\u0E2D\u0E19":"\u0E2A\u0E48\u0E07\u0E07\u0E32\u0E19\u0E01\u0E25\u0E31\u0E1A DOCUMENT \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E23\u0E30\u0E1A\u0E38\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25 (\u0E07\u0E32\u0E19\u0E43\u0E1A\u0E40\u0E14\u0E34\u0E21 \u0E40\u0E25\u0E02\u0E07\u0E32\u0E19\u0E40\u0E14\u0E34\u0E21)";let $t=_t("void",d.charge_type,d.company_group);v("#bm-void").hidden=!$t,v("#bm-void").disabled=!$t||!s,v("#bm-void").title=s?"\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 INVOICE "+s+" \u2014 \u0E07\u0E32\u0E19\u0E08\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01 INVOICE":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E25\u0E02 INVOICE \u0E43\u0E2B\u0E49\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01",v("#bm-draft").hidden=a,(l.querySelector("#bm-wait886")||{}).hidden=a,/* V.886 */v("#bm-post").hidden=a,v("#bm-print").disabled=!c,v("#bm-post").disabled=!c;w==="SERVICE"&&XP1024.btn(v("#bm-post").closest(".modal")||document,"#bm-post",{job_ids:[b]});/* V.1024 */let Vt=v("#bm-print").querySelector("span");Vt&&(Vt.textContent="Print"),l.querySelectorAll("#bm-tbody input, #bm-tbody select, #bm-add, #bm-sort").forEach(D=>{D.disabled=a});let Lt=l.querySelector(".jm-sec.jm-doc");Lt&&Lt.classList.toggle("jm-doc-ro",a),l.querySelectorAll("#bm-doc-body input:not(#bm-pdate):not(#bm-invno), #bm-doc-body textarea, .sf551-ro input:not(#bm-pdate):not(#bm-invno), .sf551-ro textarea").forEach(D=>{D.type==="checkbox"?D.dataset.ro=a?"1":"":D.readOnly=a});XF619.forEach(f=>{let x619=l.querySelector("#bmd-"+f.id);x619&&x619.tagName==="SELECT"&&(x619.disabled=a);let s640=l.querySelector("#bmd-"+f.id+"-sel");s640&&(s640.disabled=a)});/* V.619 : ช่อง Dropdown ของทะเบียน MASTER ล็อกหลัง POST เหมือนช่องอื่น */let jt=l.querySelector("#bm-locked");jt&&(jt.hidden=!a);RO574(l);{let x=l.querySelector("#bm-pdate"),y=l.querySelector("#bm-pdate-save"),z=l.querySelector("#bm-invdate");x&&y&&z&&(x.hidden=!a,y.hidden=!a,z.hidden=a,a&&(x.value=E&&E.invoice_date||u("#bm-date").value||""))}}let ye=t=>(G(t,"DRAFT"),ut());function ge(t){$();let e=et(r);if(!e.ok)return mt(e.errors),p("\u0E41\u0E01\u0E49\u0E25\u0E33\u0E14\u0E31\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E2B\u0E49\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E48\u0E2D\u0E19","err"),null;let n=At();if(n.length)return mt(e.errors.concat(n)),p("CODE \u0E01\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E2D\u0E07\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E19 \u2014 \u0E41\u0E01\u0E49\u0E01\u0E48\u0E2D\u0E19\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01","err"),null;if(!u("#bm-date").value)return p("\u0E23\u0E30\u0E1A\u0E38\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25","err"),null;let a=sf484(r),c=a.filter(i=>i.description&&Number(i.amount)>0),o=a.filter(i=>i.description||Number(i.amount)>0);if(c.length!==o.length)return p("\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E01\u0E23\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A (\u0E02\u0E32\u0E14\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E2B\u0E23\u0E37\u0E2D\u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E07\u0E34\u0E19)","err"),null;if(t&&!c.length)return p("\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 1 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","err"),null;/* V.912 : ไม่จัดเรียงหน้าจอตอนนี้ — รอให้บันทึกสำเร็จก่อน (ข้อมูลที่ส่งไปบันทึกเรียงแล้วใน c) */let s=u("#bm-due-pv").dataset.calc||null;return{job_id:b,invoice_date:u("#bm-date").value||null,due_date:s,items:c.map((i,ix484)=>({line_no:ix484+1,code:i.code,description:i.description,qty:i.qty===""||i.qty==null?null:Number(i.qty),unit:String(i.unit??"").trim()||null,price:i.price===""||i.price==null?null:Number(i.price),amount:Number(i.amount),cost:Number(i.cost)||0,charge:Number(i.charge)||0,charge_kind:i.charge_kind,vat_applicable:i.vat_applicable!==!1,wht_applicable:!!i.wht_applicable,vat_rate:i.vat_rate==null||i.vat_rate===""?null:Number(i.vat_rate),wht_rate:i.wht_rate==null||i.wht_rate===""?null:Number(i.wht_rate)}))}}let Ee=()=>!!(l.querySelector("#bm-locked")&&!l.querySelector("#bm-locked").hidden);function It(){let t=c=>l.querySelector("#bmd-"+c),e=c=>{let o=t(c);return o?(o.value||"").trim():""},n=c=>{let o=t(c);return!!(o&&o.checked)},a=c=>e(c)!=="";return{id:b,data_type:e("mode")||null,job_category:FC620(e("cat"),t("cat-other")),agency_via:e("agency")||null,agency_via_other:Xt(e("agency"))&&e("agency-other")||null,permit_name:e("permit")||null,permit_name_other:e("permit")===Wt&&e("permit-other")||null,doc_exempt:n("exempt"),doc_inspect:n("inspect"),cargo_fcl:n("fcl"),cargo_lcl:n("lcl"),cargo_fz:n("fz"),cargo_fz_fz:n("fzfz"),...(t("bonded")?{cargo_bonded:n("bonded")}:{}),doc_fee:n("fee"),...C("doc_travel")?{doc_travel:n("travel"),doc_print:n("print"),...C("doc_print_sheets")?PS782(l,"bmd-"):{}/* V.782 */,doc_labor:n("labor"),doc_ot_nj:n("otnj"),doc_0409_cust:n("c0409"),doc_0409_nocollect:n("n0409")}:{},...kt?kt.value():{},company_invoice_id:Q(t("comp"))||null,customs_declaration_no:e("decl")||null,source_invoice_no:e("srcinv")||null,house_bl_no:e("hbl")||null,master_bl_no:e("mbl")||null,booking_no:e("book")||null,qty_container:e("qtyc")===""?null:e("qtyc"),eta:e("eta")||null,etd:e("etd")||null,release_date:e("rel")||null,delivery_date:e("dlv")||null,import_port:e("port")||null,...XV619(t,{has:C}),...st?{lift_on_wharf_flag:n("lift-f"),storage_charge_flag:n("stor-f"),...t("lift-n")?{lift_on_wharf_note:e("lift-n")||null}:{},...t("stor-n")?{storage_charge_note:e("stor-n")||null}:{},...U(l,"bmd-",d,"lift-f")!==void 0?{lift_on_wharf_note:U(l,"bmd-",d,"lift-f")}:{},...U(l,"bmd-",d,"stor-f")!==void 0?{storage_charge_note:U(l,"bmd-",d,"stor-f")}:{}}:{lift_on_wharf_flag:a("lift-n"),lift_on_wharf_note:e("lift-n")||null,storage_charge_flag:a("stor-n"),storage_charge_note:e("stor-n")||null},...C("doc_overtime")?{doc_overtime:n("ovt")}:{},...C("doc_mass")?{doc_mass:n("mass")}:{},...ct?{expected_updated_at:ct}:{},customer_id:Q(t("cust"))||null,customer_job_no:e("cjob")||null,note:e("note")||null,...C("release_port")&&t("relport")?{release_port:t("relport").value||null,release_port_other:Yt(t("relport").value)&&e("relport-other")||null}:{},...C("vessel_name")&&t("vessel")?{vessel_name:e("vessel")||null}:{},...C("credit_term_days")&&t("term")?{credit_term_days:e("term")===""?null:Number(e("term"))}:{},...C("due_date")&&t("due")?{due_date:e("due")||null}:{},...C("invoice_date")&&t("invdate")?{invoice_date:e("invdate")||null}:{}}}let Ne=()=>!!b&&_t("edit",d.charge_type,d.company_group)&&!Ee(),bt=t=>{let{expected_updated_at:e,...n}=t||{};return JSON.stringify(n)},Tt=bt(AC574(It())),Ce=t=>{let e=String(t&&t.message||"");return/njacc_save_billing_with_doc/.test(e)&&/(does not exist|Could not find|schema cache|42883|PGRST202)/i.test(e)};async function W(t,e){let n=ge(!1);if(!n)return null;if(Ne()&&!VS782(l,"bmd-",!1,p))return null;/* V.782 */t&&_(t,!0);let a=Ne()?AC574(It()):null,c=a&&bt(a)!==Tt?a:null;if(c){l.querySelectorAll("#bm-doc-body .fld.invalid").forEach(s=>s.classList.remove("invalid")),l.querySelectorAll("#bm-doc-body .err-msg").forEach(s=>s.remove());let o=re(l,{p:"bmd-",charge:w}).filter(x=>w!=="ADVANCE"||x.key!=="mode"&&x.key!=="cat");if(se(l,o,{p:"bmd-"}),o.length){let s=l.querySelector("#bm-doc-body"),i=l.querySelector("#bm-doc-tg");return s&&s.hidden&&i&&i.click(),p(ce(o),"err"),null}}try{let o;try{vt(b),o=await ue({doc:c,invoice:n})}catch(s){throw Ce(s)?new Error("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u2014 \u0E23\u0E30\u0E1A\u0E1A\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E23\u0E49\u0E2D\u0E21 (\u0E15\u0E49\u0E2D\u0E07\u0E23\u0E31\u0E19 sql/RUN-NOW/RUN-43 \u0E41\u0E25\u0E30 RUN-99 \u0E01\u0E48\u0E2D\u0E19) \xB7 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E14\u0E16\u0E39\u0E01\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01"):s}return o&&o.invoice_no&&(E=Object.assign({},E||{},{invoice_no:o.invoice_no,status:"DRAFT"})),o&&o.job_updated_at&&(ct=o.job_updated_at),it=!1,a&&(Tt=bt(a)),vt(b),ye(o.id),(function(){try{N.querySelectorAll("tr").forEach(x=>M(x,Number(x.dataset.i)));var kp912=r.filter(x=>!BK912(x));r=tt(sf484(kp912.length?kp912:r)),q()}catch(e912){}})()/* V.912 : จัดเรียงหลังบันทึกสำเร็จ */,(w==="SERVICE"&&await XP717a(l,b)),(lc956&&await SV956(l,"bmd-",b)),/* V.956 : \u0E23\u0E2D\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 LCL \u0E01\u0E48\u0E2D\u0E19\u0E41\u0E08\u0E49\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 */w==="ADVANCE"&&!(await AD698.after(l,b))?null:(e||p(o&&o.invoice_no&&!/^DRAFT-/.test(o.invoice_no)?"\u2705 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 ("+o.items+" \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23) \u2014 INVOICE "+o.invoice_no:"\u2705 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 ("+o.items+" \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23)","ok"),o)}catch(o){let d620=DP620(l,o);if(d620){let s=l.querySelector("#bm-doc-body .fld.invalid"),x=s&&s.closest(".jm546-sec");x&&!x.classList.contains("is-open")&&(x.querySelector(".jm546-h")||{click(){}}).click();p(d620,"err");return null}return S(o),null}finally{t&&_(t,!1)}}l.addEventListener("click",async t=>{let e=t.target.closest&&t.target.closest("#bm-pdate-save");if(!e)return;let n=l.querySelector("#bm-pdate"),a=n&&n.value,c=E&&E.id||O;if(!c){p("\u0E44\u0E21\u0E48\u0E1E\u0E1A INVOICE","err");return}if(!a){p("\u0E23\u0E30\u0E1A\u0E38\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE","err"),n&&n.focus();return}if(E&&E.invoice_date===a){p("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E14\u0E34\u0E21 \u2014 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E41\u0E1B\u0E25\u0E07","err");return}_(e,!0);try{let{m:o}=await import("./chunk-SGWIBJH6.js"),i=await o("njacc_invoice_set_date",{p:{invoice_id:c,invoice_date:a}});if(!i||!i.invoice_date)throw new Error("\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");E=Object.assign({},E||{},{invoice_date:i.invoice_date,due_date:i.due_date??null}),u("#bm-date").value=i.invoice_date,u("#bm-due").value=i.due_date||"";let s=l.querySelector("#bmd-invdate");s&&(s.value=i.invoice_date),G(c,K,E),ut(),p("\u2705 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u2014 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE "+L(i.invoice_date)+(i.due_date?" \u00B7 Due Date "+L(i.due_date):"")+" (\u0E40\u0E25\u0E02 "+(i.invoice_no||"")+" \u0E40\u0E14\u0E34\u0E21)","ok"),typeof m=="function"&&m()}catch(i){S(i)}finally{let x=l.querySelector("#bm-pdate-save");x&&_(x,!1)}}),g.querySelector("#bm-draft").onclick=async t=>{await W(t.target,!1)&&typeof m=="function"&&m()},BN886(g,b),/* V.887 */(g.querySelector("#bm-wait886")||{}).onclick=async t=>{let b886=t.currentTarget;if(b886.disabled)return;let o886=await W(b886,!0);if(!o886){p("ยังบันทึกไม่ได้ — ตรวจข้อมูลที่ไฮไลต์ไว้ แล้วกด “บันทึก — รอรวมวางบิล” อีกครั้ง","err");return}/* V.888 */if(!o886.items){p("ต้องมีรายการค่าบริการอย่างน้อย 1 รายการ","err");return}b886.disabled=!0;try{await RPC886("njacc_mrg886_mark",{p:{job_id:b}});try{window.dispatchEvent(new CustomEvent("njacc:mrg888"))}catch(e888){}/* V.888 : แท็บ "รวม INVOICE" ที่เปิดอยู่โหลดรายการใหม่ทันที */p("✅ บันทึกแล้ว ("+o886.items+" รายการ) — สถานะ : รอรวมวางบิล · ดูได้ที่แถบ “รวม INVOICE”","ok");typeof m=="function"&&m()}catch(e886){/njacc_mrg886_/.test(String(e886&&e886.message||""))&&/(does not exist|Could not find|schema cache|42883|PGRST202)/i.test(String(e886&&e886.message||""))?p("บันทึกรายการแล้ว แต่ยังตั้งสถานะรอรวมไม่ได้ — ฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-886 ก่อน)","err"):S(e886)}finally{b886.disabled=!1}},/* V.886 */g.querySelector("#bm-del").onclick=async t=>{if(!O)return;let e=await R("<b>\u0E25\u0E1A\u0E23\u0E48\u0E32\u0E07\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</b> \u2014 \u0E25\u0E1A\u0E41\u0E25\u0E49\u0E27\u0E01\u0E39\u0E49\u0E04\u0E37\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49",{reason:!0,okLabel:"\u0E25\u0E1A\u0E23\u0E48\u0E32\u0E07",danger:!0});if(e){_(t.target,!0);try{await P("bm-del-"+O,()=>le(O,e)),j(),p("\u0E25\u0E1A\u0E23\u0E48\u0E32\u0E07\u0E41\u0E25\u0E49\u0E27","ok"),typeof m=="function"&&m()}catch(n){S(n),_(t.target,!1)}}},g.querySelector("#bm-void").onclick=async t=>{let e=E&&E.id||O;if(!e)return;let n=await R("<b>\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 INVOICE</b> \u2014 \u0E07\u0E32\u0E19\u0E08\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01 INVOICE (\u0E41\u0E16\u0E27\u0E43\u0E1A\u0E40\u0E14\u0E34\u0E21\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E16\u0E32\u0E19\u0E30 VOID \xB7 \u0E40\u0E25\u0E02\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E19\u0E33\u0E44\u0E1B\u0E43\u0E0A\u0E49\u0E0B\u0E49\u0E33)",{reason:!0,okLabel:"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01",danger:!0});if(n){_(t.target,!0);try{let a=await import("./invoice-api-GDLFYXDM.js");await P("bm-void-"+e,()=>a.voidInvoice(e,n,B())),j(),p("\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 INVOICE \u0E41\u0E25\u0E49\u0E27 \u2014 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01 INVOICE","ok"),typeof m=="function"&&m()}catch(a){S(a,"\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 INVOICE \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"),_(t.target,!1)}}},g.querySelector("#bm-back-doc").onclick=async t=>{let e=await R("<b>\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB</b> \u2014 \u0E2A\u0E48\u0E07\u0E07\u0E32\u0E19 <b>"+h(d.job_no||"-")+"</b> \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E35\u0E48 DOCUMENT<br>\u0E07\u0E32\u0E19\u0E43\u0E1A\u0E40\u0E14\u0E34\u0E21 \u0E40\u0E25\u0E02\u0E07\u0E32\u0E19\u0E40\u0E14\u0E34\u0E21 \xB7 \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E41\u0E25\u0E30\u0E44\u0E1F\u0E25\u0E4C\u0E41\u0E19\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E04\u0E23\u0E1A"+(E?"<br>\u0E23\u0E48\u0E32\u0E07 INVOICE \u0E17\u0E35\u0E48\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E08\u0E30\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21 (\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E25\u0E1A)":""),{reason:!0,okLabel:"\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB",danger:!1});if(e){_(t.target,!0);try{let n=await import("./charge-api-IXVXYNAN.js"),a=await P("bm-back-doc-"+b,()=>n.returnJobToDocument(b,e,B()));j(),p("\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB "+(a&&a.job_no||"")+" \u0E44\u0E1B DOCUMENT \u0E41\u0E25\u0E49\u0E27","ok"),typeof m=="function"&&m()}catch(n){S(n,"\u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"),_(t.target,!1)}}},g.querySelector("#bm-unpost").onclick=async t=>{if(!O)return;let e=await R("<b>UNPOST \u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49</b> \u2014 \u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E48\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E41\u0E01\u0E49\u0E44\u0E02\u0E15\u0E48\u0E2D (\u0E40\u0E25\u0E02 INVOICE \u0E40\u0E14\u0E34\u0E21\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49 \xB7 POST \u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E40\u0E25\u0E02\u0E40\u0E14\u0E34\u0E21)",{reason:!0,okLabel:"UNPOST"});if(e){_(t.target,!0);try{await P("bm-unpost-"+O,()=>de(O,e,B())),await pt(),p("UNPOST \u0E41\u0E25\u0E49\u0E27 \u2014 \u0E01\u0E25\u0E31\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E48\u0E32\u0E07 \u0E41\u0E01\u0E49\u0E44\u0E02\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49 (\u0E40\u0E25\u0E02 INVOICE \u0E40\u0E14\u0E34\u0E21\u0E16\u0E39\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49)","ok"),typeof m=="function"&&m()}catch(n){S(n)}finally{_(t.target,!1)}}};function Se(){let t=g.querySelector("#bm-print-tpl"),e=t?t.value:"";if(!e)return null;let n=x.find(a=>a.id===e);return n?{...n,fields:nt}:(p("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01 \u2014 \u0E43\u0E0A\u0E49\u0E41\u0E1A\u0E1A\u0E21\u0E32\u0E15\u0E23\u0E10\u0E32\u0E19\u0E41\u0E17\u0E19","err"),t&&(t.value=""),null)}async function ke(t){let e=K==="POSTED";if(e)t&&_(t,!0);else if(!await W(t,!0))return;try{let n=await H(b);await MQ886(n,b);/* V.887 */if(!n){p(e?"\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23":"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E48\u0E32\u0E07","err");return}let D584=await import("./invoice-doc-Z7R3FZTL.js"),j631=await Jt(b).catch(()=>null)||d;/* V.631 : MODE / \u0E08\u0E33\u0E19\u0E27\u0E19\u0E15\u0E39\u0E49 \u0E08\u0E32\u0E01 JOB \u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 (\u0E2B\u0E25\u0E31\u0E07 SAVE) \u00B7 \u0E2D\u0E48\u0E32\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 */IV584(()=>D584.openInvoiceDoc(n,{draft:!e,kind:w,tpl:Se(),job:j631,hideDraft:!0,fixedRows:15,accFilename:!0,whtPositive:!0}))}catch(n){S(n)}finally{e&&t&&_(t,!1)}}HD570(g);g.querySelector("#bm-print").onclick=t=>{let b=t.currentTarget;PK570(g,b,()=>ke(b))};let qt=g.querySelector("#bm-xls");qt&&(qt.onclick=async t=>{let e=t.currentTarget;if(!(!(K==="POSTED")&&!await W(e,!0))){_(e,!0);try{let a=await H(b);if(!a){p("\u0E2D\u0E48\u0E32\u0E19\u0E43\u0E1A\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E08\u0E32\u0E01 Backend \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01","err");return}if(!a.invoice_no||/^DRAFT-/.test(String(a.invoice_no))){p("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35 Invoice No. \u0E08\u0E23\u0E34\u0E07 \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01","err");return}let j650=await Jt(b).catch(()=>null)||d,o=await(await import("./soa-export-IJ44BMZQ.js")).exportSoa(a,j650,{mode654:!0});/* V.654 : คอลัมน์ E ตามโหมด JOB (IM = House B/L No. · EX = Booking No.) *//* V.650 : JOB ล่าสุดหลัง SAVE (Booking / FZ / เบอร์ตู้) — แบบเดียวกับ Print V.631 */p("\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 "+o.fileName+" \u0E41\u0E25\u0E49\u0E27 ("+o.rows+" \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23)"+(o.warn?" \u00B7 \u26A0 \u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E22\u0E2D\u0E14 : "+o.warn:""),o.warn?"err":"ok")/* V.627 */}catch(a){S(a)}finally{_(e,!1)}}}),g.querySelector("#bm-post").onclick=async t=>{let e=await W(t.target,!0);if(!e)return;if(!e.items){p("\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 1 \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","err");return}if(await R(`<b>\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19 POST</b> \u2014 ${e.items} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \xB7 Grand Total <b>${V(e.total_amount)}</b> \u0E1A\u0E32\u0E17<br>`+(e.invoice_no&&!/^DRAFT-/.test(e.invoice_no)?`\u0E43\u0E0A\u0E49\u0E40\u0E25\u0E02 INVOICE <b>${h(e.invoice_no)}</b> `:"\u0E23\u0E30\u0E1A\u0E1A\u0E08\u0E30\u0E2D\u0E2D\u0E01\u0E40\u0E25\u0E02 INVOICE \u0E43\u0E2B\u0E21\u0E48 ("+(w==="ADVANCE"?"NJAD":"NJL")+") \u0E15\u0E2D\u0E19 POST \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 ")+"<br>POST \u0E41\u0E25\u0E49\u0E27\u0E07\u0E32\u0E19\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 ACCOUNTING \u2014 \u0E01\u0E14 <b>\u2705 \u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19</b> \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E40\u0E02\u0E49\u0E32 <b>"+(w==="ADVANCE"?"FINANCE &gt; Advance":"FINANCE &gt; Receipt")+"</b>",{okLabel:"POST"})){_(t.target,!0);try{let a=await P("bm-post-"+e.id,()=>ie(e.id,fe,RS946.r||void 0));await pt(),p("POST \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u2014 INVOICE "+a.invoice_no+" \xB7 \u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19 ACCOUNTING \u2014 \u0E01\u0E14 \u2705 \u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E48\u0E07\u0E40\u0E02\u0E49\u0E32 "+(w==="ADVANCE"?"FINANCE \u203A Advance":"FINANCE \u203A Receipt"),"ok"),typeof m=="function"&&m()}catch(a){S(a)}finally{_(t.target,!1)}}};DW940(g,b,w)/* V.941 */;async function pt(){try{let t=await H(b);if(!t){G(null,null,null);return}G(t.id,t.status,t),t.invoice_date&&(u("#bm-date").value=t.invoice_date),t.due_date&&(u("#bm-due").value=t.due_date);let e=(t.items||[]).map(n=>({line_no:n.line_no,code:n.code,description:n.description,...(x=>({qty:x.qty,price:x.price,unit:x.unit}))(SF551.qpu(n)),amount:n.amount,cost:n.cost??"",charge:n.charge,charge_kind:n.charge_kind,vat_rate:n.vat_rate,wht_rate:n.wht_rate,vat_applicable:Number(n.vat_rate)>0,wht_applicable:Number(n.wht_rate)>0,_autoAmt:!1,_autoDesc:!1}));if(e.length){if(t.status!=="POSTED")for(let n of e){let a=xt(String(n.charge_kind).toUpperCase()==="ADVANCE"?"ADVANCE":"SERVICE").find(c=>c.code===n.code);a&&(n.vat_rate=Et(a),n.wht_rate=Nt(a),n.vat_applicable=Number(n.vat_rate)>0,n.wht_applicable=Number(n.wht_rate)>0)}r=tt(sf484(e)),q()}G(t.id,t.status,t),t.status==="POSTED"&&t.invoice_date&&(()=>{let x=l.querySelector("#bmd-invdate");x&&(x.value=t.invoice_date)})(),ut()}catch(t){S(t)}}pt(),q()}/* V.544 \u00B7 ACCOUNTING \u2014 SERVICE / ADVANCE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E08\u0E31\u0E14\u0E27\u0E32\u0E07\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 \u2014 \u0E22\u0E49\u0E32\u0E22 Element \u0E40\u0E14\u0E34\u0E21 (id / \u0E04\u0E48\u0E32 / Event / \u0E2A\u0E16\u0E32\u0E19\u0E30 Enabled-Disabled \u0E40\u0E14\u0E34\u0E21) \u0E44\u0E21\u0E48\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07/\u0E1B\u0E38\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48 \u0E44\u0E21\u0E48\u0E25\u0E1A\u0E1B\u0E38\u0E48\u0E21
   \u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27 4 \u0E01\u0E32\u0E23\u0E4C\u0E14 (JOB NJ \u00B7 INVOICE NJ/ADV \u00B7 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 \u00B7 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19) \u00B7 DOCUMENT accordion \u0E40\u0E14\u0E34\u0E21 + \u0E44\u0E2D\u0E04\u0E2D\u0E19 \u00B7 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE" + \u0E1B\u0E38\u0E48\u0E21 + \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u0E02\u0E27\u0E32\u0E2A\u0E38\u0E14
   Footer 3 \u0E01\u0E25\u0E38\u0E48\u0E21 : \u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23 (UNPOST CANCEL DELETE \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A JOB) \u00B7 \u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A / \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 (\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1B\u0E23\u0E34\u0E49\u0E19 EXCEL EXPORT Print Draft) \u00B7 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E30\u0E42\u0E1E\u0E2A\u0E15\u0E4C (POST \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 \u0E1B\u0E34\u0E14) */
function LY544(l) {
  try {
    var md = l.closest(".modal"), hd = l.querySelector("[data-bmhead]"), inv = l.querySelector(".jm-sec.jm-inv"), mf = md && md.querySelector(".modal-f");
    if (!md || !hd || !inv || !mf || md.classList.contains("jm544")) return;
    md.classList.add("jm544");
    md.parentElement && md.parentElement.classList.add("jm544-bk");
    var el = function (cls, html) { var d = document.createElement("div"); d.className = cls; if (html != null) d.innerHTML = html; return d; },
      svg = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; },
      IC_JOB = svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
      IC_DOC = svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>'),
      IC_CAL = svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
      IC_LST = svg('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
      ICS = [IC_JOB, IC_DOC, IC_CAL, IC_CAL];
    /* \u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27 : \u0E1B\u0E49\u0E32\u0E22 + \u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E14\u0E34\u0E21 \u2192 \u0E01\u0E32\u0E23\u0E4C\u0E14 4 \u0E43\u0E1A */
    var cur = null, n = 0, kids = Array.prototype.slice.call(hd.children);
    kids.forEach(function (c) {
      if (c.classList.contains("jm-auto-lb")) {
        var cd = el("jm544-card"), tx = el("jm544-ctx");
        cd.appendChild(el("jm544-ic", ICS[n++] || IC_DOC)); cd.appendChild(tx); hd.appendChild(cd);
        c.textContent = c.textContent.replace(/\s*:\s*$/, ""); tx.appendChild(c); cur = tx;
      } else if (cur) cur.appendChild(c);
    });
    hd.classList.add("jm544-head");
    /* DOCUMENT : accordion \u0E40\u0E14\u0E34\u0E21 + \u0E44\u0E2D\u0E04\u0E2D\u0E19 */
    var tg = l.querySelector("#bm-doc-tg");
    tg && !tg.querySelector(".jm544-ti") && tg.insertAdjacentHTML("afterbegin", '<span class="jm544-ti">' + IC_DOC + "</span>");
    /* INVOICE : \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE" + \u0E1B\u0E38\u0E48\u0E21 + \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u0E02\u0E27\u0E32\u0E2A\u0E38\u0E14 \u00B7 \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E19\u0E30\u0E19\u0E33\u0E41\u0E22\u0E01\u0E1A\u0E23\u0E23\u0E17\u0E31\u0E14 */
    var t = inv.querySelector(":scope>.jm-sec-t"), row = inv.querySelector(":scope>.row"), add = l.querySelector("#bm-add");
    if (t && add) {
      var ih = el("jm544-ih");
      inv.insertBefore(ih, t);
      t.innerHTML = '<span class="jm544-ti">' + IC_LST + "</span>\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE";
      ih.appendChild(t); ih.appendChild(add);
    }
    row && row.classList.add("jm544-hint");
    /* Footer 3 \u0E01\u0E25\u0E38\u0E48\u0E21 (\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E34\u0E21\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14) */
    var ml = mf.querySelector(".mf-left"), mr = mf.querySelector(".mf-right");
    if (ml && mr) {
      var g1 = el("jm544-fg jm544-fg1"), g2 = el("jm544-fg jm544-fg2"), g3 = el("jm544-fg jm544-fg3"), b2 = el("jm544-fb"), b3 = el("jm544-fb");
      g1.appendChild(el("jm544-fgt", "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23"));
      ml.parentNode.insertBefore(g1, ml); g1.appendChild(ml);
      g2.appendChild(el("jm544-fgt", "\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A / \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01")); g2.appendChild(b2);
      g3.appendChild(el("jm544-fgt", "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E30\u0E42\u0E1E\u0E2A\u0E15\u0E4C")); g3.appendChild(b3);
      [".bm-tpl", "#bm-xls", "#bm-print"].forEach(function (s) { var x = mr.querySelector(":scope>" + s); x && b2.appendChild(x); });
      ["#bm-post", "#bm-draft", "[data-close]"].forEach(function (s) { var x = mr.querySelector(":scope>" + s); x && b3.appendChild(x); });
      Array.prototype.slice.call(mr.children).forEach(function (x) { b3.insertBefore(x, b3.firstChild); });
      mr.appendChild(g2); mr.appendChild(g3);
      mf.classList.add("jm544-f");
    }
  } catch (e) { try { console.warn("LY544", e); } catch (_e) {} }
}

/* V.546 \u2192 V.551 \u00B7 ACCOUNTING \u2014 SERVICE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E02\u0E49\u0E2D 1\u20135 \u0E1B\u0E23\u0E30\u0E01\u0E2D\u0E1A\u0E14\u0E49\u0E27\u0E22 "\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A DOCUMENT" (SF551 + AC546 \u0E17\u0E35\u0E48 import \u0E08\u0E32\u0E01\u0E42\u0E21\u0E14\u0E39\u0E25 DOCUMENT \u2014 \u0E15\u0E31\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19 \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E2A\u0E33\u0E40\u0E19\u0E32)
   \u0E02\u0E49\u0E2D 1\u20134 \u0E1E\u0E31\u0E1A \u00B7 \u0E02\u0E49\u0E2D 5\u20136 \u0E02\u0E22\u0E32\u0E22 \u00B7 \u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19 #bm-doc-body \u0E40\u0E14\u0E34\u0E21 (\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E25\u0E47\u0E2D\u0E01\u0E2B\u0E25\u0E31\u0E07 POST / Checkbox \u0E2D\u0E48\u0E32\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 / Validation \u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E49\u0E32\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E17\u0E33\u0E07\u0E32\u0E19\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21)
   \u0E02\u0E49\u0E2D 5 = INVOICE NJ (\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E14\u0E34\u0E21\u0E08\u0E32\u0E01\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27) \u00B7 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 \u00B7 Credit Term \u00B7 Due Date \u00B7 [\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE \u0E2B\u0E25\u0E31\u0E07 POST] \u00B7 \u0E02\u0E49\u0E2D 6 = \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE \u0E40\u0E14\u0E34\u0E21 */
function LY546B(l, w, d1004) {
  try {
    var md = l.closest(".modal"); if (!md || md.classList.contains("jm546") || w !== "SERVICE") return;
    var body = l.querySelector("#bm-doc-body"), tg = l.querySelector("#bm-doc-tg"), docSec = l.querySelector(".jm-sec.jm-doc"), inv = l.querySelector(".jm-sec.jm-inv"), head = l.querySelector("[data-bmhead]");
    var au = body && body.querySelector(".jm-auto"), cb = au && au.querySelector(".jm-auto-cb");
    if (!body || !tg || !docSec || !inv || !head || !au || !cb || !l.querySelector("#bmd-comp")) return;
    md.classList.add("jm546", "jm546-acc");
    /* \u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A : \u0E43\u0E0A\u0E49\u0E04\u0E25\u0E32\u0E2A/CSS \u0E0A\u0E38\u0E14\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A DOCUMENT \u2014 SERVICE (jm541 + jm543) */
    body.classList.add("sf551", "jm541", "jm543");
    var G = SF551.svc(l, "bmd-", { au: au, docBox: null, src: body, bl2: true });   /* V.574 : MASTER FORM — House/Master B/L ตำแหน่งเดียวกับ DOCUMENT (หัวข้อ 2) */
    if (!G) return;
    var secs = SF551.sections(G);
    /* \u0E02\u0E49\u0E2D 5 : INVOICE NJ (\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E14\u0E34\u0E21\u0E08\u0E32\u0E01\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27) \u0E19\u0E33\u0E2B\u0E19\u0E49\u0E32 \u00B7 \u0E41\u0E16\u0E27\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E08\u0E32\u0E01\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A \u00B7 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE \u0E2B\u0E25\u0E31\u0E07 POST \u0E17\u0E49\u0E32\u0E22\u0E41\u0E16\u0E27 */
    var cards = Array.prototype.slice.call(head.querySelectorAll(".jm544-card")), cInv = null, cDate = null;
    cards.forEach(function (c) { if (c.querySelector("#bm-invno")) cInv = c; else if (c.querySelector("#bm-invdate")) cDate = c; });
    var f = null;
    if (cInv) { f = document.createElement("div"); f.className = "fld jm546-invfld"; f.innerHTML = "<label>INVOICE NJ</label>"; cInv.classList.add("jm546-invcard"); f.appendChild(cInv); }
    var r5 = SF551.r5(l, "bmd-", f, G.g5);
    /* V.999 : ACCOUNTING → SERVICE — ช่อง "Kevin Job no." ต่อจาก INVOICE NJ (อ่านอย่างเดียว) = ค่าที่ Paste บันทึกข้อมูล เก็บไว้ที่ Customer Job No. ของ JOB (อ่านจากฐานข้อมูลทุกครั้งที่เปิดหน้าต่าง · ไม่มีค่า = ว่าง) */
    try {
      if (f && f.parentNode && !/INVOICE ADV/.test(head.textContent || "") && !l.querySelector("#bm-kevin")) {
        var k999 = document.createElement("div"); k999.className = "fld jm999-kev";
        k999.innerHTML = '<label>Kevin Job no.</label><input class="inp" id="bm-kevin" readonly disabled title="Kevin Job no. จาก Paste บันทึกข้อมูล (V.1004 : njacc_jobs.kevin_job_no · แยกจาก Customer Job No.)">';
        var v999 = ""; try { v999 = d1004 && d1004.kevin_job_no != null ? String(d1004.kevin_job_no) : ""; } catch (e9) { v999 = ""; }   /* V.1004 : ไม่ใช้ Customer Job No. แทน */
        k999.querySelector("#bm-kevin").value = v999.trim();
        f.parentNode.insertBefore(k999, f.nextSibling);
      }
    } catch (e9) {}
    if (cDate && r5) { var f2 = document.createElement("div"); f2.className = "fld jm546-pdate"; f2.innerHTML = "<label>\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE (\u0E41\u0E01\u0E49\u0E44\u0E02\u0E2B\u0E25\u0E31\u0E07 POST)</label>"; cDate.classList.add("jm546-datecard"); f2.appendChild(cDate); r5.appendChild(f2); }
    var pv2 = l.querySelector("#bm-due-pv"); pv2 && G.g5.appendChild(pv2);
    /* \u0E02\u0E49\u0E2D 6 : \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE \u0E40\u0E14\u0E34\u0E21 (\u0E2B\u0E31\u0E27\u0E40\u0E14\u0E34\u0E21 jm544-ih \u2192 \u0E2B\u0E31\u0E27\u0E1E\u0E31\u0E1A/\u0E02\u0E22\u0E32\u0E22 + \u0E1B\u0E38\u0E48\u0E21\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23) */
    var s6 = AC546.sec(6, "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 INVOICE / \u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25", "(ACCOUNTING \u0E01\u0E23\u0E2D\u0E01)", 6);
    var ih = inv.querySelector(":scope>.jm544-ih"), add = l.querySelector("#bm-add");
    if (ih) { add && s6.row.appendChild(add); ih.parentNode.removeChild(ih); }
    Array.prototype.slice.call(inv.children).forEach(function (c) { s6.body.appendChild(c); });
    inv.classList.add("jm546-hide");
    inv.parentNode.insertBefore(s6.el, inv);
    tg.classList.add("jm546-hide"); body.hidden = false; tg.setAttribute("aria-expanded", "true"); docSec.classList.add("jm546-docwrap");
    [secs[5], s6].forEach(function (s) { s && AC546.setOpen(s.el, true); });
    AC546.wire(l, { single: false, saveBtns: ["#bm-draft", "#bm-post"], errSel: ".fld.invalid,.is-err,.fld.is-dup,.invalid,.bm-err:not([hidden])" });
    head.classList.add("jm546-head2");
  } catch (e) { try { console.warn("LY546B", e); } catch (_e) {} }
}

/* V.551 \u00B7 ACCOUNTING \u2014 ADVANCE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2B\u0E25\u0E31\u0E01 (\u0E1F\u0E34\u0E25\u0E14\u0E4C\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A) = \u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A DOCUMENT \u2014 ADVANCE (SF551.adv \u0E15\u0E31\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19) \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D DOCUMENT \u0E40\u0E14\u0E34\u0E21 (\u0E1E\u0E31\u0E1A/\u0E02\u0E22\u0E32\u0E22\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21)
   \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21 / \u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 = INVOICE ADV (\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E14\u0E34\u0E21\u0E08\u0E32\u0E01\u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27) \u00B7 Date / \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 \u00B7 Credit Term \u00B7 Due Date (SF551.advMore \u0E15\u0E31\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19) \u0E41\u0E2A\u0E14\u0E07\u0E15\u0E25\u0E2D\u0E14
   \u0E0A\u0E48\u0E2D\u0E07 SERVICE \u0E17\u0E35\u0E48 DOCUMENT \u2014 ADVANCE \u0E44\u0E21\u0E48\u0E41\u0E2A\u0E14\u0E07 \u2192 \u0E0B\u0E48\u0E2D\u0E19\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E01\u0E31\u0E19 (UI \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 \u00B7 \u0E04\u0E48\u0E32\u0E40\u0E14\u0E34\u0E21\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E25\u0E1A \u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E2A\u0E48\u0E07\u0E16\u0E49\u0E32\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E41\u0E01\u0E49) */
function LY551A(l, w) {
  try {
    var md = l.closest(".modal"); if (!md || md.classList.contains("jm551a") || w !== "ADVANCE") return;
    var body = l.querySelector("#bm-doc-body"), docSec = l.querySelector(".jm-sec.jm-doc"), inv = l.querySelector(".jm-sec.jm-inv"), head = l.querySelector("[data-bmhead]");
    var au = body && body.querySelector(".jm-auto");
    if (!body || !docSec || !inv || !head || !au || !l.querySelector("#bmd-comp")) return;
    var A = SF551.adv(l, "bmd-", { au: au }); if (!A) return;
    md.classList.add("jm551a");
    body.classList.add("sf551", "jm542");
    /* V.553 : \u0E44\u0E21\u0E48\u0E21\u0E35\u0E41\u0E16\u0E1A DOCUMENT \u0E0B\u0E49\u0E33\u0E0B\u0E49\u0E2D\u0E19 \u2014 \u0E0B\u0E48\u0E2D\u0E19\u0E2B\u0E31\u0E27 Accordion \u0E0A\u0E31\u0E49\u0E19\u0E19\u0E2D\u0E01 \u00B7 \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2B\u0E25\u0E31\u0E01\u0E41\u0E2A\u0E14\u0E07\u0E15\u0E48\u0E2D\u0E08\u0E32\u0E01 JOB / \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E17\u0E31\u0E19\u0E17\u0E35 (\u0E0A\u0E48\u0E2D\u0E07 / id / \u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E14\u0E34\u0E21\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19 #bm-doc-body) */
    var tg = l.querySelector("#bm-doc-tg"); tg && tg.classList.add("sf553-hide"); docSec.classList.add("sf553-flat"); body.hidden = false; tg && tg.setAttribute("aria-expanded", "true");
    var rest = document.createElement("div"); rest.className = "sf551-rest jm542-hide";
    Array.prototype.slice.call(body.children).forEach(function (c) { rest.appendChild(c); });
    body.appendChild(A.mg); body.appendChild(rest);
    /* \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21 / \u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E19\u0E2D\u0E01\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D DOCUMENT (\u0E41\u0E2A\u0E14\u0E07\u0E15\u0E25\u0E2D\u0E14) \u00B7 \u0E2D\u0E48\u0E32\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27\u0E2B\u0E25\u0E31\u0E07 POST \u0E15\u0E32\u0E21\u0E40\u0E14\u0E34\u0E21 (sf551-ro) */
    var wrap = document.createElement("div"); wrap.className = "sf551 jm542 jm548a sf551-ro sf551-more"; wrap.appendChild(A.mo);
    docSec.parentNode.insertBefore(wrap, docSec.nextSibling);
    var cards = Array.prototype.slice.call(head.querySelectorAll(".jm544-card")), cInv = null, cDate = null;
    cards.forEach(function (c) { if (c.querySelector("#bm-invno")) cInv = c; else if (c.querySelector("#bm-invdate")) cDate = c; });
    var f = null;
    if (cInv) { f = document.createElement("div"); f.className = "fld jm546-invfld jm551-invfld"; f.innerHTML = "<label>INVOICE ADV</label>"; cInv.classList.add("jm546-invcard"); f.appendChild(cInv); }
    var row = SF551.advMore(l, "bmd-", A.mo, f);
    if (cDate && row) { var f2 = document.createElement("div"); f2.className = "fld jm546-pdate"; f2.innerHTML = "<label>\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE (\u0E41\u0E01\u0E49\u0E44\u0E02\u0E2B\u0E25\u0E31\u0E07 POST)</label>"; cDate.classList.add("jm546-datecard"); f2.appendChild(cDate); row.appendChild(f2); }
    var pv2 = l.querySelector("#bm-due-pv"); pv2 && A.mo.appendChild(pv2);
    head.classList.add("jm546-head2", "jm551-head");
  } catch (e) { try { console.warn("LY551A", e); } catch (_e) {} }
}

/* V.560 \u00B7 ACCOUNTING \u2014 SERVICE / ACCOUNTING \u2014 ADVANCE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E2A\u0E48\u0E27\u0E19\u0E2B\u0E31\u0E27\u0E19\u0E49\u0E33\u0E40\u0E07\u0E34\u0E19\u0E44\u0E25\u0E48\u0E40\u0E09\u0E14 (\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E14\u0E49\u0E32\u0E19\u0E1A\u0E19)
   TT560 : \u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07 = "ACCOUNTING \u2014 <SERVICE|ADVANCE> (\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25)" \u00B7 \u0E2A\u0E16\u0E32\u0E19\u0E30\u0E40\u0E14\u0E34\u0E21\u0E02\u0E2D\u0E07\u0E43\u0E1A (\u0E41\u0E01\u0E49\u0E44\u0E02\u0E43\u0E1A\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 (\u0E23\u0E48\u0E32\u0E07) / INVOICE \u2026 (POSTED)) \u0E15\u0E48\u0E2D\u0E17\u0E49\u0E32\u0E22\u0E2B\u0E25\u0E31\u0E07 " \u00B7 " \u0E44\u0E21\u0E48\u0E15\u0E31\u0E14\u0E17\u0E34\u0E49\u0E07 (\u0E15\u0E31\u0E27\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E21 St \u0E22\u0E31\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E15\u0E31\u0E27\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E2A\u0E16\u0E32\u0E19\u0E30)
   HB560 : \u0E22\u0E49\u0E32\u0E22\u0E41\u0E16\u0E1A JOB NJ / \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19 \u0E40\u0E14\u0E34\u0E21 ([data-bmhead] \u00B7 #bm-jobno \u00B7 #bm-jobdate \u00B7 id / \u0E04\u0E48\u0E32\u0E40\u0E14\u0E34\u0E21) \u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B\u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E19\u0E41\u0E16\u0E1A\u0E2B\u0E31\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E41\u0E25\u0E30\u0E1B\u0E38\u0E48\u0E21 \u2715 \u2014 \u0E44\u0E21\u0E48\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E0A\u0E48\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48 \u0E44\u0E21\u0E48\u0E41\u0E15\u0E30\u0E1F\u0E2D\u0E23\u0E4C\u0E21 / \u0E15\u0E32\u0E23\u0E32\u0E07 / Footer \u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07
   \u0E17\u0E33\u0E07\u0E32\u0E19\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E41\u0E16\u0E1A\u0E40\u0E14\u0E34\u0E21\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E01\u0E32\u0E23\u0E4C\u0E14 JOB NJ + \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19 (\u0E01\u0E32\u0E23\u0E4C\u0E14 INVOICE / \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 \u0E16\u0E39\u0E01 LY546B / LY551A \u0E22\u0E49\u0E32\u0E22\u0E25\u0E07\u0E02\u0E49\u0E2D 5 / \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21\u0E41\u0E25\u0E49\u0E27) \u00B7 \u0E04\u0E25\u0E32\u0E2A .jm560 \u0E21\u0E35\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E19\u0E35\u0E49 */
function TT560(St, w) {
  var base = "\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25", pre = "ACCOUNTING \u2014 " + (w === "ADVANCE" ? "ADVANCE" : "SERVICE") + " (" + base + ")";
  var fn = function (t) { var o = St(t); fn.last = o === base ? "" : o; ST560(fn.last); return pre; };
  fn.last = "";
  return fn;
}
/* \u0E2A\u0E16\u0E32\u0E19\u0E30\u0E40\u0E14\u0E34\u0E21\u0E02\u0E2D\u0E07\u0E43\u0E1A (\u0E08\u0E32\u0E01\u0E15\u0E31\u0E27\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E21) \u2192 \u0E1B\u0E49\u0E32\u0E22\u0E40\u0E25\u0E47\u0E01\u0E02\u0E49\u0E32\u0E07\u0E0A\u0E37\u0E48\u0E2D : \u0E23\u0E48\u0E32\u0E07 / POSTED \u00B7 \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E40\u0E15\u0E47\u0E21\u0E40\u0E14\u0E34\u0E21\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19 title (tooltip) */
function ST560(o) {
  var c = document.querySelector("#nj-modal .modal-h>.jm560-st"); if (!c) return;
  var posted = /POSTED/.test(o), draft = !posted && /\u0E23\u0E48\u0E32\u0E07/.test(o);
  c.textContent = posted ? "POSTED" : draft ? "\u0E23\u0E48\u0E32\u0E07" : o; c.title = o; c.hidden = !o;
  c.classList.toggle("is-posted", posted); c.classList.toggle("is-draft", draft);
}
function HB560(l, w, St) {
  try {
    var md = l.closest(".modal"), mh = md && md.querySelector(":scope>.modal-h"), h3 = mh && mh.querySelector(":scope>h3"), x = mh && mh.querySelector(":scope>[data-close]"), head = l.querySelector("[data-bmhead]");
    if (!md || !mh || !h3 || !x || !head || md.classList.contains("jm560")) return;
    var no = head.querySelector("#bm-jobno"), jd = head.querySelector("#bm-jobdate");
    if (!no || !jd || !head.children.length) return;
    var only = Array.prototype.every.call(head.children, function (c) { return c.classList.contains("jm544-card") && (c.contains(no) || c.contains(jd)); });
    if (!only) return;
    md.classList.add("jm560", w === "ADVANCE" ? "jm560-adv" : "jm560-svc");
    var ic = document.createElement("span"); ic.className = "jm560-hi"; ic.setAttribute("aria-hidden", "true");
    ic.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>';
    mh.insertBefore(ic, h3);
    var sc = document.createElement("span"); sc.className = "jm560-st"; sc.hidden = true; mh.insertBefore(sc, h3.nextSibling); ST560(St && St.last || "");
    head.classList.add("jm560-hx");
    mh.insertBefore(head, x);
  } catch (e) { try { console.warn("HB560", e); } catch (_e) {} }
}

/* V.565 \u00B7 ACCOUNTING \u2014 SERVICE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 : \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D 1\u20134 (Element \u0E40\u0E14\u0E34\u0E21\u0E08\u0E32\u0E01 LY546B / SF551.sections) \u0E23\u0E27\u0E21\u0E43\u0E15\u0E49\u0E41\u0E16\u0E1A "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19 (4 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D)" \u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E02\u0E22\u0E32\u0E22 / \u0E1E\u0E31\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14
   \u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07 = \u0E1E\u0E31\u0E1A (\u0E44\u0E21\u0E48\u0E08\u0E33\u0E2A\u0E16\u0E32\u0E19\u0E30) \u00B7 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D 1\u20134 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E38\u0E48\u0E21\u0E1E\u0E31\u0E1A\u2013\u0E02\u0E22\u0E32\u0E22\u0E41\u0E22\u0E01 (\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E02\u0E22\u0E32\u0E22 = \u0E41\u0E2A\u0E14\u0E07\u0E04\u0E23\u0E1A\u0E17\u0E31\u0E49\u0E07 4) \u00B7 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D 5 / 6 \u0E44\u0E21\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E01\u0E25\u0E38\u0E48\u0E21 \u2192 \u0E41\u0E2A\u0E14\u0E07\u0E15\u0E32\u0E21\u0E40\u0E14\u0E34\u0E21
   \u0E22\u0E49\u0E32\u0E22 Element \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 (id / \u0E04\u0E48\u0E32 / Event / Validation / Mapping \u0E40\u0E14\u0E34\u0E21) \u00B7 \u0E01\u0E14 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 / POST \u0E41\u0E25\u0E49\u0E27\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07\u0E1C\u0E34\u0E14\u0E43\u0E19\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D 1\u20134 \u2192 \u0E02\u0E22\u0E32\u0E22\u0E01\u0E25\u0E38\u0E48\u0E21\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E1C\u0E34\u0E14 (\u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A AC546 \u0E40\u0E14\u0E34\u0E21) \u00B7 ADVANCE \u0E44\u0E21\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E08\u0E38\u0E14\u0E19\u0E35\u0E49 */
function GR565(l, w) {
  try {
    var md = l.closest(".modal"); if (w !== "SERVICE" || !md || !md.classList.contains("jm546-acc") || md.classList.contains("jm565")) return;
    var secs = [1, 2, 3, 4].map(function (n) { return l.querySelector('.jm546-sec[data-sec="' + n + '"]'); });
    if (secs.some(function (x) { return !x; })) return;
    var par = secs[0].parentNode; if (secs.some(function (x) { return x.parentNode !== par; })) return;
    md.classList.add("jm565");
    var el = function (tag, cls, html) { var d = document.createElement(tag); d.className = cls; if (html != null) d.innerHTML = html; return d; };
    var grp = el("div", "jm565-grp"), bar = el("div", "jm565-bar"), body = el("div", "jm565-body");
    bar.appendChild(el("span", "jm565-ic", '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg>'));
    bar.appendChild(el("span", "jm565-tt", "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19 (4 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D)"));
    var tg = el("button", "jm565-tg"); tg.type = "button"; tg.setAttribute("aria-controls", "bm-grp565");
    body.id = "bm-grp565";
    bar.appendChild(tg); grp.appendChild(bar); grp.appendChild(body);
    par.insertBefore(grp, secs[0]);
    secs.forEach(function (x) { body.appendChild(x); var h = x.querySelector(":scope>.jm546-hrow>.jm546-h"); h && h.setAttribute("tabindex", "-1"); });
    var CAV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    var set = function (on) { body.hidden = !on; grp.classList.toggle("is-open", on); tg.setAttribute("aria-expanded", on ? "true" : "false"); tg.innerHTML = '<span class="jm565-cav">' + CAV + "</span><span>" + (on ? "\u0E1E\u0E31\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14" : "\u0E02\u0E22\u0E32\u0E22\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14") + "</span>"; };
    set(false);
    tg.addEventListener("click", function () { set(body.hidden); });
    var errSel = ".fld.invalid,.is-err,.fld.is-dup,.invalid,.bm-err:not([hidden])";
    var reveal = function () { if (body.hidden && body.querySelector(errSel)) set(true); };
    ["#bm-draft", "#bm-post"].forEach(function (sel) { var b = md.querySelector(sel); b && b.addEventListener("click", function () { [120, 600, 1500].forEach(function (t) { setTimeout(reveal, t); }); }); });
    try { new MutationObserver(function () { reveal(); }).observe(body, { attributes: true, attributeFilter: ["class"], subtree: true }); } catch (e) {}
  } catch (e) { try { console.warn("GR565", e); } catch (_e) {} }
}

/* V.567 \u00B7 ACCOUNTING \u2014 ADVANCE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 : \u0E01\u0E23\u0E2D\u0E1A\u0E2A\u0E35\u0E0A\u0E21\u0E1E\u0E39 "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2B\u0E25\u0E31\u0E01 (\u0E1F\u0E34\u0E25\u0E14\u0E4C\u0E1A\u0E31\u0E07\u0E04\u0E31\u0E1A)" (.jm542-main \u0E40\u0E14\u0E34\u0E21\u0E08\u0E32\u0E01 SF551.adv / LY551A) \u0E1E\u0E31\u0E1A\u2013\u0E02\u0E22\u0E32\u0E22\u0E14\u0E49\u0E27\u0E22\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E14\u0E35\u0E22\u0E27\u0E1A\u0E19\u0E41\u0E16\u0E1A\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D\u0E40\u0E14\u0E34\u0E21
   \u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E17\u0E38\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07 = \u0E1E\u0E31\u0E1A (\u0E44\u0E21\u0E48\u0E08\u0E33\u0E2A\u0E16\u0E32\u0E19\u0E30) \u00B7 \u0E1E\u0E31\u0E1A = \u0E0B\u0E48\u0E2D\u0E19\u0E41\u0E16\u0E27\u0E0A\u0E48\u0E2D\u0E07\u0E01\u0E23\u0E2D\u0E01\u0E14\u0E49\u0E27\u0E22 CSS (Element / \u0E04\u0E48\u0E32 / Validation / Mapping \u0E40\u0E14\u0E34\u0E21\u0E2D\u0E22\u0E39\u0E48\u0E04\u0E23\u0E1A)
   \u0E01\u0E14 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 / POST \u0E41\u0E25\u0E49\u0E27\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07\u0E1C\u0E34\u0E14\u0E43\u0E19\u0E01\u0E23\u0E2D\u0E1A\u0E19\u0E35\u0E49 \u2192 \u0E02\u0E22\u0E32\u0E22\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E47\u0E19\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E1C\u0E34\u0E14 \u00B7 SERVICE \u0E44\u0E21\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E08\u0E38\u0E14\u0E19\u0E35\u0E49 */
function MG567(l, w) {
  try {
    var md = l.closest(".modal"); if (w !== "ADVANCE" || !md || !md.classList.contains("jm551a") || md.classList.contains("jm567")) return;
    var mg = l.querySelector("#bm-doc-body .jm542-main"), t = mg && mg.querySelector(":scope>.jm542-t");
    if (!mg || !t) return;
    md.classList.add("jm567");
    var tg = document.createElement("button"); tg.type = "button"; tg.className = "jm567-tg";
    var gid = "bm-main567"; mg.id || (mg.id = gid); tg.setAttribute("aria-controls", mg.id);
    t.appendChild(tg);
    var CAV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    var set = function (on) { mg.classList.toggle("jm567-off", !on); tg.setAttribute("aria-expanded", on ? "true" : "false"); tg.innerHTML = '<span class="jm567-cav">' + CAV + "</span><span>" + (on ? "\u0E1E\u0E31\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25" : "\u0E02\u0E22\u0E32\u0E22\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25") + "</span>"; };
    set(false);
    tg.addEventListener("click", function () { set(mg.classList.contains("jm567-off")); });
    var errSel = ".fld.invalid,.is-err,.fld.is-dup,.invalid,.bm-err:not([hidden])";
    var reveal = function () { if (mg.classList.contains("jm567-off") && mg.querySelector(errSel)) set(true); };
    ["#bm-draft", "#bm-post"].forEach(function (sel) { var b = md.querySelector(sel); b && b.addEventListener("click", function () { [0, 120, 600, 1500].forEach(function (x) { setTimeout(reveal, x); }); }); });
    try { new MutationObserver(function () { reveal(); }).observe(mg, { attributes: true, attributeFilter: ["class"], subtree: true }); } catch (e) {}
  } catch (e) { try { console.warn("MG567", e); } catch (_e) {} }
}

export{De as openBillingModal,tt as renumber,pe as sortByLineNo,et as validateLineNos,UC713,R630,PV800,RW800};
/* ═══ V.800 · FINANCE → RECEIPT / ADVANCE : คลิกแถว = เปิด INVOICE / ใบแจ้งหนี้ ด้วย Preview เดิมของ ACCOUNTING — SERVICE / ADVANCE (อ่านอย่างเดียว)
   ใช้ชุดเดียวกับปุ่ม 🖨 Print ใน ACCOUNTING (ke) : njacc_invoice_draft_view (H) + njacc_job_detail_billing (Jt) + njacc_print_templates_for_print (Ut)
   → openInvoiceDoc(…{draft:false · fixedRows 15 · accFilename · whtPositive}) + แถบ Preview เดิม (TB588 : − / 100% / + / Fit · Print / Save PDF / ✕ ปิด · ESC)
   แบบฟอร์มพิมพ์ = หน้าต่าง "เลือกแบบฟอร์มพิมพ์" เดิม (PK570 · ค่าเริ่มต้นตาม AT652 : MAERSK / APL / Default) เหมือนกด Print ใน ACCOUNTING · ตรวจ Invoice ID ต้องตรงกับแถว + POSTED ไม่ตรง = "ไม่พบใบแจ้งหนี้" (ไม่แสดงใบอื่น)
   ไม่บันทึก / ไม่แก้ข้อมูล INVOICE · ไม่มี Template / PDF ใหม่ ═══ */
var PB800 = 0;
async function PV800({ jobId, invoiceId } = {}) {
  if (!jobId || !invoiceId) { p("ไม่พบใบแจ้งหนี้", "err"); return !1; }
  if (PB800) return !1; PB800 = 1; let bc = document.body.style.cursor; document.body.style.cursor = "progress";
  try {
    let [n, j, t] = await Promise.all([H(jobId), Jt(jobId).catch(() => null), Ut().catch(() => null)]);
    if (!n || String(n.id) !== String(invoiceId) || String(n.status || "").toUpperCase() !== "POSTED") { p("ไม่พบใบแจ้งหนี้", "err"); return !1; }
    let w = String(n.charge_type || (j && j.charge_type) || "").toUpperCase() === "ADVANCE" ? "ADVANCE" : "SERVICE", x = t && t.templates || [], nt = t && t.fields || [];
    /* หน้าต่าง "เลือกแบบฟอร์มพิมพ์" เดิม (PK570 + AT652) : ตัวเลือก = Default + แบบฟอร์มทั้งหมด (เหมือน #bm-print-tpl) · ลูกค้า = ลูกค้าของ INVOICE */
    let g = document.createElement("div");
    g.innerHTML = '<select id="bm-print-tpl"><option value="">Default</option>' + x.map(q => '<option value="' + h(q.id) + '">' + h(q.template_name) + "</option>").join("") + '</select><input id="bmd-cust" type="hidden">';
    let ci = g.querySelector("#bmd-cust"); ci.dataset.id = n.customer_id || ""; ci.value = n.customer_name || "";
    let D584 = await import("./invoice-doc-Z7R3FZTL.js"); await MQ886(n, jobId);   /* V.887 */
    let go = () => {   /* = ke เดิม : Se() → openInvoiceDoc · แถบ Preview เดิม (IV584 / TB588) */
      let v = g.querySelector("#bm-print-tpl").value, tp = v ? x.find(q => q.id === v) : null;
      D584.openInvoiceDoc(n, { draft: !1, kind: w, tpl: tp ? { ...tp, fields: nt } : null, job: j, hideDraft: !0, fixedRows: 15, accFilename: !0, whtPositive: !0 });
      let pv = document.getElementById("nj-modal");
      if (pv) { pv.classList.add("iv587", "pv800"); TB588(pv);
        let shut = () => { let c = pv.querySelector(".modal-f [data-close]") || pv.querySelector("[data-close]"); c ? c.click() : pv.remove(); },
          kd = e => { if (e.key === "Escape" && pv.isConnected) { e.preventDefault(); e.stopImmediatePropagation(); shut(); } };
        window.addEventListener("keydown", kd, !0);
        let hx = pv.querySelector(".modal-h .iv587-x"); hx && (hx.onclick = e => { e.preventDefault(); e.stopPropagation(); shut(); });
        let mo = new MutationObserver(() => { if (pv.isConnected) return; mo.disconnect(); window.removeEventListener("keydown", kd, !0); }); mo.observe(document.body, { childList: !0 }); }
    };
    PK570(g, null, go);
    return !0;
  } catch (e) {
    /MODULE_FORBIDDEN|NJACC_FORBIDDEN/.test(String(e && (e.message || e.code) || e)) ? p("ไม่มีสิทธิ์เปิดใบแจ้งหนี้ (ต้องมีสิทธิ์ ACCOUNTING)", "err") : S(e); return !1;
  } finally { PB800 = 0; document.body.style.cursor = bc; }
}
/* คลิกแถว (ทุกพื้นที่) ยกเว้น Checkbox / ปุ่ม / ลิงก์ / ช่องกรอก / เมนูจัดการ · ลากเลือกข้อความ = ไม่เปิด */
function RW800(ev, tr) {
  if (!tr || ev.defaultPrevented || ev.button > 0) return !1;
  if (ev.target.closest("button, a, input, select, textarea, label, [data-act], [data-rowmenu], .row-menu, .col-sel, .col-act")) return !1;
  try { let sl = window.getSelection && String(window.getSelection() || ""); if (sl.trim()) return !1; } catch (e) {}
  let inv = tr.dataset.inv || "", job = tr.dataset.job800 || tr.dataset.row || "";
  if (!inv) { p("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49", "err"); return !0; }
  PV800({ jobId: job, invoiceId: inv }); return !0;
}

/* V.570 \u00B7 ACCOUNTING \u2014 SERVICE / ADVANCE \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E2D\u0E2D\u0E01\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25 : \u0E01\u0E25\u0E38\u0E48\u0E21 "\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A / \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01"
   HD570 : \u0E0B\u0E48\u0E2D\u0E19\u0E1B\u0E38\u0E48\u0E21 EXCEL EXPORT (#bm-xls \u00B7 \u0E1B\u0E38\u0E48\u0E21/Handler \u0E40\u0E14\u0E34\u0E21\u0E22\u0E31\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E04\u0E23\u0E1A \u0E41\u0E04\u0E48\u0E44\u0E21\u0E48\u0E41\u0E2A\u0E14\u0E07) \u0E41\u0E25\u0E30 Dropdown \u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1B\u0E23\u0E34\u0E49\u0E19 (#bm-print-tpl \u00B7 \u0E43\u0E0A\u0E49\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E01\u0E32\u0E23\u0E1E\u0E34\u0E21\u0E1E\u0E4C) \u0E40\u0E09\u0E1E\u0E32\u0E30\u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E19\u0E35\u0E49
   PK570 : \u0E01\u0E14 \u{1F5A8} Print \u2192 \u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E32\u0E07\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21 (\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A Dropdown \u0E40\u0E14\u0E34\u0E21 = \u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E08\u0E23\u0E34\u0E07\u0E08\u0E32\u0E01 njacc_print_templates_for_print)
           \u2192 \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32 Dropdown \u0E40\u0E14\u0E34\u0E21 \u0E41\u0E25\u0E49\u0E27\u0E40\u0E23\u0E35\u0E22\u0E01\u0E1F\u0E31\u0E07\u0E01\u0E4C\u0E0A\u0E31\u0E19\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E14\u0E34\u0E21 ke() \u2192 Preview \u0E40\u0E14\u0E34\u0E21 (openInvoiceDoc) \u2192 \u0E1B\u0E38\u0E48\u0E21 Print \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32 Preview = \u0E1E\u0E34\u0E21\u0E1E\u0E4C / \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 PDF \u0E44\u0E14\u0E49
           \u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A PDF \u00B7 Mapping \u00B7 \u0E01\u0E32\u0E23\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E23\u0E48\u0E32\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E14\u0E34\u0E21 */
/* V.571 · จัดการเอกสาร (UNPOST / CANCEL / DELETE / ย้อนกลับ JOB) : สีพื้นทึบแบบเดียวกับปุ่ม 💾 บันทึก · Hover เข้มขึ้น · Disabled จางชัดเจน (สถานะ/ข้อความ/การทำงานเดิม) */function ST571(){try{if(document.getElementById("st571-css"))return;var st=document.createElement("style");st.id="st571-css";st.textContent=".jm544-f #bm-unpost.btn,.jm544-f #bm-void.btn,.jm544-f #bm-del.btn,.jm544-f #bm-back-doc.btn{border-width:1px!important;border-style:solid!important;box-shadow:0 1px 2px rgba(15,23,42,.12)!important;filter:none;opacity:1}.jm544-f #bm-unpost.btn{background:#2563EB!important;border-color:#2563EB!important;color:#fff!important}.jm544-f #bm-unpost.btn:hover:not(:disabled){background:#1D4ED8!important;border-color:#1D4ED8!important}.jm544-f #bm-void.btn{background:#64748B!important;border-color:#64748B!important;color:#fff!important}.jm544-f #bm-void.btn:hover:not(:disabled){background:#475569!important;border-color:#475569!important}.jm544-f #bm-del.btn{background:#DC2626!important;border-color:#DC2626!important;color:#fff!important}.jm544-f #bm-del.btn:hover:not(:disabled){background:#B91C1C!important;border-color:#B91C1C!important}.jm544-f #bm-back-doc.btn{background:#F59E0B!important;border-color:#F59E0B!important;color:#78350F!important}.jm544-f #bm-back-doc.btn:hover:not(:disabled){background:#D97706!important;border-color:#D97706!important}.jm544-f #bm-unpost.btn:disabled,.jm544-f #bm-void.btn:disabled,.jm544-f #bm-del.btn:disabled,.jm544-f #bm-back-doc.btn:disabled{opacity:.42!important;cursor:not-allowed!important;box-shadow:none!important}";document.head.appendChild(st)}catch(e){}}function HD570(g){ST571();try{var x=g.querySelector("#bm-xls");/* V.621 : ACCOUNTING \u2014 SERVICE \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E0B\u0E48\u0E2D\u0E19\u0E1B\u0E38\u0E48\u0E21 EXPORT EXCEL (\u0E1B\u0E38\u0E48\u0E21 #bm-xls + Handler \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E40\u0E14\u0E34\u0E21 exportSoa) \u00B7 \u0E27\u0E32\u0E07\u0E16\u0E31\u0E14\u0E08\u0E32\u0E01 Print \u00B7 \u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27 + \u0E44\u0E2D\u0E04\u0E2D\u0E19 Excel \u00B7 \u0E1B\u0E38\u0E48\u0E21\u0E2D\u0E37\u0E48\u0E19\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 */if(x){var pr=g.querySelector("#bm-print");pr&&pr.parentNode&&pr.insertAdjacentElement("afterend",x);x.classList.add("bm-xls621");x.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8.5 12.5l5 5M13.5 12.5l-5 5"/></svg><span>EXPORT EXCEL</span>';x.title="EXPORT EXCEL \u2014 \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E02\u0E2D\u0E07 JOB \u0E19\u0E35\u0E49 (\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E40\u0E14\u0E34\u0E21)"}var s=g.querySelector("#bm-print-tpl"),l=s&&s.closest(".bm-tpl");l&&l.style.setProperty("display","none","important")}catch(e){}}
/* V.652 : กด Print ทุกครั้ง = เลือกแบบฟอร์มอัตโนมัติจากลูกค้าปัจจุบันของงาน (Maersk Logistics & Services (Thailand) → MAERSK · APL LOGISTICS SVCS (THAILAND) → APL · อื่น ๆ → Default)
   ผู้ใช้ยังเลือกแบบฟอร์มอื่นในหน้าต่างเลือกแบบฟอร์มได้เหมือนเดิม · ไม่มีแบบฟอร์มชื่อนั้น = Default */
function AT652(g,s){try{let rt=g&&g.closest&&g.closest("#nj-modal")||document,ci=g.querySelector("#bmd-cust")||rt.querySelector("#bmd-cust"),id=ci&&ci.dataset&&ci.dataset.id||"",ms=ft&&ft.masters&&Array.isArray(ft.masters.customers)?ft.masters.customers:[],cu=id?ms.find(c=>c&&c.id===id):null,
    nm=String(cu&&(cu.name||cu.customer_name)||ci&&ci.value||"").toUpperCase().replace(/[^A-Z0-9]/g,""),want=/^MAERSKLOGISTICSSERVICES/.test(nm)?"MAERSK":/^APLLOGISTICSSVCS/.test(nm)?"APL":"";
  if(!want)return"";let o=Array.prototype.find.call(s.options,x=>String(x.textContent||"").trim().toUpperCase()===want);return o?o.value:""}catch(e){return null}}
function PK570(g,btn,go){try{
  var s=g.querySelector("#bm-print-tpl");if(!s){go();return}
  var at652=AT652(g,s);at652!==null&&(s.value=at652);
  if(!document.getElementById("pk570-css")){var st=document.createElement("style");st.id="pk570-css";st.textContent=".pk570-bk{position:fixed;inset:0;z-index:1300;background:rgba(13,31,60,.35);display:grid;place-items:center;padding:16px}.pk570{width:min(440px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,.28);overflow:hidden}.pk570-h{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(90deg,#3279D8,#19458C);color:#fff;font-weight:700;font-size:15px}.pk570-h span{flex:1}.pk570-x{width:30px;height:30px;border-radius:8px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.12);color:#fff;cursor:pointer;font-size:14px;line-height:1}.pk570-l{padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}.pk570-o{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #E2E8F0;border-radius:10px;cursor:pointer;font-size:14px;color:#1E293B}.pk570-o:hover{border-color:#93C5FD;background:#F8FBFF}.pk570-o.on{border-color:#3279D8;background:#EFF6FF;box-shadow:0 0 0 2px rgba(50,121,216,.15)}.pk570-o input{margin:0;accent-color:#3279D8;width:16px;height:16px}.pk570-n{padding:0 16px 4px;font-size:12px;color:#64748B}.pk570-f{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid #EEF2F7;background:#FAFBFD}";document.head.appendChild(st)}
  var bk=document.createElement("div");bk.className="pk570-bk";
  var opts=Array.prototype.slice.call(s.options),cur=s.value,h=function(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  bk.innerHTML='<div class="pk570" role="dialog" aria-modal="true" aria-label="\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1E\u0E34\u0E21\u0E1E\u0E4C"><div class="pk570-h">\u{1F5A8}\uFE0F <span>\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1E\u0E34\u0E21\u0E1E\u0E4C</span><button type="button" class="pk570-x" data-x aria-label="\u0E1B\u0E34\u0E14">\u2715</button></div><div class="pk570-l">'+opts.map(function(o,i){return'<label class="pk570-o'+(o.value===cur?" on":"")+'"><input type="radio" name="pk570" value="'+h(o.value)+'"'+(o.value===cur?" checked":"")+'><span>'+h(o.textContent)+'</span></label>'}).join("")+'</div><div class="pk570-n">\u0E01\u0E14 Preview \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E48\u0E2D\u0E19\u0E1E\u0E34\u0E21\u0E1E\u0E4C \u00B7 \u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E14 Print \u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1E\u0E34\u0E21\u0E1E\u0E4C \u0E2B\u0E23\u0E37\u0E2D \u201C\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19 PDF\u201D</div><div class="pk570-f"><button type="button" class="btn btn-o" data-x>\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button type="button" class="btn btn-p" data-go>\u{1F441} Preview</button></div></div>';
  var done=function(){window.removeEventListener("keydown",kd,!0);bk.remove();try{btn&&btn.focus()}catch(e){}},
      kd=function(e){if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),done()}else if(e.key==="Enter"&&!e.target.closest("[data-x]")){e.preventDefault(),e.stopImmediatePropagation(),ok()}},
      ok=function(){var r=bk.querySelector('input[name="pk570"]:checked');s.value=r?r.value:"";done();go()};
  bk.addEventListener("change",function(e){bk.querySelectorAll(".pk570-o").forEach(function(o){o.classList.toggle("on",!!o.querySelector("input:checked"))})});
  bk.addEventListener("click",function(e){if(e.target===bk||e.target.closest("[data-x]"))done();else if(e.target.closest("[data-go]"))ok()});
  window.addEventListener("keydown",kd,!0);document.body.appendChild(bk);
  var f=bk.querySelector("input:checked")||bk.querySelector("input");f&&f.focus();
}catch(e){try{console.warn("PK570",e)}catch(_e){}go()}}
/* V.574 · MASTER DATA / ROLE (ACCOUNTING — SERVICE / ADVANCE หน้าต่างออกวางบิล)
   ข้อมูลตั้งต้น (SERVICE หัวข้อ 1–4 · ADVANCE ข้อมูลหลัก) เป็นของ DOCUMENT → ผู้ใช้ที่ไม่ใช่ SUPER_ADMIN ดูอย่างเดียว (ช่องเดิม/ค่าเดิม แค่ล็อก แบบเดียวกับล็อกหลัง POST)
   AC574 : ค่าที่ส่งไปบันทึกพร้อมใบวางบิล (doc) สำหรับผู้ใช้ที่ไม่ใช่ SUPER_ADMIN เหลือเฉพาะข้อมูลบัญชี (credit_term_days · due_date · invoice_date) → ไม่มีการเขียนข้อมูล DOCUMENT ซ้ำ/ทับ
   SUPER_ADMIN : แก้ไขได้ตามเดิม (Backend ตรวจข้อมูลชน expected_updated_at + Audit EDIT_JOB_DOC_FIELDS) · Backend บังคับกฎเดียวกันใน RUN-574 */
/* V.617 : ROLE ACCOUNT \u0E41\u0E01\u0E49\u0E44\u0E02\u0E02\u0E49\u0E2D 1\u20134 \u0E44\u0E14\u0E49\u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19 SUPER_ADMIN (\u0E44\u0E21\u0E48\u0E25\u0E47\u0E2D\u0E01\u0E0A\u0E48\u0E2D\u0E07 \u00B7 \u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E04\u0E23\u0E1A) \u00B7 ROLE \u0E2D\u0E37\u0E48\u0E19\u0E04\u0E07\u0E40\u0E14\u0E34\u0E21 \u00B7 \u0E25\u0E47\u0E2D\u0E01\u0E2B\u0E25\u0E31\u0E07 POST \u0E04\u0E07\u0E40\u0E14\u0E34\u0E21 \u00B7 Backend RUN-617 */
/* V.620 : NJACC_DUPLICATE (\u0E15\u0E23\u0E27\u0E08\u0E17\u0E35\u0E48 Backend RUN-620) \u2192 \u0E41\u0E08\u0E49\u0E07\u0E0A\u0E48\u0E2D\u0E07 / \u0E04\u0E48\u0E32 / JOB \u0E17\u0E35\u0E48\u0E0B\u0E49\u0E33\u0E0A\u0E31\u0E14\u0E40\u0E08\u0E19 + \u0E17\u0E33\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E2B\u0E21\u0E32\u0E22\u0E0A\u0E48\u0E2D\u0E07 \u00B7 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E14\u0E16\u0E39\u0E01\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 */function DP620(l,o){try{var t=String(o&&o.message||"");if(t.indexOf("NJACC_DUPLICATE")<0)return!1;var a=t.indexOf("["),b=t.lastIndexOf("]"),L=JSON.parse(t.slice(a,b+1));if(!Array.isArray(L)||!L.length)return!1;var M={customs_declaration_no:"decl",source_invoice_no:"srcinv",house_bl_no:"hbl",customer_job_no:"cjob"};L.forEach(function(x){var e=l.querySelector("#bmd-"+M[x.field]),f=e&&e.closest(".fld");f&&f.classList.add("invalid")});return"\u26A0 \u0E40\u0E25\u0E02\u0E0B\u0E49\u0E33 \u2014 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 : "+L.map(function(x){return(x.label||x.field)+' "'+x.value+'" \u0E0B\u0E49\u0E33\u0E01\u0E31\u0E1A '+(x.jobs||[]).join(", ")}).join(" · ")}catch(e){return!1}}
/* ═══ V.941 (RUN-940) · ACCOUNTING — SERVICE / ADVANCE หน้าต่างแก้ไข : ตรวจข้อมูลซ้ำกับ JOB อื่น (ประเภทเดียวกัน)
   Invoice No. · เลขใบขนสินค้า · House B/L No. · Customer Job No. — ตรวจเมื่อเปิด / กรอกหรือแก้ไข 4 หัวข้อ / กด SAVE / กด POST (ค่าในช่องขณะนั้น)
   ซ้ำ = ตารางแจ้งเตือน + POST ถูกล็อก (SAVE ได้ตามเดิม) · ตรวจไม่สำเร็จ = แจ้ง ERROR + ห้าม POST · Backend ตรวจซ้ำอีกครั้งก่อนออกเลข (njacc_dup940_guard) ═══ */
var FK940 = [["srcinv", "source_invoice_no"], ["decl", "customs_declaration_no"], ["hbl", "house_bl_no"]];   /* V.1033 (RUN-1033) : \u0e44\u0e21\u0e48\u0e15\u0e23\u0e27\u0e08\u0e0b\u0e49\u0e33 Customer Job No. (\u0e0b\u0e49\u0e33\u0e44\u0e14\u0e49\u0e44\u0e21\u0e48\u0e08\u0e33\u0e01\u0e31\u0e14 \u00b7 \u0e44\u0e21\u0e48\u0e41\u0e08\u0e49\u0e07\u0e40\u0e15\u0e37\u0e2d\u0e19 \u00b7 \u0e44\u0e21\u0e48\u0e15\u0e49\u0e2d\u0e07\u0e23\u0e30\u0e1a\u0e38\u0e40\u0e2b\u0e15\u0e38\u0e1c\u0e25) */
var ND1033 = function (r) { try { if (r && Array.isArray(r.dups)) r.dups = r.dups.filter(function (d) { return d && d.field !== "customer_job_no"; }); } catch (e) {} return r; };
var CJ945 = "customer_job_no";   /* V.945 (RUN-944) : Customer Job No. ซ้ำ = แจ้งเตือนเท่านั้น ไม่ล็อก POST */
/* ═══ V.947 (RUN-946) : ข้อมูลซ้ำทั้ง 4 หัวข้อ (ประเภทเดียวกัน / ข้าม SERVICE–ADVANCE / ข้ามโหมด) = แจ้งเตือนสีเหลือง + บังคับระบุเหตุผลก่อน POST
   ไม่มีเหตุผล = ล็อก POST · มีเหตุผล = POST ได้ทันที (njacc_dup946_post — Backend ตรวจซ้ำ + บันทึกประวัติ) · SAVE ได้ตามเดิม · TIMELINE ประวัติ POST ข้อมูลซ้ำ ═══ */
var MS947 = "ตรวจพบข้อมูลซ้ำกับ JOB อื่น กรุณาระบุเหตุผลเพื่อยืนยันการ POST", RS946 = { r: "" };
function ST947() { try { if (document.getElementById("st947")) return; var s = document.createElement("style"); s.id = "st947";
  s.textContent = "#dup940.w947{border-color:#FCD34D;background:#FFFBEB;max-height:420px}#dup940.w947 .dup940-h{color:#D97706}#dup940.w947 .dup940-m{color:#92400E}"
    + "#dup940.w947 .dup940-t th{background:#FEF3C7;color:#78350F}#dup940.w947 .dup940-t td{border-bottom-color:#FDE68A}#dup940.w947 .dup940-v{color:#B45309;font-weight:700}"
    + "#dup940.w947 .dup940-s{background:#FEF3C7;color:#D97706;border:1px solid #FCD34D}"
    + ".dup947-rs{margin-top:10px;border-top:1px solid #FDE68A;padding-top:10px}.dup947-l{display:block;font-weight:700;color:#334155;font-size:14px;margin-bottom:4px}.dup947-l b{color:#DC2626}"
    + ".dup947-ta{width:100%;min-height:64px;resize:vertical;font:inherit;font-size:14px;padding:8px 10px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;box-sizing:border-box}"
    + ".dup947-ta:focus{outline:none;border-color:#F59E0B;box-shadow:0 0 0 3px rgba(245,158,11,.18)}.dup947-n{color:#B45309;font-size:13px;margin-top:4px}.dup947-n[hidden]{display:none}"
    + ".fld.dup947-w input{border-color:#F59E0B!important;background:#FFFBEB}"
    + "#tl947{margin:0 18px 10px;border:1px solid #BFDBFE;border-radius:10px;background:#F8FAFC;padding:10px 14px;max-height:200px;overflow:auto;flex:none;font-size:13.5px}#tl947[hidden]{display:none!important}"
    + ".tl947-h{font-weight:800;color:#1E3A8A;margin-bottom:6px}.tl947-r{border-left:3px solid #F59E0B;padding:4px 0 4px 10px;margin:6px 0}.tl947-t{font-weight:700;color:#334155}.tl947-t span{font-weight:400;color:#64748B}"
    + ".tl947-s{color:#92400E}.tl947-d{color:#475569;word-break:break-word}"
      /* ═══ V.985 (local985) : กล่อง "ตรวจพบข้อมูลซ้ำ" — เล็กลง กระชับ ไม่บดบังหน้าต่างออกวางบิลและปุ่มด้านล่าง
         สูงสุด 320px · เลื่อนเฉพาะรายการข้อมูลซ้ำ · ช่องเหตุผลอยู่กับที่และขยายเองได้
         ไม่แตะ Logic การตรวจซ้ำทั้ง 4 หัวข้อ · ไม่แตะเงื่อนไขบังคับกรอกเหตุผลก่อน POST ═══ */
      + "#dup940.w947{max-height:320px;padding:10px 12px;overflow:hidden;display:flex;flex-direction:column}"
      + "#dup940.w947 .dup947-top{flex:1 1 auto;min-height:0;overflow:auto}"
      + "#dup940.w947 .dup947-rs{flex:0 0 auto;margin-top:8px;padding-top:8px}"
      + "#dup940.w947 .dup940-h{font-size:14.5px;gap:6px}"
      + "#dup940.w947 .dup940-m{font-size:12.5px;margin:2px 0 6px;line-height:1.35}"
      + "#dup940.w947 .dup940-t{font-size:13px}"
      + "#dup940.w947 .dup940-t th{padding:5px 8px;top:0}"
      + "#dup940.w947 .dup940-t td{padding:4px 8px}"
      + "#dup940.w947 .dup940-s{padding:0 8px;font-size:12px}"
      + "#dup940.w947 .dup940-j span{margin:0 8px 1px 0}"
      + "#dup940.w947 .dup947-l{font-size:13px;margin-bottom:3px}"
      + "#dup940.w947 .dup947-ta{height:46px;min-height:46px;max-height:120px;font-size:13px;padding:6px 8px;resize:vertical}"
      + "#dup940.w947 .dup947-n{font-size:12px;margin-top:3px}"
      + "@media (max-height:760px){#dup940.w947{max-height:280px}#dup940.w947 .dup947-ta{height:40px;min-height:40px}}";
  document.head.appendChild(s); } catch (e) {} }
var MS940 = "ตรวจพบข้อมูลซ้ำกับ JOB อื่น สามารถบันทึกข้อมูลได้ แต่ไม่สามารถ POST ได้ กรุณาตรวจสอบและแก้ไขข้อมูลก่อน POST";
function ST940b() { try { if (document.getElementById("st940b")) return; var s = document.createElement("style"); s.id = "st940b";
  s.textContent = ".dup940{margin:0 18px 10px;border:1px solid #FECACA;border-radius:10px;background:#fff;padding:12px 14px;max-height:280px;overflow:auto;flex:none}.dup940[hidden]{display:none!important}"
    + ".dup940-h{display:flex;align-items:center;gap:8px;color:#DC2626;font-weight:800;font-size:16px}.dup940-m{color:#475569;font-size:13.5px;margin:4px 0 8px}"
    + ".dup940-t{width:100%;border-collapse:collapse;font-size:14px}.dup940-t th{background:#F1F5F9;color:#334155;text-align:left;font-weight:700;padding:7px 10px;border-bottom:1px solid #E2E8F0;position:sticky;top:-12px}"
    + ".dup940-t td{padding:7px 10px;border-bottom:1px solid #EEF2F7;vertical-align:top}.dup940-v{color:#DC2626;font-weight:600;word-break:break-all}.dup940-j{color:#1D4ED8;font-weight:800}.dup940-j span{display:inline-block;margin:0 10px 2px 0}"
    + ".dup940-s{display:inline-block;background:#FEE2E2;color:#DC2626;font-weight:700;border-radius:999px;padding:1px 10px;white-space:nowrap}"
    + ".dup940.err{border-color:#FCA5A5;background:#FEF2F2}.dup940.err .dup940-m{color:#991B1B}"
    + ".dup940.w945{border-color:#FCD34D;background:#FFFBEB}.dup945{color:#92400E;background:#FFFBEB;border:1px solid #FCD34D;border-radius:8px;padding:7px 12px;font-weight:700;font-size:14px;margin-top:8px;word-break:break-all}.dup940.w945 .dup945:first-child{margin-top:0}.fld.dup945-w input{border-color:#F59E0B!important}"   /* V.945 */
    + "#nj-modal .modal-f .btn.dup940-lock,#nj-modal .modal-f .btn.btn-post.dup940-lock,.btn.dup940-lock{background:#E5E7EB!important;background-image:none!important;border-color:#E5E7EB!important;color:#94A3B8!important;box-shadow:none!important;cursor:not-allowed!important}.btn.dup940-lock::before{content:'\\1F512  '}"
    + "@media (max-width:640px){.dup940{margin:0 10px 8px}.dup940-t th:nth-child(4),.dup940-t td:nth-child(4){display:none}}";
  document.head.appendChild(s); } catch (e) {} }
function DW940(g, jobId, ch) {
  try {
    if (!g || !jobId || g.__dw940) return; g.__dw940 = 1;
    if (DW1038(g.closest && g.closest(".modal") || g.querySelector(".modal") || g, { sel: {customer_job_no: "#bmd-cjob", customs_declaration_no: "#bmd-decl", source_invoice_no: "#bmd-srcinv", house_bl_no: "#bmd-hbl"}, jobId: function () { return jobId; }, hist: !0 })) return;   /* V.1038 (RUN-1038) : ข้อมูลซ้ำ 4 หัวข้อ = แจ้งเตือนอย่างเดียว — ไม่ล็อก POST · ไม่บังคับเหตุผล (โค้ด V.941–V.1032 ด้านล่างคงไว้ ไม่ถูกเรียก) */
    ST940b(); ST947();
    var md = g.closest && g.closest(".modal") || g.querySelector(".modal") || g, mf = md.querySelector(".modal-f");
    var pn = document.createElement("div"); pn.className = "dup940"; pn.id = "dup940"; pn.hidden = !0; pn.setAttribute("role", "alert");
    mf && mf.parentNode ? mf.parentNode.insertBefore(pn, mf) : g.appendChild(pn);
    var tl = document.createElement("div"); tl.id = "tl947"; tl.hidden = !0;   /* V.947 : TIMELINE POST ข้อมูลซ้ำ */
    mf && mf.parentNode ? mf.parentNode.insertBefore(tl, mf) : g.appendChild(tl);
    var dp1032 = ch === "SERVICE" ? DP1032(md, pn, tl) : null;   /* V.1032 : ACCOUNTING \u2014 SERVICE = \u0e01\u0e23\u0e2d\u0e1a\u0e40\u0e25\u0e47\u0e01\u0e21\u0e38\u0e21\u0e02\u0e27\u0e32\u0e1a\u0e19 (UI) */
    var st = { state: "idle", seq: 0, pass: !1, tm: 0, r: "" };
    var pb = function () { return md.querySelector("#bm-post") || g.querySelector("#bm-post"); };
    var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    var vals = function () { var o = {}, k = 0; FK940.forEach(function (f) { var e = md.querySelector("#bmd-" + f[0]); e && (o[f[1]] = String(e.value || ""), k++); }); return k ? o : null; };
    var live = function () { var b = pb(); return !!(b && !b.hidden && b.offsetParent !== null && getComputedStyle(b).display !== "none"); };
    var need = function () { return st.state === "dup" && !st.r.trim(); };
    var lock = function (on, why) { var b = pb(); if (!b) return; b.classList.toggle("dup940-lock", !!on); on ? (b.setAttribute("aria-disabled", "true"), b.dataset.t940 = why || "") : (b.removeAttribute("aria-disabled"), delete b.dataset.t940);
      try { on ? (b.__t940 == null && (b.__t940 = b.title || ""), b.title = why || MS947) : (b.__t940 != null && (b.title = b.__t940, b.__t940 = null)); } catch (e) {} };
    var relock = function () { lock(st.state === "err" || need(), st.state === "err" ? "ตรวจสอบข้อมูลซ้ำไม่สำเร็จ — ห้าม POST" : "กรุณาระบุเหตุผลก่อน POST"); var h = pn.querySelector(".dup947-n"); h && (h.hidden = !!st.r.trim()); };
    var p2 = function (n) { return String(n).padStart(2, "0"); };
    var dtm = function (x) { var d = new Date(x); return isNaN(d) ? "-" : p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes()); };
    var hist = async function () {
      try { var r = await RPC886("njacc_dup946_hist", { p: { job_id: jobId } }); if (!Array.isArray(r) || !r.length || !md.isConnected) { tl.hidden = !0; return; }
        tl.innerHTML = '<div class="tl947-h">TIMELINE — POST ข้อมูลซ้ำ</div>' + r.map(function (x) {
          return '<div class="tl947-r"><div class="tl947-t">POST ข้อมูลซ้ำ <span>' + esc(dtm(x.at)) + " · " + esc(x.by || "-") + (x.invoice_no ? " · INVOICE " + esc(x.invoice_no) : "") + '</span></div>'
            + '<div class="tl947-s">เหตุผล: ' + esc(x.reason || "-") + '</div>'
            + '<div class="tl947-d">' + (x.dups || []).map(function (d) { return esc(d.label || d.field) + " " + esc(d.value) + " → JOB " + (d.jobs || []).map(esc).join(", "); }).join(" · ") + '</div></div>'; }).join("");
        tl.hidden = !1; } catch (e) { tl.hidden = !0; } };
    var draw = function (r, err) {
      if (err) { pn.className = "dup940 err"; pn.innerHTML = '<div class="dup940-h">⚠️ ตรวจสอบข้อมูลซ้ำไม่สำเร็จ</div><div class="dup940-m">' + esc(err) + ' — ห้าม POST จนกว่าจะตรวจสอบสำเร็จ (กด POST อีกครั้งเพื่อตรวจใหม่)</div>'; pn.hidden = !live(); return; }
      var A = r && Array.isArray(r.dups) ? r.dups : [];
      if (!A.length) { pn.hidden = !0; pn.innerHTML = ""; return; }
      var top = dp1032 ? dp1032.top(A, esc) : '<div class="dup940-h">⚠️ ตรวจพบข้อมูลซ้ำ</div><div class="dup940-m">' + MS947 + '</div>'
        + '<table class="dup940-t"><thead><tr><th>หัวข้อ</th><th>ข้อมูลที่ซ้ำ</th><th>ซ้ำกับ JOB NJ</th><th>สถานะ</th></tr></thead><tbody>'
        + A.map(function (d) { return '<tr data-f940="' + esc(d.field) + '"><td>' + esc(d.label || d.field) + '</td><td class="dup940-v">' + esc(d.value) + '</td><td class="dup940-j">' + (d.jobs || []).map(function (j) { return "<span>" + esc(j) + "</span>"; }).join("") + '</td><td><span class="dup940-s">ซ้ำ</span></td></tr>'; }).join("")
        + "</tbody></table>";
      var tp = pn.querySelector(".dup947-top");
      if (tp && pn.querySelector("#dup947-r")) tp.innerHTML = top;
      else {
        pn.innerHTML = '<div class="dup947-top">' + top + '</div><div class="dup947-rs"><label class="dup947-l" for="dup947-r">เหตุผลที่อนุญาตให้ POST <b>*</b></label>'
          + '<textarea id="dup947-r" class="dup947-ta" maxlength="500" rows="3" placeholder="ระบุเหตุผล เช่น เป็นงานเดียวกัน แต่แยกค่าบริการ SERVICE และ ADVANCE"></textarea>'
          + '<div class="dup947-n">กรุณาระบุเหตุผลก่อน POST</div></div>';
        pn.querySelector("#dup947-r").value = st.r;
      }
      pn.className = "dup940 w947"; pn.hidden = !live();
    };
    var run = async function (useVals) {
      var my = ++st.seq; st.state = "checking";
      try {
        var p = { job_id: jobId }, v = useVals ? vals() : null; v && (p.values = v);
        var r = ND1033(await RPC886("njacc_dup940_check", { p: p }));
        if (my !== st.seq) return st.state;
        var all = r && Array.isArray(r.dups) ? r.dups : [];
        st.state = all.length ? "dup" : "ok"; draw(r); relock();
        FK940.forEach(function (f) { var e = md.querySelector("#bmd-" + f[0]), x = e && e.closest(".fld"), hit = all.some(function (d) { return d.field === f[1]; });
          x && (x.classList.remove("dup940-f", "dup945-w"), x.classList.toggle("dup947-w", !!hit)); e && e.removeAttribute("aria-invalid"); });
        return st.state;
      } catch (e) {
        if (my !== st.seq) return st.state;
        var m = String(e && (e.message || e.code) || e || ""), t = /njacc_dup940_check|PGRST202|schema cache/i.test(m) ? "ระบบยังไม่พร้อม (ต้องรัน RUN-940)" : m;
        st.state = "err"; draw(null, t); relock(); return "err";
      }
    };
    pn.addEventListener("input", function (e) { if (e.target && e.target.id === "dup947-r") { st.r = String(e.target.value || ""); relock(); } });
    md.addEventListener("input", function (e) { var id = e.target && e.target.id || ""; if (!/^bmd-(srcinv|decl|hbl)$/.test(id)) return; clearTimeout(st.tm); st.tm = setTimeout(function () { run(!0); }, 450); }, !0);
    md.addEventListener("change", function (e) { var id = e.target && e.target.id || ""; if (!/^bmd-(srcinv|decl|hbl)$/.test(id)) return; clearTimeout(st.tm); run(!0); }, !0);
    md.addEventListener("click", function (e) {
      var sv = e.target && e.target.closest && e.target.closest("#bm-draft");
      if (sv) { setTimeout(function () { run(!0); }, 60); return; }   /* SAVE ทำงานตามเดิม (บันทึกได้แม้ข้อมูลซ้ำ / ยังไม่ระบุเหตุผล) แล้วตรวจซ้ำ */
      var b = e.target && e.target.closest && e.target.closest("#bm-post"); if (!b || b.disabled) return;
      if (st.pass) { st.pass = !1; setTimeout(function () { run(!0); hist(); }, 2500); return; }   /* ผ่านการตรวจแล้ว → ขั้นตอน POST เดิม */
      e.preventDefault(); e.stopImmediatePropagation();
      run(!0).then(function (s) {
        if (s === "ok") { RS946.r = ""; st.pass = !0; b.click(); return; }
        if (s === "dup" && st.r.trim()) { RS946.r = st.r.trim(); st.pass = !0; b.click(); return; }   /* มีเหตุผล = POST ได้ทันที */
        try { pn.hidden = !1; dp1032 && dp1032.open(); pn.scrollIntoView({ block: "nearest" }); var ta = pn.querySelector("#dup947-r"); ta && ta.focus(); } catch (e2) {}
        T940(s === "err" ? "ตรวจสอบข้อมูลซ้ำไม่สำเร็จ — ห้าม POST" : "กรุณาระบุเหตุผลก่อน POST");
      });
    }, !0);
    setTimeout(function () { run(!1); hist(); }, 50);
    var b0 = pb(), mo = b0 && new MutationObserver(function () { if (!md.isConnected) { mo.disconnect(); return; } if (st.state === "idle" || st.state === "checking") return;
      var want = st.state === "err" || need(); b0.classList.contains("dup940-lock") !== want && relock(); pn.hidden = !((st.state === "dup" || st.state === "err") && live()); });
    mo && mo.observe(b0, { attributes: !0, attributeFilter: ["hidden", "style", "class", "disabled"] });
  } catch (e) { try { console.warn("DW940", e); } catch (_e) {} }
}

function T940(m) { try { p(m, "err"); } catch (e) {} }
function SA574(){try{var r617=String(ft.profile&&ft.profile.role||"");return r617==="SUPER_ADMIN"||r617==="ACCOUNT"}catch(e){return!1}}
function AC574(t){if(!t||SA574())return t;var o={id:t.id};["credit_term_days","due_date","invoice_date"].forEach(function(k){k in t&&(o[k]=t[k])});return o}
function RO574(l){try{if(!l||SA574())return;l.querySelectorAll(".jm546-sec.jm546-c1,.jm546-sec.jm546-c2,.jm546-sec.jm546-c3,.jm546-sec.jm546-c4,.jm542-main").forEach(function(sc){sc.classList.add("jm-doc-ro","ro574");sc.querySelectorAll("input,textarea,select").forEach(function(x){x.type==="checkbox"?x.dataset.ro="1":x.tagName==="SELECT"?x.disabled=!0:x.readOnly=!0;x.setAttribute("aria-readonly","true")})})}catch(e){try{console.warn("RO574",e)}catch(_e){}}}

/* V.584 · ACCOUNTING — SERVICE / ADVANCE · Print → INVOICE Preview : แสดงกระดาษ INVOICE โดยตรงบน Overlay ดำโปร่งใส (CSS .iv584 · @media screen เท่านั้น — PDF/พิมพ์จริงไม่เปลี่ยน)
   · หน้าต่างวางบิลเดิมไม่ถูกทำลาย (เปลี่ยน id ชั่วคราว → คืนเมื่อปิด Preview · ข้อมูลไม่หาย) · ESC / คลิกพื้นที่มืดนอกกระดาษ = ปิด (ผ่านปุ่มปิดเดิมที่ซ่อนไว้ → cleanup เดิมทำงาน)
   · Template / Mapping / ขนาด A4 / ระบบปรับขนาดอัตโนมัติ / ปุ่ม Print Invoice เดิมทั้งหมด */
function IV584(open){var bg=document.getElementById("nj-modal");if(!bg||!bg.querySelector("#bm-print")){open();return}
  var href=location.href;bg.id="nj-modal-iv584";
  var back=function(){if(bg.id==="nj-modal-iv584")bg.id="nj-modal"};
  try{open()}catch(e){back();throw e}
  var pv=document.getElementById("nj-modal");if(!pv||pv===bg){back();return}
  pv.classList.add("iv587");TB588(pv);
  var shut=function(){var c=pv.querySelector(".modal-f [data-close]")||pv.querySelector("[data-close]");c?c.click():pv.remove()};
  var kd=function(e){if(e.key==="Escape"&&pv.isConnected){e.preventDefault();e.stopImmediatePropagation();shut()}};
  window.addEventListener("keydown",kd,!0);
  var hx=pv.querySelector(".modal-h .iv587-x");hx&&(hx.onclick=function(e){e.preventDefault();e.stopPropagation();shut()});
  var mo=new MutationObserver(function(){if(pv.isConnected)return;mo.disconnect();window.removeEventListener("keydown",kd,!0);
    try{if(!bg.isConnected)return;
      if(document.getElementById("nj-modal")||location.href!==href){bg.remove();return}
      var dm=Ft({title:"",body:""});dm.remove();back();
      try{var f=bg.querySelector("#bm-print");f&&f.focus({preventScroll:!0})}catch(_e){}
    }catch(e){back();try{console.warn("IV584",e)}catch(_e){}}});
  mo.observe(document.body,{childList:!0})}
/* V.588 · ACCOUNTING — SERVICE / ADVANCE · Print → INVOICE Preview : แบบเดียวกับ DOCUMENT (เต็มจอ · พื้นเทาทึบ · แถบล่าง − / 100% / + / Fit to Screen / ค่า Zoom · Print / Save PDF / ✕ ปิด · ✕ ปิด มุมขวาบน · ESC)
   จัดเรียง/เปลี่ยนชื่อปุ่มเดิมของ Preview นี้เท่านั้น (Element / Handler เดิม) · Save PDF = ปุ่ม Print เดิม (ตั้งชื่อไฟล์เดิม) · เนื้อหา INVOICE / PDF ไม่เปลี่ยน */
function TB588(pv){try{var z=pv.querySelector(".ivd-zoom");if(z){var q=function(k){return z.querySelector('[data-z="'+k+'"]')},v=z.querySelector(".ivd-zoom-v"),f=q("fit");[q("100"),q("in"),f,v].forEach(function(x){x&&z.appendChild(x)});f&&(f.textContent="Fit to Screen")}
  var pr=pv.querySelector("#ivd-print");if(pr){pr.textContent="\u{1F5A8} Print";var sv=document.createElement("button");sv.type="button";sv.className="btn btn-p";sv.id="ivd-save587";sv.textContent="\u{1F4BE} Save PDF";sv.onclick=function(){pr.click()};pr.insertAdjacentElement("afterend",sv)}
  var x=pv.querySelector(".modal-h [data-close]");x&&(x.removeAttribute("data-close"),x.className="btn btn-o iv587-x",x.setAttribute("aria-label","\u0E1B\u0E34\u0E14 Preview"),x.textContent="\u2715 \u0E1B\u0E34\u0E14")}catch(e){try{console.warn("TB588",e)}catch(_e){}}}

/* ═══ V.713 · ACCOUNTING → SERVICE / ADVANCE ตาราง INVOICE : UNIT = Combobox (คลิกเลือกจากรายการเดิม 10 ค่า · พิมพ์ค้นหา · "กรอกเอง" พิมพ์ค่าใหม่ ≤ 40 ตัวอักษร)
   ค่าเดิม / ค่าที่กรอกเองแสดงตามจริง · SAVE ค่าที่เลือก / พิมพ์จริง (data-k="unit" เดิม) · POST แล้ว / VIEW = ช่องถูกปิดตามกลไกเดิม (แก้ไม่ได้) · Backend RUN-713 รับค่ากรอกเอง ═══ */
var UL713 = ["SHIPMENT", "PAGE", "CONTAINER", "INVOICE", "ROUND", "VEHICLE", "SET", "DAY", "TRUCK", "FLAT RATE"], UO713 = "กรอกเอง";
function ue713(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function UC713(v) {
  UI713();
  return '<div class="u713"><input class="inp u713-i" data-k="unit" value="' + ue713(v == null ? "" : v) + '" placeholder="— เลือก UNIT —" autocomplete="off" spellcheck="false" maxlength="40" role="combobox" aria-expanded="false"><span class="u713-ar" aria-hidden="true">▾</span></div>';
}
var UP713 = null, UA713 = null;
function UI713() {
  if (UI713.on) return; UI713.on = !0;
  var st = document.createElement("style"); st.id = "u713-css";
  st.textContent = ".u713{position:relative}.u713 .u713-i{padding-right:26px;cursor:pointer;text-transform:none}.u713 .u713-i:disabled,.u713 .u713-i[readonly]{cursor:default}.u713-ar{position:absolute;right:9px;top:50%;transform:translateY(-50%);pointer-events:none;color:#64748b;font-size:12px}" +
    ".u713-p{position:fixed;z-index:10060;background:#fff;border:1px solid #cbd5e1;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,.18);max-height:min(350px,60vh);overflow:auto;padding:4px;min-width:160px;font-size:13px}" +
    ".u713-p button{display:block;width:100%;text-align:left;border:0;background:none;padding:7px 10px;border-radius:7px;cursor:pointer;font-family:inherit;font-size:13px;color:#0f172a}.u713-p button:hover,.u713-p button.on{background:#eff6ff}.u713-p button.sel{font-weight:700;color:#1d4ed8}.u713-p button.own{border-top:1px solid #e2e8f0;margin-top:3px;color:#7c3aed;font-weight:600}.u713-p .e{padding:7px 10px;color:#94a3b8}";
  document.head.appendChild(st);
  var ok = function (x) { return x && x.classList && x.classList.contains("u713-i") && !x.disabled && !x.readOnly; };
  document.addEventListener("focusin", function (e) { if (ok(e.target)) { e.target.__q713 = ""; UO713o(e.target); } }, !0);
  document.addEventListener("mousedown", function (e) { if (ok(e.target)) { if (UA713 !== e.target) { e.target.__q713 = ""; UO713o(e.target); } return; } if (UP713 && !UP713.contains(e.target)) UC713c(); }, !0);
  document.addEventListener("input", function (e) { if (ok(e.target) && !e.target.__set713) { e.target.__q713 = e.target.value; UO713o(e.target); } }, !0);
  document.addEventListener("keydown", function (e) {
    if (!UP713 || !UA713 || e.target !== UA713) return;
    var bs = [...UP713.querySelectorAll("button")], i = bs.findIndex(function (b) { return b.classList.contains("on"); });
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); i = e.key === "ArrowDown" ? Math.min(bs.length - 1, i + 1) : Math.max(0, i - 1); bs.forEach(function (b, k) { b.classList.toggle("on", k === i); }); bs[i] && bs[i].scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter") { if (i >= 0 && bs[i]) { e.preventDefault(); bs[i].click(); } else UC713c(); }
    else if (e.key === "Escape" || e.key === "Tab") UC713c();
  }, !0);
  window.addEventListener("scroll", function (e) { if (!UP713 || (e.target && e.target.nodeType === 1 && UP713.contains(e.target))) return; UA713 && UA713.isConnected ? UPOS713(UA713) : UC713c(); }, !0);
  window.addEventListener("resize", function () { UC713c(); });
}
function US713(inp, v) { inp.__set713 = !0; inp.value = v; inp.dispatchEvent(new Event("input", { bubbles: !0 })); inp.dispatchEvent(new Event("change", { bubbles: !0 })); inp.__set713 = !1; }
function UC713c() { if (UP713) { UP713.remove(); UP713 = null; } if (UA713) { UA713.setAttribute("aria-expanded", "false"); UA713 = null; } }
function UO713o(inp) {
  UC713c(); UA713 = inp; inp.setAttribute("aria-expanded", "true");
  var q = String(inp.__q713 || "").trim().toUpperCase(), cur = String(inp.value || "").trim(), list = UL713.filter(function (u) { return !q || u.indexOf(q) >= 0; });
  var p = document.createElement("div"); p.className = "u713-p"; p.setAttribute("role", "listbox");
  p.innerHTML = (list.length ? list.map(function (u) { return '<button type="button" data-u713="' + ue713(u) + '"' + (u === cur ? ' class="sel"' : "") + ">" + ue713(u) + "</button>"; }).join("") : '<div class="e">ไม่พบในรายการ — ใช้ค่าที่พิมพ์ได้เลย</div>') +
    '<button type="button" class="own" data-own713>✎ ' + UO713 + "</button>";
  p.addEventListener("mousedown", function (e) { e.preventDefault(); });
  p.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !UA713) return; var x = UA713;
    if (b.hasAttribute("data-own713")) { UC713c(); US713(x, ""); x.placeholder = "พิมพ์ UNIT เอง"; x.__q713 = ""; try { x.focus(); } catch (er) {} return; }
    UC713c(); US713(x, b.getAttribute("data-u713") || "");
  });
  document.body.appendChild(p); UP713 = p; UPOS713(inp);
}
function UPOS713(inp) {
  var p = UP713; if (!p) return;
  var r = inp.getBoundingClientRect(), h = p.offsetHeight, below = window.innerHeight - r.bottom;
  p.style.left = Math.max(4, r.left) + "px"; p.style.minWidth = Math.max(160, r.width) + "px";
  p.style.top = (below < h + 8 && r.top > h + 8 ? r.top - h - 4 : r.bottom + 4) + "px";
}
/* ═══ V.887 · INVOICE รวมหลาย JOB (RUN-887) — เฉพาะ JOB ที่อยู่ในใบรวม · JOB อื่น = ไม่มีผล (njacc_mrg886_get คืน null)
   MQ886 : ก่อนพิมพ์ — ถ้าเอกสารที่กำลังพิมพ์คือ INVOICE รวม แนบข้อมูลใบรวม (Customer Job No. ของใบรวม / จำนวน JOB) ให้แบบพิมพ์เดิม
   BN886 : แถบแจ้งในหน้าต่าง INVOICE ของ JOB ที่อยู่ในใบรวม · JOB ย่อย = ซ่อนปุ่ม บันทึก / POST / รอรวม (ออก INVOICE แยกไม่ได้ — ฐานข้อมูลกันไว้อีกชั้น) ═══ */
async function MQ886(n, job) {
  try { if (!n || !job) return; let g = await RPC886("njacc_mrg886_get", { p: { job_id: job } });
    g && g.active && g.invoice && String(g.invoice.id) === String(n.id) && (n.mrg886 = { customer_job_no: g.customer_job_no || "", job_count: g.job_count, lead_job_no: g.lead_job_no || "", ovr_company_name: g.ovr_company_name || "", ovr_customer_name: g.ovr_customer_name || "", ovr_rev: Number(g.ovr_rev || 0) })/* V.972 (RUN-972) : ชื่อกำกับของใบรวม (ถ้ามี) + เลข Revision สำหรับใบพิมพ์ */; } catch (e) {}
}
function BN886(g, job) {
  RPC886("njacc_mrg886_get", { p: { job_id: job } }).then((d) => {
    if (!d || !d.active || !g || !g.isConnected) return; let iv = d.invoice || {}, lead = String(d.lead_job_id) === String(job), no = iv.invoice_no || "(รอ POST รวม)";
    let el = document.createElement("div"); el.id = "bn886"; el.style.cssText = "margin:0 0 10px;padding:9px 12px;border:1px solid #fdba74;background:#fff7ed;color:#9a3412;border-radius:8px;font-size:13px;font-weight:600";
    el.textContent = lead ? "INVOICE นี้เป็น INVOICE รวม " + d.job_count + " JOB (" + no + ") — รายการด้านล่างคือรายการที่รวมแล้ว · หากแก้ไขรายการจนยอดไม่ตรงกับ JOB ที่รวม จะ POST ไม่ได้ ต้อง “ยกเลิกการรวม” แล้วรวมใหม่"
      : "JOB นี้รวมอยู่ใน INVOICE รวม " + no + " (JOB หลัก " + (d.lead_job_no || "") + ") — รายการด้านล่างคือรายการของ JOB นี้ที่พักไว้ · ออก INVOICE แยกไม่ได้จนกว่าจะยกเลิกใบรวม";
    let host = g.querySelector(".modal-b") || g; host.querySelector("#bn886") || host.insertBefore(el, host.firstChild);
    if (!lead) { let mo = el.closest("#nj-modal") || document.getElementById("nj-modal"); mo && mo.classList.add("mrgm886");
      if (!document.getElementById("st-mrgm886")) { let st = document.createElement("style"); st.id = "st-mrgm886"; st.textContent = "#nj-modal.mrgm886 #bm-post,#nj-modal.mrgm886 #bm-draft,#nj-modal.mrgm886 #bm-wait886{display:none!important}"; document.head.appendChild(st); } }
  }).catch(() => {});
}
