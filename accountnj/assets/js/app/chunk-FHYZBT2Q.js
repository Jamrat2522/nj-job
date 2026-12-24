import{a as k}from"./chunk-LAFWE2EM.js";import{c as j,d as J}from"./chunk-Q7FMECGI.js";import{a as R}from"./chunk-GDT6F23K.js";import{a as p}from"./chunk-OFOOXWUM.js";import{a as L,b as W}from"./chunk-LNP7HEMP.js";import{a as x,c as V,e as B}from"./chunk-NQOCXXA2.js";import{l as z}from"./chunk-6NADHKLT.js";import{m as RPC751}from"./chunk-SGWIBJH6.js";var lt="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",it="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js",I="4.4.0",ut=`https://cdn.jsdelivr.net/npm/exceljs@${I}/dist/exceljs.min.js`;async function K(){return await k(lt),window.XLSX}async function G(){return await k(it),window.JSZip}async function Z(){try{await k(ut)}catch{throw new Error(`\u0E42\u0E2B\u0E25\u0E14 ExcelJS ${I} \u0E08\u0E32\u0E01 CDN \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 (\u0E15\u0E23\u0E27\u0E08\u0E2D\u0E34\u0E19\u0E40\u0E17\u0E2D\u0E23\u0E4C\u0E40\u0E19\u0E47\u0E15/\u0E44\u0E1F\u0E23\u0E4C\u0E27\u0E2D\u0E25\u0E25\u0E4C)`)}if(!window.ExcelJS||!window.ExcelJS.Workbook)throw new Error(`ExcelJS ${I} \u0E42\u0E2B\u0E25\u0E14\u0E21\u0E32\u0E44\u0E21\u0E48\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01`);return window.ExcelJS}var T=[["date","Date","date"],["_item","Item","seq"],["source_invoice_no","Invoice No."],["master_bl_no","Master"],["house_bl_no","House B/l No."],["data_type","Data Type"],["company_invoice","Company Invoice"],["customs_declaration_no","DCL INV."],["customer_job_no","Customer Job No."],["service_amount","Service charge","num"],["advance_amount","Advance","num"],["vat_amount","VAT 7%","num"],["subtotal","Amount","num"],["wht_amount","WHT 3%","num"],["net_payable","Total Amount","num"],["credit_term_days","Credit Term"],["cs_name","Name CS"],["operational_status","Status"],["customer_name","Customer name"],["i_billing_apl","APL Billing"],["due_date","Due Date","date"],["_remaining","Remaining","remaining"],["note","NOTE"],["case_no","CASE"],["eta","ETA","date"],["etd","ETD","date"],["contact","Contact"]],dt=t=>{if(t.invoice_status==="VOID")return"VOID";if(t.payment_status==="PAID")return"\u0E0A\u0E33\u0E23\u0E30\u0E41\u0E25\u0E49\u0E27";if(!t.due_date)return"";let e=new Date;e.setHours(0,0,0,0);let n=Math.round((new Date(t.due_date+"T00:00:00")-e)/864e5);return n<0?"\u0E40\u0E01\u0E34\u0E19 "+Math.abs(n)+" \u0E27\u0E31\u0E19":n===0?"\u0E04\u0E23\u0E1A\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49":"\u0E40\u0E2B\u0E25\u0E37\u0E2D "+n+" \u0E27\u0E31\u0E19"};function mt(t,e,n){let[o,,r]=e;if(r==="seq")return n+1;if(r==="remaining")return dt(t);let s=t[o];if(r==="date829")return s==null||s===""?"-":V(s);/* V.824 : วันที่ปิดงาน ไม่มี = "-" */return s==null||s===""?"":r==="date"?V(s):r==="num"?Number(s):s}var pt=[["job_no","JOB NJ"],["booking_no","Booking No."],["vessel_name","Vessel"],["qty_container","Qty Container","num"],["delivery_date","Delivery Date","date"],["doc_overtime","\u0E25\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32"],["doc_mass","\u0E04\u0E48\u0E32\u0E41\u0E21\u0E2A"],["doc_travel","\u0E04\u0E48\u0E32\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07"],["doc_print","\u0E04\u0E48\u0E32\u0E1B\u0E23\u0E34\u0E49\u0E19"],["doc_labor","\u0E41\u0E23\u0E07\u0E07\u0E32\u0E19"],["doc_ot_nj","\u0E42\u0E2D\u0E17\u0E35 NJ"],["doc_0409_cust","0409 \u0E40\u0E01\u0E47\u0E1A\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"],["doc_0409_nocollect","0409 \u0E40\u0E01\u0E47\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49"],["_adv_cost","Cost","num"],["_adv_charge","Charge","num"],["billing_note_no","Billing Note no."],["doc_closed_date","\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19","date829"]],ft=new Map([...T,...pt].map(t=>[t[0],t])),_t=new Set(["_select","_actions"]);function gt(t){let e=t&&t.tHead&&t.tHead.rows[0];if(!e)return[];let n=[],o=new Set;for(let r of e.cells){let s=r.getAttribute("data-col-key")||"";s&&r.getAttribute("data-col-export")!=="no"&&(_t.has(s)||r.hidden||r.classList.contains("is-hidden")||r.style&&r.style.display==="none"||o.has(s)||(o.add(s),n.push(s)))}return n}function ht(t){let e=gt(t),n=[],o=[];for(let r of e){let s=ft.get(r);s?n.push(s):o.push(r)}return{cols:n,unknown:o,keys:e}}function Y(t,e=T){return[e.map(n=>n[1]),...t.map((n,o)=>e.map(r=>mt(n,r,o)))]}function H(t,e){let n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download=e,o.click(),setTimeout(()=>URL.revokeObjectURL(n),6e3)}var F=()=>new Date().toISOString().slice(0,10),bt=(t,e,n)=>`${t.charge}_${t.group}_${e}_${F()}.${n}`,Q=t=>String(t||"").replace(/[\\/?*[\]:]/g," ").slice(0,28)||"DATA";async function O(t,e){let o=[],r=1,s=0;for(;;){let c=await z({charge:t.charge,group:t.group,queue:t.queue,scope:t.scope,filters:t.filters,exportPage:r,exportSize:1e3});if(s=c.total||0,c.truncated)return p(`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E01\u0E34\u0E19 ${(c.hard_limit||1e5).toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E07\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48`,"err"),null;if(o.push(...c.rows||[]),e&&e(o.length,s),!c.has_more)break;if(r+=1,r>200)return p("\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A \u0E01\u0E23\u0E38\u0E13\u0E32\u0E41\u0E04\u0E1A\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07","err"),null}return o.length?o.length!==s?(p(`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A (${o.length}/${s}) \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01`,"err"),null):o:(p("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19","err"),null)}function N(t){let e=document.createElement("div");return e.innerHTML='<div class="load-row"><div class="spin"></div><div class="mt-1" id="ex-prog">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u2026</div></div>',L({title:t,body:e}),{set:(n,o)=>{let r=document.getElementById("ex-prog");r&&(r.textContent=`${n.toLocaleString("th-TH")} / ${o.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`)},close:()=>W()}}var tt=["service_amount","advance_amount","vat_amount","subtotal","wht_amount","net_payable"];function et(t,e,n){let o=t.utils.aoa_to_sheet(e);o["!cols"]=n.map(s=>({wch:Math.max(10,Math.min(28,String(s[1]).length+4))})),o["!freeze"]={xSplit:0,ySplit:1};let r=t.utils.decode_range(o["!ref"]);for(let s=1;s<=r.e.r;s++)for(let c=0;c<=r.e.c;c++){let a=o[t.utils.encode_cell({r:s,c})];a&&typeof a.v=="number"&&tt.includes(n[c]&&n[c][0])&&(a.t="n",a.z="#,##0.00")}return o}function nt(t,e){let n=e.map(r=>""),o=e.findIndex(r=>r[0]==="customer_job_no");return n[o>=0?o:0]="TOTAL",e.forEach((r,s)=>{tt.includes(r[0])&&(n[s]=t.reduce((c,a)=>c+(Number(a[r[0]])||0),0))}),n}async function SNX488(t){let s=N("Export Excel"),c;try{c=await O(t,s.set)}finally{s.close()}if(!c)return;c=JA713(t,c);let n=c.length,buf=await SNB777(c,String(t.group||"NJ"));H(new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),bt(t,"LIST","xlsx")),p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 ${n.toLocaleString("th-TH")} \u0E41\u0E16\u0E27\u0E41\u0E25\u0E49\u0E27`,"ok")}/* V.777 : ตัวสร้าง Excel SERVICE ใช้ร่วมกับ REPORT 1.1 */async function SNB777(c,G){let X=await Z(),wb=new X.Workbook,TT="SERVICE "+G;wb.creator="NJL LOGISTIC",wb.created=new Date;let ws=wb.addWorksheet(Q(TT),{views:[{state:"frozen",xSplit:0,ySplit:1,topLeftCell:"A2",showGridLines:!1,zoomScale:70,zoomScaleNormal:70}],pageSetup:{paperSize:8,orientation:"landscape",fitToPage:!0,fitToWidth:1,fitToHeight:0,horizontalCentered:!0,margins:{left:.3,right:.3,top:.45,bottom:.45,header:.2,footer:.2},printTitlesRow:"1:1"},headerFooter:{oddFooter:"&L"+TT+" / JOB LIST&C\u0E2B\u0E19\u0E49\u0E32 &P / &N&RNJL LOGISTIC"}});const F="Tahoma",TX="FF16243F",LN="FFC5CFDC",GR=[[1,4,"FF2C4F80"],[5,7,"FF1F7491"],[8,11,"FF6352AD"],[12,17,"FF17826A"],[18,22,"FFB4632A"]/* V.908 : + ETD */],CL=[["ITEM",7,"c"],["JOB NJ",16,"c"],["DATE",12,"d"],["DATA TYPE",13,"c"],["CUSTOMER NAME",34,"w"],["COMPANY INVOICE",36,"w"],["INVOICE NO.",20,"t"],["MASTER",20,"t"],["HOUSE B/L NO.",20,"t"],["DCL INV.",19,"t"],["CUSTOMER JOB NO.",20,"t"],["ETA",12,"d"],["ETD",12,"d"],["\u0E17\u0E48\u0E32\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32",16,"w"],["\u0E17\u0E48\u0E32\u0E15\u0E23\u0E27\u0E08\u0E1B\u0E25\u0E48\u0E2D\u0E22",22,"w"],["NAME CS",14,"c"],["\u0E41\u0E1C\u0E19\u0E01 (DEPARTMENT)",18,"t"]/* V.603 : \u0E41\u0E1C\u0E19\u0E01\u0E02\u0E2D\u0E07 JOB (\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C Q) */,["เบอร์ตู้ (Container No.)",24,"x"],["Booking No.",16,"x"],["วันส่งมอบ",12,"d"],["ETD",12,"d"]/* V.908 */,["หมายเหตุ",40,"w"]/* V.770 : R–U */],bd=k=>({top:{style:"thin",color:{argb:k}},left:{style:"thin",color:{argb:k}},bottom:{style:"thin",color:{argb:k}},right:{style:"thin",color:{argb:k}}}),fl=k=>({type:"pattern",pattern:"solid",fgColor:{argb:k}}),tx=v=>v==null?"":String(v).trim(),dt=v=>{let m=/^(\d{4})-(\d{2})-(\d{2})/.exec(tx(v));return m?new Date(Date.UTC(+m[1],+m[2]-1,+m[3])):null},rp=r=>tx(r.release_port).split("|").map(x=>x.trim()).filter(Boolean).map(x=>x==="\u0E2D\u0E37\u0E48\u0E19"&&tx(r.release_port_other)?tx(r.release_port_other):x).join(", "),PF496=new Set(["\u0E19\u0E32\u0E22","\u0E19\u0E32\u0E07","\u0E19\u0E32\u0E07\u0E2A\u0E32\u0E27","\u0E19.\u0E2A.","\u0E19.\u0E2A","mr","mr.","mrs","mrs.","ms","ms.","miss"]),csn=r=>{let a=tx(r.cs_name);if(a)return a;let e=tx(r.created_by_name).split(/\s+/).filter(Boolean);for(;e.length>1&&PF496.has(e[0].toLowerCase());)e.shift();return e[0]||""},dty=r=>tx(r.data_type).toUpperCase();let n=c.length,W=CL.map(x=>x[1]),cw=s=>{let w=0;for(let ch of String(s))w+=/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch)?0:/[\u0E00-\u0E7F]/.test(ch)?.9:1;return w},vals=r=>[0,tx(r.job_no),dt(r.date),tx(r.data_type),tx(r.customer_name),tx(r.company_invoice),tx(r.source_invoice_no),tx(r.master_bl_no),tx(r.house_bl_no),tx(r.customs_declaration_no),tx(r.customer_job_no),dt(r.eta),dt(r.etd),tx(r.import_port),rp(r),csn(r),tx(r.department_name),CN770(r.container_no),tx(r.booking_no),dt(r.delivery_date),dt(r.etd)/* V.908 */,NT770(r.note)];c.forEach(r=>{vals(r).forEach((x,k)=>{if(typeof x=="string"&&CL[k][2]!=="w"){let L=cw(x)+2;L>W[k]&&(W[k]=Math.min(L,k===1?22:k===17?40:30))}})});W.forEach((w,i)=>{ws.getColumn(i+1).width=w});CL.forEach((x,i)=>{let g=GR.find(q=>i+1>=q[0]&&i+1<=q[1]),e=ws.getCell(1,i+1);e.value=x[0],e.fill=fl(g[2]),e.font={name:F,size:10,bold:!0,color:{argb:"FFFFFFFF"}},e.alignment={vertical:"middle",horizontal:"center",wrapText:!0},e.border=bd("FFFFFFFF")});ws.getRow(1).height=32;c.forEach((r,i)=>{let R=2+i,bg=i%2?"FFF1F5FA":"FFFFFFFF",d=dty(r),v=vals(r),lines=1;v[0]=i+1;v.forEach((x,k)=>{let e=ws.getCell(R,k+1),m=CL[k][2];e.value=x===""?null:x;e.font={name:F,size:10,color:{argb:TX}};e.fill=fl(bg);e.border=bd(LN);if(k===0)e.alignment={vertical:"middle",horizontal:"center"},e.numFmt="0";else if(m==="d")e.alignment={vertical:"middle",horizontal:"center"},e.numFmt="dd/mm/yyyy";else if(m==="c")e.alignment={vertical:"middle",horizontal:"center",wrapText:!0};else e.alignment={vertical:"middle",horizontal:"left",wrapText:!0};m==="x"&&(e.numFmt="@");if(typeof x=="string"&&x){let L=k>=17?String(x).split("\n").reduce((a,y)=>a+Math.max(1,Math.ceil(cw(y)/Math.max(1,W[k]-1.5))),0):Math.ceil(cw(x)/Math.max(1,W[k]-1.5));L>lines&&(lines=L)}});let dc=ws.getCell(R,4);d.startsWith("IM")?(dc.fill=fl("FFDDF3E8"),dc.font={name:F,size:10,bold:!0,color:{argb:"FF0E6B4E"}}):d.startsWith("EX")?(dc.fill=fl("FFE6E3F8"),dc.font={name:F,size:10,bold:!0,color:{argb:"FF4B3BA0"}}):d&&(dc.fill=fl("FFFDF0DA"),dc.font={name:F,size:10,bold:!0,color:{argb:"FF8A5A0B"}});ws.getRow(R).height=Math.min(409,Math.max(21,lines*14+7))});ws.autoFilter={from:{row:1,column:1},to:{row:Math.max(1,1+n),column:CL.length}};ws.pageSetup.printArea="A1:"+String.fromCharCode(64+CL.length)+(1+n);return await wb.xlsx.writeBuffer()}/* ═══ V.861 · ACCOUNTING → SERVICE : EXPORT EXCEL — รูปแบบรายงาน (หัวข้อ + วันที่ Export · หัวตารางน้ำเงินเข้ม · แถวสลับสี · Total Amount พื้นเขียว · แถวรวมทั้งหมด)
   คอลัมน์ / ลำดับ / เงื่อนไขเลือกข้อมูล / สูตรยอดเงิน = เดิมทุกอย่าง (ตามคอลัมน์ที่แสดงบนหน้าจอ)
   Invoice No. = INVOICE NJ ของงานนั้นจริง (njacc_jobs.invoice_id → njacc_invoices.invoice_no · DRAFT / ไม่มี = เว้นว่าง) — ไม่ใช่ Invoice ลูกค้า / DCL INV. / Customer Job No. · ไม่จับคู่ตามลำดับแถว
   โหมดอื่น (ACCOUNTING → ADVANCE · DOCUMENT · CSV · ZIP · SOA · CASE) = ไฟล์เดิมทุกอย่าง ═══ */
var IV861 = (c) => (c && c[0] === "source_invoice_no" ? ["invoice_no", c[1]] : c);
function VA861(r, c, i) { let v = mt(r, c, i); if (Array.isArray(v)) v = [...new Set(v.map((z) => (z == null ? "" : String(z))).filter(Boolean))].join(", "); return v; }
function WD861(k, s) { let w = String(s == null ? "" : s).length + 3; return Math.max(10, Math.min(k === "customer_name" || k === "company_invoice" ? 38 : k === "note" ? 40 : 26, w)); }
async function XS861(rows, cols0, ctx, all) {
  let EX = await Z(), cols = (cols0 || []).map(IV861), n = cols.length;
  if (!n) { cols = T.map(IV861); n = cols.length; }
  let wb = new EX.Workbook(); wb.creator = "NJL LOGISTIC"; wb.created = new Date();
  let ws = wb.addWorksheet(Q(ctx && ctx.charge), { views: [{ state: "frozen", ySplit: 2, showGridLines: !1 }] });
  let NAVY = "FF1F3864", LINE = "FFBBD0E8", ZEB = "FFEAF2FB", GRN = "FFE2F3E8", GRN2 = "FFCDEBDA";
  let th = { style: "thin", color: { argb: LINE } }, BD = { top: th, left: th, bottom: th, right: th };
  let MN = cols.map((c) => tt.includes(c[0])), TO = cols.map((c) => c[0] === "net_payable"), W = cols.map((c) => WD861(c[0], c[1]));
  let d = new Date(), q2 = (x) => String(x).padStart(2, "0"), ds = q2(d.getDate()) + "/" + q2(d.getMonth() + 1) + "/" + d.getFullYear();
  let r1 = ws.getRow(1); r1.height = 28;   /* หัวรายงาน : ชื่อรายงาน + วันที่ Export (DD/MM/YYYY) เท่านั้น */
  let dn = n >= 6 ? n - 2 : n;
  ws.mergeCells(1, 1, 1, Math.max(1, dn - 1)); n >= 6 && ws.mergeCells(1, dn, 1, n);
  let c1 = ws.getCell(1, 1); c1.value = "รายงานรายละเอียดงานบริการ"; c1.font = { bold: !0, size: 14, color: { argb: NAVY } }; c1.alignment = { vertical: "middle", horizontal: "left" };
  let c2 = ws.getCell(1, dn); c2.value = ds; c2.font = { bold: !0, size: 12, color: { argb: NAVY } }; c2.alignment = { vertical: "middle", horizontal: "right" };
  let hr = ws.getRow(2); hr.height = 32;
  cols.forEach((c, j) => { let x = hr.getCell(j + 1); x.value = c[1]; x.font = { bold: !0, size: 10, color: { argb: "FFFFFFFF" } };
    x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: NAVY } }; x.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; x.border = BD; });
  (rows || []).forEach((r, i) => {
    let row = ws.getRow(i + 3);
    cols.forEach((c, j) => {
      let x = row.getCell(j + 1), v = VA861(r, c, i);
      if (MN[j]) { let z = Number(v); x.value = Number.isFinite(z) ? z : 0; x.numFmt = "#,##0.00"; x.alignment = { vertical: "middle", horizontal: "right" }; }
      else { x.value = v === "" || v == null ? "" : v; x.alignment = { vertical: "middle", horizontal: c[2] === "date" || c[2] === "date829" || c[2] === "seq" ? "center" : "left", wrapText: String(v || "").length > 26 }; }
      x.font = { size: 10, bold: !!TO[j], color: { argb: TO[j] ? "FF14532D" : "FF1F2937" } };
      x.border = BD;
      let f = TO[j] ? GRN : i % 2 ? ZEB : null; f && (x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: f } });
      W[j] = Math.max(W[j], WD861(c[0], MN[j] ? Number(x.value || 0).toLocaleString("en-US", { minimumFractionDigits: 2 }) : x.value));
    });
  });
  let tr = ws.getRow((rows || []).length + 3), m1 = MN.indexOf(!0), lb = m1 > 0 ? m1 : 1;   /* แถวรวมทั้งหมด : เฉพาะคอลัมน์จำนวนเงินของรายการที่ Export จริง */
  tr.height = 24; lb > 1 && ws.mergeCells(tr.number, 1, tr.number, lb);
  cols.forEach((c, j) => { let x = tr.getCell(j + 1);
    if (j + 1 === 1) x.value = "รวมทั้งหมด";
    else if (MN[j]) { x.value = (rows || []).reduce((s, r) => s + (Number(r[c[0]]) || 0), 0); x.numFmt = "#,##0.00"; }
    x.alignment = { vertical: "middle", horizontal: MN[j] ? "right" : j + 1 === 1 ? "right" : "center" };
    x.font = { bold: !0, size: 10, color: { argb: "FF14532D" } };
    x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: MN[j] || TO[j] ? GRN2 : GRN } }; x.border = BD; });
  W.forEach((w, j) => { ws.getColumn(j + 1).width = w; });
  ws.pageSetup = Object.assign({}, ws.pageSetup, { paperSize: 9, orientation: "landscape", fitToPage: !0, fitToWidth: 1, fitToHeight: 0 });
  let buf = await wb.xlsx.writeBuffer();
  H(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), bt(ctx, all ? "ALL" : "LIST", "xlsx"));
}
async function Rt(t,e=!1){if(!e&&t&&t.mode==="document"&&t.charge==="SERVICE")return SNX488(t);let n=document.querySelector("#ch-tbl")||document.querySelector("table.tbl-charge"),o=n?ht(n):{cols:[],unknown:[]};o.unknown.length&&(console.warn("[export] visible column \u0E44\u0E21\u0E48\u0E21\u0E35 Export Mapping:",o.unknown.join(", ")),p("\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01: "+o.unknown.join(", "),"err"));let r=o.cols.length?o.cols:T;t&&t.mode==="document"&&(r=r.concat([["department_name","\u0E41\u0E1C\u0E19\u0E01 (DEPARTMENT)"]]));/* V.603 : DOCUMENT \u2014 \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E41\u0E1C\u0E19\u0E01\u0E15\u0E48\u0E2D\u0E17\u0E49\u0E32\u0E22 */let s=N(e?"Export \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14":"Export Excel"),c;try{c=await O(t,s.set)}finally{s.close()}if(!c)return;c=JA713(t,c);if(t&&t.mode==="accounting"&&String(t.charge||"").toUpperCase()==="SERVICE"){await XS861(c,r,t,e);p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 ${c.length.toLocaleString("th-TH")} \u0E41\u0E16\u0E27\u0E41\u0E25\u0E49\u0E27`,"ok");return}/* V.861 : ACCOUNTING → SERVICE ใช้รูปแบบรายงาน (โหมดอื่นเดิม) */let a=await K(),l=Y(c,r);l.push([],nt(c,r));let d=a.utils.book_new();a.utils.book_append_sheet(d,et(a,l,r),Q(t.charge)),a.writeFile(d,bt(t,e?"ALL":"LIST","xlsx")),p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 ${c.length.toLocaleString("th-TH")} \u0E41\u0E16\u0E27\u0E41\u0E25\u0E49\u0E27`,"ok")}var wt=["Date","Invoice No.","Customer name","Customer Job No.","Service charge","VAT 7%","Amount","WHT 3%","Total Amount","I BILLING APL","Case","Status","Name CS","NOTE","ETA","ETD"],Ct=["Date","Invoice No.","Customer name","Customer Job No.","Advance","VAT 7%","Amount","WHT 3%","Total Amount","I BILLING APL","Status","Name CS","NOTE"];function U(t){if(t==null)return"";let e=String(t);return/["\,\n\r]/.test(e)&&(e='"'+e.replace(/"/g,'""')+'"'),e}function yt(t,e){let n=[t.date,t.source_invoice_no,t.customer_name,t.customer_job_no,e?t.service_amount:t.advance_amount,t.vat_amount,t.subtotal,t.wht_amount,t.net_payable,t.i_billing_apl];return e&&n.push(t.case_no||""),n.push(t.operational_status,t.cs_name,t.note),e&&n.push(t.eta,t.etd),n}function Et(t,e){let o=[(e?wt:Ct).map(U).join(",")];for(let r of t)o.push(yt(r,e).map(U).join(","));return o.join(`\r
`)}async function jt(t){let e=N("Export Fast CSV"),n;try{n=await O(t,e.set)}finally{e.close()}if(!n)return;let o=t.charge!=="ADVANCE",r="\uFEFF"+Et(n,o);H(new Blob([r],{type:"text/csv;charset=utf-8;"}),`${o?"ServiceCharge":"AdvanceCharge"}_FAST_${F()}.csv`),p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 CSV ${n.length.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 (filtered)`,"ok")}async function Jt(t){let e=N("Export Customer (ZIP)"),n;try{n=await O(t,e.set)}finally{e.close()}if(!n)return;let o=await K(),r=await G(),s=new r,c=new Map;n.forEach(d=>{let u=d.customer_name||"(\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32)";c.has(u)||c.set(u,[]),c.get(u).push(d)});for(let[d,u]of c){let f=o.utils.book_new(),C=Y(u);C.push([],nt(u,T)),o.utils.book_append_sheet(f,et(o,C,T),Q(d));let h=o.write(f,{bookType:"xlsx",type:"array"});s.file(`${String(d).replace(/[\\/:*?"<>|]/g," ").slice(0,60)}.xlsx`,h)}let a=await s.generateAsync({type:"blob"}),l=t.charge==="SERVICE"?"ServiceCharge":"AdvanceCharge";H(a,`${l}_ByCustomer_${F()}.zip`),p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 ${c.size} \u0E44\u0E1F\u0E25\u0E4C (1 \u0E44\u0E1F\u0E25\u0E4C\u0E15\u0E48\u0E2D\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32)`,"ok")}var ot="SOA_WK9",St=[9.0001,10.109375,15.33203125,15,13.77734375,10.33203125,10.21875,11,26.109375,11.109375,13.33203125,11.6640625,32.109375,14.77734375,15.77734375,8.43,8.43,29.77734375,27.21875,9.109375,24.6640625],xt=["Supplier Name","JOB NO.","JOB COMPLETED DATE","Invoice Number","Invoi+E2393+E:M+E:O+E2+E:P"," ","Amount","Local Currency","Container number","BOL / AWB Number","Payment Terms","Invoice Age","PO number","Ageing","Kewill / PO Received Date","Kewill / PO requested Date","Period (days)","Vendor Comment","Contact person","Category","AP Com+O527+E:U"],At=["Supplier Name","JOB NO.","JOB COMPLETED DATE","Invoice Number","Invoice Date","Due Date","Amount","Local Currency","Container number","BOL / AWB Number","Payment Terms","Invoice Age","PO number","Ageing","Kewill / PO Received Date","Kewill / PO requested Date","Period (days)","Vendor Comment","Contact person","Category","AP Comment"];function vt(t){let e=Math.abs(t);return e<3?"0 - 2 days":e<8?"3 - 7 days":e<16?"8 - 15 days":e<31?"16 - 30 days":e<61?"31-60 days":e<91?"61-90 days":">91 days"}function v(t){if(t==null||t==="")return null;let e=String(t).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);if(!e)return null;let n=+e[1];return n>=2500&&(n-=543),new Date(Date.UTC(n,+e[2]-1,+e[3]))}var Tt=t=>{let e=v(t);return e?(e.setUTCDate(e.getUTCDate()+30),e):null};function Ft(t){let e=String(t||"").trim();return e===""||e.toUpperCase()==="N/A"?"Waiting Kewill / PO":t}async function Ot(t,e,iv748,ivd1047){let n=new t.Workbook;n.creator="Billing System",n.created=new Date;let o=n.addWorksheet(ot);St.forEach((i,_)=>{o.getColumn(_+1).width=i}),o.views=[{state:"frozen",ySplit:5}];let r="Calibri",s={},c={},a={},l=(i,_,w,b)=>i.forEach(m=>{s[m]=_,c[m]=w,a[m]=b});l([1,4,5,6,7,8,9,10,11,12,13,14],"FF002060","FFFFFFFF",!0),l([2,3],"FFFFFF00","FF000000",!0),l([15,16,17],"FF92D050","FF000000",!1),l([18,19],"FFC5E0B4","FF000000",!1),l([20,21],"FFFFC000","FF000000",!1);let d=(i,_,w,b)=>{let m=o.getRow(i);m.height=b;for(let g=1;g<=21;g++){let E=m.getCell(g);E.value=_[g-1],E.font={name:r,size:w,bold:a[g],color:{argb:c[g]}},E.fill={type:"pattern",pattern:"solid",fgColor:{argb:s[g]}},E.alignment={horizontal:"center",vertical:"center",wrapText:!0}}};d(1,xt,10,40.5),o.getRow(1).getCell(1).border={top:{style:"medium"},left:{style:"medium"}};let u='_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',f=(i,_,w)=>new Date(i,_-1,w);[new Array(21).fill(null),new Array(21).fill(null)]/* V.900 : ลบข้อมูลตัวอย่าง ABC ปี 2018 — คงแถว/หัวตารางเดิม */.forEach((i,_)=>{let w=o.getRow(2+_);w.height=_===0?15:15.75;for(let b=1;b<=21;b++){let m=w.getCell(b),g=i[b-1];g!=null&&(m.value=g),m.font={name:r,size:9,bold:!1},m.alignment={horizontal:"center",vertical:"center",wrapText:!0},[3,5,6,15,16].includes(b)&&(m.numFmt="mm/dd/yy"),b===7&&(m.numFmt=u)}}),o.getRow(4).height=12.6,d(5,At,9,24);let h="#,##0.00_);(#,##0.00)",y={top:{style:"thin"},bottom:{style:"thin"},left:{style:"thin"},right:{style:"thin"}},$=new Date;return $.setHours(0,0,0,0),e.forEach((i,_)=>{let w=v(i.date)||"-",b=(ivd1047?v(i.invoice_date):v(i.date))||"-"/* V.1047 : FINANCE \u2014 RECEIPT \u2192 MAERSK \u2192 Export SOA \u2014 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C E (Invoice Date) = \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2D\u0E2D\u0E01 INVOICE NJ \u0E08\u0E23\u0E34\u0E07 (invoice_date \u0E02\u0E2D\u0E07\u0E41\u0E16\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19) \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 JOB \u00B7 \u0E44\u0E21\u0E48\u0E21\u0E35 = "-" \u00B7 \u0E42\u0E2B\u0E21\u0E14\u0E2D\u0E37\u0E48\u0E19 / \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E2D\u0E37\u0E48\u0E19\u0E40\u0E14\u0E34\u0E21 */,m=Tt(i.date)||"-",g=v(i.date),E=g?Math.round(($-g)/864e5):"",at=E===""?"":vt(E),st=i.net_payable===null||i.net_payable===void 0||i.net_payable===""?null:Number(i.net_payable),ct=["N.J.",i.job_no||"",w,(iv748?RV748(i.invoice_no):i.source_invoice_no)||"",b,m,st,"THB",i.container_no||"",i.house_bl_no||i.master_bl_no||"","30 Days",E,Ft(i.customer_job_no),at,v(i.etd)||"-",v(i.eta)||"-","",i.case_no||"",i.company_contact||"","",""]/* V.900 : JOB NO. / Container / BOL จากข้อมูลจริง ไม่มีค่า = ว่าง */,P=o.getRow(6+_);P.height=15;for(let S=1;S<=21;S++){let A=P.getCell(S),D=ct[S-1];D!=null&&D!==""&&(A.value=D),A.font={name:"Tahoma",size:9,bold:!1,color:{argb:"FF000000"}},A.alignment={horizontal:S===7?"right":"center",vertical:"center",wrapText:!0},A.border=y,[3,5,6,15,16].includes(S)&&(A.numFmt="mm/dd/yy"),S===7&&(A.numFmt=h)}}),n}var rt=t=>String(t||"").replace(/[^\w\u0E00-\u0E7F]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40)||"CUSTOMER";function Nt(t){let e=[...new Set((t||[]).map(n=>n&&n.customer_name).filter(Boolean))];return e.length>1?{error:"MULTIPLE_CUSTOMERS",names:e}:e.length?{name:e[0]}:{error:"NO_CUSTOMER_NAME",names:e}}/* \u2550\u2550\u2550 V.1046 (local1046) \u00B7 SOA MAERSK (\u0E0A\u0E35\u0E15 SOA_WK9) \u2014 \u0E40\u0E09\u0E1E\u0E32\u0E30 FINANCE \u2014 RECEIPT / FINANCE \u2014 ADVANCE : \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C O (Kewill / PO Received Date) = \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C E (Invoice Date) \u00B7 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C P (Kewill / PO requested Date) = O + 1 \u0E27\u0E31\u0E19\u0E15\u0E32\u0E21\u0E1B\u0E0F\u0E34\u0E17\u0E34\u0E19
   \u0E40\u0E02\u0E35\u0E22\u0E19\u0E17\u0E31\u0E1A\u0E17\u0E38\u0E01\u0E41\u0E16\u0E27 (\u0E41\u0E16\u0E27 6 \u0E16\u0E36\u0E07\u0E41\u0E16\u0E27\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22\u0E15\u0E32\u0E21\u0E08\u0E33\u0E19\u0E27\u0E19\u0E08\u0E23\u0E34\u0E07) \u0E44\u0E21\u0E48\u0E14\u0E39\u0E04\u0E48\u0E32\u0E40\u0E14\u0E34\u0E21\u0E02\u0E2D\u0E07 O / P (ETD / ETA / - / \u0E27\u0E48\u0E32\u0E07) \u00B7 E \u0E44\u0E21\u0E48\u0E21\u0E35\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E08\u0E23\u0E34\u0E07 = "-" \u0E17\u0E31\u0E49\u0E07 2 \u0E0A\u0E48\u0E2D\u0E07 \u00B7 Excel Date \u0E08\u0E23\u0E34\u0E07 (UTC \u2014 \u0E44\u0E21\u0E48\u0E04\u0E25\u0E32\u0E14\u0E08\u0E32\u0E01 Timezone) \u00B7 \u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E40\u0E0B\u0E25\u0E25\u0E4C mm/dd/yy \u0E40\u0E14\u0E34\u0E21
   \u0E04\u0E37\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E41\u0E16\u0E27\u0E17\u0E35\u0E48\u0E15\u0E23\u0E27\u0E08\u0E0B\u0E49\u0E33\u0E08\u0E32\u0E01\u0E0A\u0E35\u0E15\u0E41\u0E25\u0E49\u0E27\u0E44\u0E21\u0E48\u0E1C\u0E48\u0E32\u0E19 (0 = \u0E1C\u0E48\u0E32\u0E19) \u00B7 \u0E2D\u0E35\u0E01 19 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C / \u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A / ACCOUNTING \u2192 Export SOA \u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 \u2550\u2550\u2550 */
function OPM1046(t){let m=String(t&&t.mode||"").toLowerCase();return m==="receipt"||m==="advance"}
function OP1046(ws,n){let D=v=>v instanceof Date&&!isNaN(v.getTime())&&v.getUTCFullYear()>=1990,bad=0;for(let i=0;i<n;i++){let w=ws.getRow(6+i),e=w.getCell(5).value,k=D(e);w.getCell(15).value=k?new Date(e.getTime()):"-";w.getCell(16).value=k?new Date(e.getTime()+864e5):"-"}for(let i=0;i<n;i++){let w=ws.getRow(6+i),e=w.getCell(5).value,o=w.getCell(15).value,q=w.getCell(16).value;if(D(e)){(!D(o)||o.getTime()!==e.getTime()||!D(q)||q.getTime()-o.getTime()!==864e5)&&bad++}else(o!=="-"||q!=="-")&&bad++}return bad}
async function Vt(t){if(!t.filters.customer){p("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E40\u0E25\u0E37\u0E2D\u0E01 Customer \u0E01\u0E48\u0E2D\u0E19 Export SOA","err");return}let e=N("Export SOA"),n;try{n=typeof t.rows900=="function"?await t.rows900(e.set):await O(t,e.set)/* V.900 : แหล่งข้อมูลตามแท็บที่เปิด */}finally{e.close()}if(!n)return;let o=n.filter(u=>u.source_invoice_no||u.invoice_no);if(t.cust900){let ids900=(t.cust900.ids&&t.cust900.ids.length?t.cust900.ids:[t.cust900.id]).map(String);let bad900=o.filter(u=>u.customer_id?ids900.indexOf(String(u.customer_id))<0:Dt(u.customer_name)!==Dt(t.cust900.name));if(bad900.length){p("พบรายการของลูกค้ารายอื่นปะปน "+bad900.length+" รายการ — ยกเลิกการส่งออก","err");return}}/* V.900 */if(!o.length){if(t.empty900){p(t.empty900,"err");return}p("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A SOA \u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E19\u0E35\u0E49","err");return}let r=[...new Set(o.map(u=>u.customer_name).filter(Boolean))];if(r.length>1){p("SOA \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 \u2014 \u0E15\u0E23\u0E27\u0E08\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07","err");return}let s;try{s=await Z()}catch(u){p(u.message,"err");return}let c=await Ot(s,o,IV748(t),String(t&&t.mode||"").toLowerCase()==="receipt"/* V.1047 */),a=c.getWorksheet(ot),l=Math.max((a.rowCount||0)-5,0);if(l!==o.length){p(`\u274C Export SOA Failed : Row Count Validation (${l} \u2260 ${o.length}) \u2014 \u0E44\u0E21\u0E48\u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14\u0E44\u0E1F\u0E25\u0E4C`,"err");return}/* V.1046 : FINANCE \u2014 RECEIPT / ADVANCE \u2192 MAERSK \u2192 Export SOA (\u0E44\u0E1F\u0E25\u0E4C SOA_CHB_\u2026) \u2014 \u0E02\u0E31\u0E49\u0E19\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22\u0E01\u0E48\u0E2D\u0E19\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E1F\u0E25\u0E4C : \u0E40\u0E02\u0E35\u0E22\u0E19\u0E17\u0E31\u0E1A O / P \u0E08\u0E32\u0E01 Invoice Date (E) \u0E02\u0E2D\u0E07\u0E41\u0E16\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E17\u0E38\u0E01\u0E41\u0E16\u0E27 */if(OPM1046(t)){let bad1046=OP1046(a,o.length);if(bad1046){p(`\u274C Export SOA Failed : Kewill / PO Date Validation (${bad1046} \u0E41\u0E16\u0E27) \u2014 \u0E44\u0E21\u0E48\u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14\u0E44\u0E1F\u0E25\u0E4C`,"err");return}}let d=await c.xlsx.writeBuffer();H(new Blob([d],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`SOA_CHB_${rt(r[0])}_${F()}.xlsx`),p(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 SOA ${o.length} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23`,"ok")}var M=["Item","Customer name","Case no","CM Send Date","Supplier Inv No.","Execution Date","Booking no./Job no.","Kewill no","Remark"];function $t(t){if(t==null)return!0;let e=String(t).trim();return e===""?!0:e.toUpperCase().replace(/[\s./\-]/g,"")==="NA"}var Dt=t=>String(t??"").trim().replace(/\s+/g," ").toUpperCase();function X(t){if(t==null||t==="")return"";let e=String(t).trim(),n=e.match(/^(\d{4})-(\d{2})-(\d{2})/);if(!n)return e;let o=parseInt(n[1],10);return o>=2500&&(o-=543),`${n[3]}/${n[2]}/${o}`}function BK1044(v){return v==null?"":String(v)}async function q(t,e,iv748){let n=new t.Workbook,o=n.addWorksheet("CASE");o.addRow(M);let r=a=>a??"";e.forEach((a,l)=>{o.addRow([l+1,r(a.company_invoice),r(a.case_no),X(a.etd),r(iv748?RV748(a.invoice_no):a.source_invoice_no),X(a.etd)/* V.1044 : F Execution Date = ETD ของ DOCUMENT (njacc_jobs.etd ของ JOB เดียวกัน · DD/MM/YYYY · ไม่มี = ว่าง) */,BK1044(a.booking_no)/* V.1044 : G Booking no./Job no. = Booking No. ของ DOCUMENT (njacc_jobs.booking_no ของ JOB เดียวกัน · ตามต้นฉบับ · ไม่มี = ว่าง · ไม่ใช้ House B/L / Customer Job No. แทน) */,r(a.customer_job_no),""])});let s=o.getRow(1);s.font={bold:!0},s.eachCell(a=>{a.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FFFFC000"}},a.alignment={vertical:"middle",horizontal:"center"}}),o.views=[{state:"frozen",ySplit:1}],o.autoFilter={from:{row:1,column:1},to:{row:1,column:M.length}},o.columns.forEach((a,l)=>{let d=M[l].length;a.eachCell({includeEmpty:!1},u=>{let f=String(u.value==null?"":u.value).length;f>d&&(d=f)}),a.width=Math.min(Math.max(d+2,8),45)});let c={style:"thin",color:{argb:"FF000000"}};for(let a=1;a<=o.rowCount;a++)for(let l=1;l<=M.length;l++)o.getCell(a,l).border={top:c,left:c,bottom:c,right:c};return n}async function Wt(t){
/* ═══ V.962 · ACCOUNTING — SERVICE · MAERSK → Export Excel CASE (เฉพาะปุ่มนี้)
   ดึงทุก JOB ของลูกค้า Maersk Logistics & Services (Thailand) Co., Ltd. ในแท็บ "POST แล้ว" (acc_posted)
   ยึดคอลัมน์ลูกค้า (customer_id) เท่านั้น · ไม่สนใจตัวกรองอื่นบนหน้าจอ (วันที่ / แผนก / สมาชิก / บริษัท / ค้นหา)
   ไม่กรองรายการออกเพราะ Customer Job No. ว่างหรือ N/A · ดึงครบทุกหน้า (O() ตรวจ total ทุกครั้ง)
   แยก 3 ไฟล์ใน ZIP : CAL-COMP.xlsx (CAL-COMP ทั้งมี/ไม่มี CASE) · OTHER_CASE.xlsx · OTHER_NO_CASE.xlsx
   หัวข้อ / รูปแบบ Excel ใช้ตัวสร้างเดิม q() ทุกคอลัมน์ · Export อื่นในเมนู MAERSK และ Export Excel ปกติ ไม่เปลี่ยน ═══ */
var MKID962 = "70d19b43-2234-495e-b1cd-a99808158eee";   /* ลูกค้า Maersk ชุดเดียวกับแท็บ MAERSK (MK936) */
var t962 = { charge: t.charge, group: t.group, queue: "acc_posted", scope: t.scope, mode: t.mode, filters: { customer: MKID962 } };
let e = N("Export Excel CASE"), n;
try { n = await O(t962, e.set); } finally { e.close(); }
if (!n) return;
let r = n;
if (!r.length) { p("ไม่พบรายการของลูกค้า Maersk ในแท็บ POST แล้ว", "err"); return; }
var CAL962 = function (m) { return /^CAL[-\s]?COMP\b/i.test(String((m && m.company_invoice) || "").trim()); };
var NC962 = function (m) { var v = Dt(m && m.case_no).replace(/[.\-\s\/]/g, ""); return v === "" || v === "NA" || v === "NULL" || v === "NOCASE"; };
let g1 = [], g2 = [], g3 = [];
r.forEach(function (m) { CAL962(m) ? g1.push(m) : (NC962(m) ? g3 : g2).push(m); });
if (g1.length + g2.length + g3.length !== r.length) { p("❌ Export Failed : Case Split Validation Error", "err"); return; }
let l; try { l = await Z(); } catch (m) { p(m.message, "err"); return; }
let d = await G();
let w1 = await q(l, g1, IV748(t)), w2 = await q(l, g2, IV748(t)), w3 = await q(l, g3, IV748(t));
let C = function (m) { try { return Math.max((m.getWorksheet("CASE").rowCount || 0) - 1, 0); } catch (x) { return -1; } };
let c1 = C(w1), c2 = C(w2), c3 = C(w3);
if (c1 < 0 || c2 < 0 || c3 < 0 || c1 + c2 + c3 !== r.length) {
  console.error("[ExportCase] row count mismatch", { fetched: r.length, cal: c1, otherCase: c2, otherNoCase: c3 });
  p(`❌ Export Failed : Row Count Validation Error (${c1 + c2 + c3} ≠ ${r.length}) — ไม่ดาวน์โหลดไฟล์`, "err"); return;
}
let [$, i2, i3] = await Promise.all([w1.xlsx.writeBuffer(), w2.xlsx.writeBuffer(), w3.xlsx.writeBuffer()]);
let _ = new d;
_.file("CAL-COMP.xlsx", $); _.file("OTHER_CASE.xlsx", i2); _.file("OTHER_NO_CASE.xlsx", i3);
let w = await _.generateAsync({ type: "blob" });
H(w, `ExportCase_MAERSK_POSTED_${F()}.zip`);
p(`Export Excel CASE · CAL-COMP ${c1.toLocaleString("th-TH")} · OTHER CASE ${c2.toLocaleString("th-TH")} · OTHER NO CASE ${c3.toLocaleString("th-TH")} · รวม ${r.length.toLocaleString("th-TH")} รายการ`, "ok");
}function zt(t,e){let n=e.not_found||[],o=e.ambiguous||[],r=e.skipped_same_status||[],s=e.skipped_canceled||[],c=e.invalid_date||[],a=(C,h,y)=>h.length?`<div class="mt-1"><b class="${y}">${C} (${h.length})</b>
        <div class="t-xs t-2 ellip" title="${B(h.join(", "))}">${B(h.slice(0,30).join(", "))}${h.length>30?" \u2026":""}</div></div>`:"",l=document.createElement("div");l.innerHTML=`
    <div class="row"><span>\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</span><span class="sp"></span><b class="money-pos">${e.matched??0}</b>
      <span class="t-3">/ ${e.requested??0} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</span></div>
    ${a("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E43\u0E19\u0E23\u0E30\u0E1A\u0E1A",n,"money-neg")}
    ${a("\u0E0B\u0E49\u0E33/\u0E01\u0E33\u0E01\u0E27\u0E21 (\u0E44\u0E21\u0E48\u0E41\u0E15\u0E30\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25)",o,"money-neg")}
    ${a("\u0E02\u0E49\u0E32\u0E21\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E40\u0E14\u0E34\u0E21\u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E49\u0E27",r,"t-2")}
    ${a("\u0E02\u0E49\u0E32\u0E21\u0E40\u0E1E\u0E23\u0E32\u0E30\u0E16\u0E39\u0E01\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01",s,"t-2")}
    ${a("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07",c,"money-neg")}`;let d=document.createElement("div"),u=n.concat(o);d.innerHTML=`${u.length?'<button class="btn btn-o" id="bk-exp">\u2B07 \u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08</button>':""}
    <button class="btn btn-p" data-close>\u0E1B\u0E34\u0E14</button>`,L({title:t,body:l,footer:d});let f=d.querySelector("#bk-exp");f&&(f.onclick=()=>exportNotFound(u,"not_found"))}function Ut(t,e){L({title:"\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19",body:`<table class="tbl">
      <tr><td>\u0E08\u0E33\u0E19\u0E27\u0E19\u0E07\u0E32\u0E19</td><td class="r t-b">${(t.total_job||0).toLocaleString("th-TH")}</td></tr>
      <tr><td>Service charge</td><td class="r">${x(t.service_charge)}</td></tr>
      <tr><td>Advance charge</td><td class="r">${x(t.advance_charge)}</td></tr>
      <tr><td>VAT</td><td class="r">${x(t.vat)}</td></tr>
      <tr><td>Gross (subtotal + VAT)</td><td class="r">${x(t.gross_total)}</td></tr>
      <tr><td>WHT</td><td class="r">${x(t.wht_total)}</td></tr>
      <tr><td class="t-b">Total Amount (Net = Gross \u2212 WHT)</td><td class="r t-b">${x(t.total_amount)}</td></tr>
      <tr><td>\u0E25\u0E39\u0E01\u0E2B\u0E19\u0E35\u0E49\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14</td><td class="r">${(t.total_overdue||0).toLocaleString("th-TH")} \u0E43\u0E1A</td></tr>
      <tr><td>\u0E07\u0E32\u0E19\u0E40\u0E25\u0E22 Due \u0E41\u0E15\u0E48\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01 INV</td><td class="r">${(t.job_overdue_no_invoice||0).toLocaleString("th-TH")} \u0E07\u0E32\u0E19</td></tr>
    </table><p class="t-xs t-3 mt-1">* \u0E04\u0E33\u0E19\u0E27\u0E13\u0E08\u0E32\u0E01\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 (${J(e.charge)} / ${j(e.group)}) \u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E23\u0E27\u0E21\u0E1D\u0E31\u0E48\u0E07\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C</p>`,footer:Object.assign(document.createElement("div"),{innerHTML:'<button class="btn btn-p" data-close>\u0E1B\u0E34\u0E14</button>'})})}/* ═══ V.866 · ACCOUNTING → SERVICE → เมนู MAERSK → ปุ่ม "Upload Calcom" (ต่อจาก CALCOM)
   อ่าน Excel ตาม "ชื่อหัวคอลัมน์" BK# / Cont# / PO NO. / วันที่วางบิล (ไม่ยึดตำแหน่งคอลัมน์)
   จับคู่งาน : BK# หรือ Cont# (OR) เทียบ Booking No. / House B/L No. / เบอร์ตู้ — เต็มค่า · ตัดช่องว่างหัวท้าย · ไม่แยกพิมพ์เล็ก-ใหญ่ · คงศูนย์นำหน้า · หลายเลขในช่องเดียวเทียบแยกกัน
   นำเข้า : PO NO. → Customer Job No. (njacc_save_job_doc_fields) · วันที่วางบิล → invoice_date (njacc_invoice_set_date)
   ค่าว่าง/สูตรคืน "" = ไม่เขียนทับ · ต้องกด "บันทึก" ในตารางตรวจสอบก่อนเสมอ
   ไม่แตะ : Booking No. · House B/L No. · Container No. · เลข INVOICE · เลข JOB · ยอดเงิน · สถานะ POST/CLOSE · สิทธิ์ · ไม่สร้างงานใหม่ · ไม่แก้โครงสร้างฐานข้อมูล ═══ */
/* ═══ V.868 · Upload Calcom : กรอบตรวจสอบกว้าง 95% เฉพาะ Desktop (หัวตาราง/แถบปุ่มตรึง) + ปุ่ม EXPORT EXCEL (2 ชีต สำเร็จ/ไม่สำเร็จ)
   Export = คัดลอกไฟล์ต้นฉบับครบทุกคอลัมน์/ลำดับ/รูปแบบ + ต่อท้าย Invoice No / JOB NJ / สถานะ (ผลจริง) · ไม่เขียนหรือเปลี่ยนข้อมูลใด ๆ
   ไม่แตะ : เงื่อนไขจับคู่ BK#/Cont# · ปลายทางข้อมูล · กฎค่าว่างคงค่าเดิม · ต้องกดบันทึกก่อนเสมอ · สิทธิ์ · FLOW เดิม ═══ */
var UCB866 = false, UCS866 = false, UCX868 = false;
var UCH866 = {
  bk: ["BK#", "BK", "BKNO", "BKNO#", "BOOKING", "BOOKINGNO", "BOOKINGNO#"],
  ct: ["CONT#", "CONT", "CONTNO", "CONTNO#", "CONTAINER", "CONTAINERNO", "CONTAINERNO#", "เบอร์ตู้"],
  po: ["PONO", "PONO#", "PO", "PO#", "PONUMBER"],
  dt: ["วันที่วางบิล", "วางบิล", "BILLINGDATE", "BILLDATE"]
};
var UCF866 = [["booking_no", "Booking No."], ["house_bl_no", "House B/L No."], ["container_no", "เบอร์ตู้"]];
function UN866(v) { return String(v == null ? "" : v).replace(/[\s​ .]/g, "").toUpperCase(); }
function UK866(v) { return String(v == null ? "" : v).replace(/[​ ]/g, " ").trim().toUpperCase(); }
function UV866(c) {   /* ค่าในเซลล์จริง (รองรับสูตร · rich text · hyperlink · error) */
  var v = c == null ? null : c.value, g;
  for (g = 0; g < 5; g++) {
    if (v == null || v instanceof Date || typeof v === "string" || typeof v === "number" || typeof v === "boolean") break;
    if (typeof v !== "object") { v = null; break; }
    if (v.richText) { v = v.richText.map(function (x) { return x && x.text != null ? x.text : ""; }).join(""); break; }
    if (v.error !== undefined) { v = null; break; }
    if ("result" in v) { v = v.result; continue; }
    if ("text" in v) { v = v.text; continue; }
    v = null; break;
  }
  return v == null ? "" : v;
}
function UT866(v) {   /* ข้อความล้วน (ตัดช่องว่างหัวท้าย) · วันที่ = ไม่ใช่ข้อความอ้างอิง */
  if (v == null || v === "") return "";
  if (v instanceof Date) return "";
  if (typeof v === "number") return isFinite(v) ? String(v) : "";
  if (typeof v === "boolean") return "";
  return String(v).replace(/[​ ]/g, " ").trim();
}
function UY866(y) { return y >= 2400 ? y - 543 : y < 100 ? y >= 70 ? 1900 + y : 2000 + y : y; }
function UI2866(y, m, d) {
  if (!(y >= 1900 && y <= 2999) || !(m >= 1 && m <= 12) || !(d >= 1 && d <= 31)) return null;
  var t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
  return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");   /* ไม่เลื่อน timezone : ใช้ส่วน UTC เท่านั้น */
}
function UD866(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? null : UI2866(v.getUTCFullYear(), v.getUTCMonth() + 1, v.getUTCDate());
  if (typeof v === "number") {
    if (!isFinite(v) || v <= 0 || v > 2958465) return null;
    var t = new Date(Math.round((v - 25569) * 864e5));
    return isNaN(t.getTime()) ? null : UI2866(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  }
  var s = String(v == null ? "" : v).trim(); if (!s) return null;
  var m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s);
  if (m) return UI2866(UY866(+m[1]), +m[2], +m[3]);
  m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/.exec(s);
  if (m) return UI2866(UY866(+m[3]), +m[2], +m[1]);   /* วว/ดด/ปปปป (รองรับ พ.ศ.) */
  return null;
}
function UKS866(v) {   /* คีย์เทียบของช่องในระบบ : ค่าเต็ม + แยกแต่ละเลข */
  var out = [], full = UK866(v);
  if (full) out.push(full);
  CT751(v).forEach(function (x) { var k = UK866(x); if (k && out.indexOf(k) < 0) out.push(k); });
  return out;
}
function UHD866(row) {
  var h = { bk: -1, ct: -1, po: -1, dt: -1 }, hit = 0;
  row.eachCell({ includeEmpty: false }, function (c, i) {
    var k = UN866(UV866(c)); if (!k) return;
    ["bk", "ct", "po", "dt"].forEach(function (f) { if (h[f] < 0 && UCH866[f].indexOf(k) >= 0) { h[f] = i; hit++; } });
  });
  return hit ? h : null;
}
function UR866(wb) {
  var ws = null, hdr = null, hrow = 0, best = null;
  (wb.worksheets || []).forEach(function (s) {
    if (ws) return;
    var lim = Math.min(s.rowCount || 0, 30), i, h;
    for (i = 1; i <= lim; i++) {
      h = UHD866(s.getRow(i)); if (!h) continue;
      if ((h.bk >= 0 || h.ct >= 0) && (h.po >= 0 || h.dt >= 0)) { ws = s; hdr = h; hrow = i; return; }
      if (!best && (h.bk >= 0 || h.ct >= 0)) best = { s: s, h: h, i: i };
    }
  });
  if (!ws && best) { ws = best.s; hdr = best.h; hrow = best.i; }
  if (!ws) return { err: 'ไม่พบหัวคอลัมน์ "BK#" หรือ "Cont#" ในไฟล์ — ยังไม่เปลี่ยนข้อมูลใด' };
  if (hdr.po < 0 && hdr.dt < 0) return { err: 'ไม่พบหัวคอลัมน์ "PO NO." และ "วันที่วางบิล" ในไฟล์ — ไม่มีข้อมูลให้นำเข้า' };
  var nc = Math.max(ws.columnCount || 0, ws.actualColumnCount || 0, hdr.bk, hdr.ct, hdr.po, hdr.dt);   /* V.868 : ดัชนีคอลัมน์เป็นฐาน 1 อยู่แล้ว */
  var hr0 = ws.getRow(hrow), labels = [], ci;
  for (ci = 1; ci <= nc; ci++) { var lv = UV866(hr0.getCell(ci)); labels.push(lv instanceof Date ? "" : String(lv == null ? "" : lv)); }
  var out = [], n = ws.rowCount || 0, r, row, bk, ct, po, dv, ds;
  for (r = hrow + 1; r <= n; r++) {
    row = ws.getRow(r);
    bk = hdr.bk >= 0 ? UT866(UV866(row.getCell(hdr.bk))) : "";
    ct = hdr.ct >= 0 ? UT866(UV866(row.getCell(hdr.ct))) : "";
    po = hdr.po >= 0 ? UT866(UV866(row.getCell(hdr.po))) : "";
    dv = hdr.dt >= 0 ? UV866(row.getCell(hdr.dt)) : "";
    ds = dv instanceof Date ? "" : UT866(dv);
    if (!bk && !ct && !po && !(dv instanceof Date) && !ds) continue;   /* แถวว่างทั้งแถว = ไม่นับ */
    var all = [], fmt = [], cc;   /* V.868 : ข้อมูลต้นฉบับทุกคอลัมน์ (ไม่ดัดแปลง) */
    for (cc = 1; cc <= nc; cc++) { var c0 = row.getCell(cc); all.push(UV866(c0)); fmt.push(c0 && c0.numFmt ? c0.numFmt : ""); }
    out.push({ xr: r, bk: bk, ct: ct, po: po, dv: dv, ds: ds, de: hdr.dt < 0 || (!(dv instanceof Date) && ds === ""), all: all, fmt: fmt });
  }
  return { hdr: hdr, rows: out, sheet: ws.name, hrow: hrow, labels: labels, nc: nc };
}
async function UJ866(t, set) {   /* คลังงานสำหรับจับคู่ : คิวหน้าปัจจุบัน + DOCUMENT (ทุกงานที่ยังไม่ปิด) + ปิดงานแล้ว · ไม่ใช้ตัวกรองหน้าจอ */
  var qs = [], sn = {}, got = 0, mp = new Map(), i, rs;
  [String(t.queue || ""), "document", "acc_done"].forEach(function (q) { if (q && !sn[q]) { sn[q] = 1; qs.push(q); } });
  for (i = 0; i < qs.length; i++) {
    rs = null;
    try {
      rs = await O({ charge: t.charge, group: t.group, queue: qs[i], scope: t.scope, filters: {} },
        function (a) { set && set(got + a, got + a); });
    } catch (e) { rs = null; }
    (rs || []).forEach(function (w) { if (w && w.id && !mp.has(String(w.id))) mp.set(String(w.id), w); });
    got = mp.size; set && set(got, got);
  }
  return Array.from(mp.values());
}
function UIX866(jobs) {
  var mp = new Map();
  jobs.forEach(function (w) {
    UCF866.forEach(function (fd) {
      UKS866(w[fd[0]]).forEach(function (k) {
        var a = mp.get(k); if (!a) { a = []; mp.set(k, a); }
        if (!a.some(function (x) { return x.id === String(w.id) && x.f === fd[1]; })) a.push({ id: String(w.id), w: w, f: fd[1] });
      });
    });
  });
  return mp;
}
function UM866(r, k, idx, hdr) {
  var m = { no: k + 1, xr: r.xr, bk: r.bk, ct: r.ct, po: r.po, dt: null, draw: "", dbad: "", de: r.de, cands: [], pick: "", st: "", why: "", all: r.all || [], fmt: r.fmt || [], sv: "", sve: "", dov: "" };   /* V.868 · V.873 : dov = วันที่ที่ผู้ใช้กดใช้ */
  if (!r.de) {
    m.draw = r.dv instanceof Date ? "" : r.ds;
    m.dt = UD866(r.dv instanceof Date ? r.dv : r.ds !== "" ? r.ds : r.dv);
    if (!m.dt) m.dbad = m.draw || String(r.dv);
    else if (!m.draw) m.draw = m.dt;
  }
  var hits = [], sb = new Set(), sc = new Set(), byJob = new Map();
  [["BK#", r.bk], ["Cont#", r.ct]].forEach(function (s) {
    var kk = UK866(s[1]); if (!kk) return;
    (idx.get(kk) || []).forEach(function (c) { hits.push({ src: s[0], id: c.id, w: c.w, f: c.f }); (s[0] === "BK#" ? sb : sc).add(c.id); });
  });
  hits.forEach(function (h) {
    var o = byJob.get(h.id);
    if (!o) { o = { id: h.id, w: h.w, f: [], s: [] }; byJob.set(h.id, o); }
    if (o.f.indexOf(h.f) < 0) o.f.push(h.f);
    if (o.s.indexOf(h.src) < 0) o.s.push(h.src);
  });
  m.cands = Array.from(byJob.values());
  var inter = Array.from(sb).filter(function (x) { return sc.has(x); });
  if (!m.cands.length) { m.st = "nf"; m.why = "ไม่พบงานที่ Booking No. / House B/L No. / เบอร์ตู้ ตรงกับ BK# หรือ Cont#"; }
  else if (m.cands.length === 1) { m.st = "ok"; m.pick = m.cands[0].id; }
  else if (sb.size && sc.size && !inter.length) { m.st = "conf"; m.why = "BK# และ Cont# ชี้ไปคนละงาน — ต้องเลือกงานให้ชัดเจนก่อนบันทึก"; }
  else { m.st = "multi"; m.why = "พบหลายงาน — ต้องเลือกงานก่อนบันทึก"; }
  if (!m.po && !m.dt) {
    m.st = "empty";
    m.why = hdr.dt < 0 ? 'PO NO. ว่าง (ไฟล์ไม่มีคอลัมน์ "วันที่วางบิล")' : r.de ? "PO NO. และ วันที่วางบิล ว่างทั้งสองช่อง" : "PO NO. ว่าง และวันที่วางบิลไม่ถูกต้อง : " + m.dbad;
  }
  return m;
}
function UJB866(m) { return m.pick ? m.cands.filter(function (x) { return x.id === m.pick; })[0] || null : null; }
function UCG866(m, job) {   /* ค่าเดิม / ค่าใหม่ แยกอิสระต่อช่อง — ว่าง = คงค่าเดิมเสมอ */
  var o = { cjOld: "", dtOld: "", cj: null, dt: null, derr: "" };
  if (!job) return o;
  var w = job.w, stt = String(w.invoice_status || "").toUpperCase();
  o.cjOld = String(w.customer_job_no == null ? "" : w.customer_job_no).trim();
  o.dtOld = String(w.invoice_date == null ? "" : w.invoice_date).slice(0, 10);
  if (m.po && m.po !== o.cjOld) o.cj = m.po;
  var nd = m.dov || m.dt;   /* V.873 : วันที่ที่ผู้ใช้เลือกและกด "ใช้วันที่" แทนวันที่จาก Excel · ไม่กด = ใช้ของ Excel ตามเดิม */
  if (nd && nd !== o.dtOld) {
    if (!w.invoice_id) o.derr = "งานนี้ยังไม่มี INVOICE";
    else if (stt !== "POSTED" && stt !== "ISSUED") o.derr = "INVOICE สถานะ " + (stt || "-") + " (แก้วันที่ได้เฉพาะใบที่ POST แล้ว)";
    else o.dt = nd;
  }
  return o;
}
function UG866(mdl) {   /* หลายแถวชี้งานเดียวกันแต่ข้อมูลขัดแย้ง → ข้ามงานนั้น */
  var mp = new Map(), bad = new Set();
  mdl.forEach(function (m) {
    if (m.st === "empty" || m.st === "nf" || !m.pick) return;
    var a = mp.get(m.pick); if (!a) { a = []; mp.set(m.pick, a); } a.push(m);
  });
  mp.forEach(function (a, id) {
    var cj = null, dt = null, b = false;
    a.forEach(function (m) {
      if (m.po) { if (cj === null) cj = m.po; else if (cj !== m.po) b = true; }
      var nd = m.dov || m.dt;   /* V.873 */
      if (nd) { if (dt === null) dt = nd; else if (dt !== nd) b = true; }
    });
    if (b) bad.add(id);
  });
  return bad;
}
function UST866(m, bad) {
  if (m.st === "empty") return { k: "empty", t: "ข้าม — ข้อมูลว่าง", c: "#8a6d1f" };
  if (m.st === "nf") return { k: "nf", t: "ไม่พบงาน", c: "#b42318" };
  if (!m.pick) return m.st === "conf" ? { k: "conf", t: "ขัดแย้ง — เลือกงาน", c: "#b42318" } : { k: "pend", t: "รอเลือกงาน", c: "#b54708" };
  if (bad.has(m.pick)) return { k: "conf", t: "ขัดแย้ง — ข้ามงานนี้", c: "#b42318" };
  var ch = UCG866(m, UJB866(m));
  if (!ch.cj && !ch.dt) return { k: "nochg", t: "ไม่เปลี่ยนแปลง", c: "#667085" };
  return { k: "ok", t: "จะบันทึก", c: "#067647" };
}
function UPL866(mdl, bad) {
  var mp = new Map();
  mdl.forEach(function (m) {
    if (m.st === "empty" || m.st === "nf" || !m.pick || bad.has(m.pick)) return;
    var job = UJB866(m); if (!job) return;
    var ch = UCG866(m, job); if (!ch.cj && !ch.dt) return;
    var o = mp.get(m.pick);
    if (!o) { o = { id: m.pick, w: job.w, job_no: job.w.job_no || "-", cj: null, dt: null, rows: [] }; mp.set(m.pick, o); }
    if (ch.cj) o.cj = ch.cj;
    if (ch.dt) o.dt = ch.dt;
    o.rows.push(m.no);
  });
  return Array.from(mp.values());
}
async function USV866(plan, set) {
  var ok = [], fail = [], done = 0, k, part, rr;
  for (k = 0; k < plan.length; k += 4) {
    part = plan.slice(k, k + 4);
    rr = await Promise.all(part.map(async function (o) {
      var did = [], er = [];
      if (o.cj != null) {
        try { await RPC751("njacc_save_job_doc_fields", { p: { id: o.id, customer_job_no: o.cj } }); did.push("Customer Job No. = " + o.cj); }
        catch (e) { er.push("Customer Job No. : " + (e && e.message ? e.message : e)); }
      }
      if (o.dt != null) {
        try { await RPC751("njacc_invoice_set_date", { p: { invoice_id: o.w.invoice_id, invoice_date: o.dt } }); did.push("วันที่วางบิล = " + V(o.dt)); }
        catch (e) { er.push("วันที่วางบิล : " + (e && e.message ? e.message : e)); }
      }
      return { o: o, did: did, er: er };
    }));
    rr.forEach(function (x) { x.o.rs = x.er.length ? (x.did.length ? "part" : "fail") : "ok"; x.o.rsx = x.er.join(" · "); x.o.rsd = x.did.join(" · ");   /* V.877 */ (x.er.length ? fail : ok).push(x); });   /* V.868 */
    done += part.length; set && set(done, plan.length);
  }
  return { ok: ok, fail: fail };
}
function UOD866(o, nw, skip) {   /* เซลล์ "ค่าเดิม → ค่าใหม่" */
  if (skip) return '<span style="color:#8a6d1f">ข้าม — คงค่าเดิม</span>' + (o ? ' <span style="color:#667085">(' + B(o) + ")</span>" : "");
  if (!nw) return '<span style="color:#667085">' + B(o || "-") + " <b>→</b> ไม่เปลี่ยนแปลง</span>";
  return '<span style="color:#667085">' + B(o || "-") + '</span> <b>→</b> <b style="color:#067647">' + B(nw) + "</b>";
}
function UCSS868() {   /* V.868 : เฉพาะ Desktop (>=1025px) · Mobile / Tablet แสดงตามเดิม */
  try {
    if (typeof document === "undefined" || document.getElementById("uc868-css")) return;
    var e = document.createElement("style"); e.id = "uc868-css";
    e.textContent = "@media (min-width:1025px){" +
      ".modal-bk.uc868{left:0!important;top:0!important;right:0!important;bottom:0!important;padding:0!important;display:grid!important;place-items:center!important}" +
      ".modal.uc868{position:relative!important;inset:auto!important;width:95vw!important;max-width:95vw!important;height:92vh!important;max-height:92vh!important;margin:0 auto!important;border-radius:10px!important;overflow:hidden!important;display:flex!important;flex-direction:column!important}" +
      ".uc868 .modal-h{flex:none;padding:10px 16px}" +
      ".uc868 .modal-b{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;padding:10px 16px;overflow:hidden}" +
      ".uc868 .modal-f{flex:none;position:sticky;bottom:0;background:var(--surface);z-index:5;padding:10px 16px}" +
      ".uc868 .uc868-wrap{flex:1 1 auto;min-height:0;max-height:none!important;overflow:auto}" +
      ".uc868 .uc868-wrap table.tbl{width:100%;min-width:1180px}" +
      ".uc868 .uc868-wrap .tbl th{position:sticky;top:0;z-index:3;padding:6px 8px;white-space:nowrap}" +
      ".uc868 .uc868-wrap .tbl td{padding:4px 8px;height:auto;line-height:1.35;vertical-align:top}" +
      ".uc868 .uc868-wrap .tbl td.nowrap,.uc868 .uc868-wrap .tbl th.nowrap{white-space:nowrap}" +
      ".uc868 .uc868-wrap .tbl select.uc866-pk{min-width:210px;padding:2px 6px;height:28px}" +
      "}";
    document.head.appendChild(e);
  } catch (_) {}
}
function UES868(m, bad) {   /* สถานะจริงของแถว : {s:ข้อความ, ok:อยู่ชีต "สำเร็จ"} */
  if (m.sv === "ok") return { s: "สำเร็จ", ok: true };
  if (m.sv === "part") return { s: "สำเร็จบางส่วน — สำเร็จ : " + (m.svd || "-") + " · ล้มเหลว : " + (m.sve || "-"), ok: false };   /* V.877 */
  if (m.sv === "fail") return { s: "บันทึกล้มเหลว : " + (m.sve || "-"), ok: false };
  if (m.sv === "nochg") return { s: "ไม่เปลี่ยนแปลง", ok: true };
  var k = UST866(m, bad || UG866([m])).k;
  if (k === "nochg") return { s: "ไม่เปลี่ยนแปลง (ค่าเหมือนเดิม)", ok: true };
  if (k === "ok") return { s: "ตรวจสอบสำเร็จ — ยังไม่บันทึก", ok: true };   /* V.873 */
  if (k === "empty") return { s: "ไม่มีข้อมูลสำหรับอัปเดต", ok: false };
  if (k === "nf") return { s: "ไม่พบงาน", ok: false };
  if (k === "conf") return { s: "ข้อมูลขัดแย้ง", ok: false };
  return { s: "รอเลือกงาน", ok: false };
}
async function UX868(mdl, meta) {   /* EXPORT EXCEL : 1 ไฟล์ 2 ชีต · ไม่เขียน/ไม่เปลี่ยนข้อมูลในระบบ */
  if (UCX868) return; UCX868 = true;
  try {
    var X = await Z(), wb = new X.Workbook(); wb.creator = "Billing System"; wb.created = new Date();
    var head = (meta.labels || []).slice(0, meta.nc).concat(["Invoice No", "JOB NJ", "สถานะ"]);
    var wsO = wb.addWorksheet("สำเร็จ"), wsN = wb.addWorksheet("ไม่สำเร็จ"), F0 = "Aptos Display";
    [wsO, wsN].forEach(function (ws) {
      var hr = ws.getRow(1); hr.height = 22;
      head.forEach(function (h, i) {
        var c = hr.getCell(i + 1); c.value = String(h == null ? "" : h);
        c.font = { name: F0, size: 10, bold: true };
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF92D050" } };
        c.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      });
      ws.views = [{ state: "frozen", ySplit: 1 }];
      head.forEach(function (h, i) { ws.getColumn(i + 1).width = Math.max(10, Math.min(34, String(h || "").length + 6)); });
    });
    var bad = UG866(mdl), nO = 0, nN = 0;
    mdl.forEach(function (m) {
      var st = UES868(m, bad), ws = st.ok ? wsO : wsN, job = UJB866(m);
      var v = (m.all || []).slice(0, meta.nc);
      while (v.length < meta.nc) v.push("");
      var inv = job ? String(job.w.invoice_no == null ? "" : job.w.invoice_no) : "";   /* ไม่พบงาน = เว้นว่าง ไม่เดา */
      var jb = job ? String(job.w.job_no == null ? "" : job.w.job_no) : "";
      var r = ws.addRow(v.concat([inv, jb, st.s]));
      r.eachCell({ includeEmpty: true }, function (c, i) {
        c.font = { name: F0, size: 10 };
        if (i <= meta.nc) {
          var ov = v[i - 1], of = (m.fmt || [])[i - 1];
          if (ov instanceof Date) c.numFmt = of || "dd/mm/yyyy";
          else if (typeof ov === "number") { if (of) c.numFmt = of; }
          else c.numFmt = "@";   /* เลขอ้างอิง / เลขศูนย์นำหน้า = ข้อความ */
        } else c.numFmt = "@";
      });
      st.ok ? nO++ : nN++;
    });
    var buf = await wb.xlsx.writeBuffer();
    H(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "UPLOAD-CALCOM_" + F() + ".xlsx");
    p("ส่งออก EXCEL แล้ว : สำเร็จ " + nO + " · ไม่สำเร็จ " + nN + " รายการ", "ok");
  } catch (e) { p("ส่งออก EXCEL ไม่สำเร็จ : " + (e && e.message ? e.message : e), "err"); }
  finally { UCX868 = false; }
}
function UW866(t, mdl, hdr, nj, info, meta) {
  UCSS868();
  var body = document.createElement("div");
  body.innerHTML =
    (hdr.dt < 0 ? '<div style="margin:0 0 8px;padding:8px 10px;border:1px solid #f0c36d;background:#fffaeb;border-radius:6px;color:#8a6d1f">⚠ ไฟล์นี้ไม่มีคอลัมน์ "วันที่วางบิล" — จะนำเข้าเฉพาะ PO NO. เท่านั้น (ไม่ใช้ Loading date หรือวันที่อื่นแทน)</div>' : "") +
    '<div style="margin:0 0 8px;color:#475467;font-size:12px">' + B(info) + "</div>" +
    '<div style="margin:0 0 8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<label style="font-weight:600">วันที่วางบิล</label>' +
      '<input class="inp" id="uc873-dt" type="date" style="max-width:190px">' +
      '<button class="btn btn-o" id="uc873-ap" type="button">ใช้วันที่กับรายการสำเร็จทั้งหมด</button>' +
      '<span id="uc873-hint" style="color:#667085;font-size:12px">ไม่กดใช้ = ใช้วันที่จากไฟล์ Excel ตามเดิม (Excel ว่าง = คงวันที่เดิมในระบบ)</span></div>' +
    '<div id="uc866-sum" style="margin:0 0 8px;font-size:12px"></div>' +
    '<div style="margin:0 0 6px;display:flex;gap:6px">' +
      '<button class="btn btn-sm" type="button" data-tab873="ok" id="uc873-t1"></button>' +
      '<button class="btn btn-sm" type="button" data-tab873="ng" id="uc873-t2"></button></div>' +
    '<div class="tbl-wrap uc868-wrap" style="max-height:52vh;overflow:auto"><table class="tbl"><thead><tr>' +
    '<th class="nowrap">แถว</th><th class="nowrap">BK#</th><th class="nowrap">Cont#</th><th class="nowrap">JOB NJ ที่พบ</th><th class="nowrap">ช่องที่จับคู่</th>' +
    "<th>Customer Job No. (เดิม → ใหม่)</th><th>วันที่วางบิล (เดิม → ใหม่)</th><th>สถานะ / เหตุผล</th>" +
    '</tr></thead><tbody id="uc866-tb"></tbody></table></div>';
  var ft = document.createElement("div");
  ft.innerHTML = '<button class="btn btn-green" id="uc868-xl">\u{1F4D7} EXPORT EXCEL</button> <button class="btn btn-o" data-close>ยกเลิก</button> <button class="btn btn-p" id="uc866-ok">บันทึก</button>';
  L({ title: "Upload Calcom — ตรวจสอบก่อนบันทึก", body: body, footer: ft, wide: true, cls: "uc868" });
  ft.querySelector("#uc868-xl").onclick = function () { UX868(mdl, meta); };
  var TB = body.querySelector("#uc866-tb"), SM = body.querySelector("#uc866-sum");
  var DT873 = body.querySelector("#uc873-dt"), AP873 = body.querySelector("#uc873-ap"),
      T1873 = body.querySelector("#uc873-t1"), T2873 = body.querySelector("#uc873-t2"), TAB873 = "ok";   /* V.873 */
  function draw() {
    var bad = UG866(mdl), c = { ok: 0, nochg: 0, empty: 0, nf: 0, conf: 0, pend: 0 }, nOK = 0, nNG = 0;
    mdl.forEach(function (m) { (UES868(m, bad).ok ? nOK++ : nNG++); });   /* V.873 : เกณฑ์เดียวกับ EXPORT */
    T1873.textContent = "สำเร็จ (" + nOK + ")"; T2873.textContent = "ไม่สำเร็จ (" + nNG + ")";
    T1873.className = "btn btn-sm" + (TAB873 === "ok" ? " btn-p" : " btn-o");
    T2873.className = "btn btn-sm" + (TAB873 === "ng" ? " btn-p" : " btn-o");
    TB.innerHTML = mdl.map(function (m, i) {
      var st = UST866(m, bad); c[st.k]++;
      if ((UES868(m, bad).ok ? "ok" : "ng") !== TAB873) return "";
      var job = UJB866(m), ch = UCG866(m, job);
      var jc = m.cands.length > 1
        ? '<select class="inp uc866-pk" data-i="' + i + '" style="min-width:160px"><option value="">— เลือกงาน —</option>' +
          m.cands.map(function (x) { return '<option value="' + B(x.id) + '"' + (x.id === m.pick ? " selected" : "") + ">" + B((x.w.job_no || "-") + " · " + x.f.join("/")) + "</option>"; }).join("") + "</select>"
        : job ? B(job.w.job_no || "-") : '<span style="color:#b42318">-</span>';
      var fd = job ? B(job.f.join(", ")) + ' <span style="color:#667085">(' + B(job.s.join("+")) + ")</span>" : "-";
      var nd873 = m.dov || m.dt;   /* V.873 */
      var dcell = !nd873 ? (hdr.dt < 0 ? '<span style="color:#8a6d1f">ข้าม — ไม่มีคอลัมน์วันที่วางบิล</span>'
          : m.de ? UOD866(job ? V(ch.dtOld) : "", "", true)
          : '<span style="color:#b42318">ข้าม — วันที่ไม่ถูกต้อง (' + B(m.dbad) + ") คงค่าเดิม</span>")
        : ch.derr ? '<span style="color:#b42318">ข้าม — ' + B(ch.derr) + " คงค่าเดิม</span>"
        : UOD866(job ? V(ch.dtOld) : "", V(nd873), false) + (m.dov ? ' <span style="color:#667085;font-size:11px">(วันที่ที่เลือก)</span>' : "");
      return '<tr><td class="nowrap">' + m.no + '</td><td class="nowrap">' + B(m.bk || "-") + '</td><td class="nowrap">' + B(m.ct || "-") + "</td><td>" + jc + "</td><td>" + fd + "</td><td>" +
        (m.po ? UOD866(job ? ch.cjOld : "", ch.cj, false) : UOD866(job ? ch.cjOld : "", "", true)) + "</td><td>" + dcell +
        '</td><td><span style="color:' + st.c + '">' + B(UES868(m, bad).s) + "</span>" + (m.why && !UES868(m, bad).ok ? '<div style="color:#667085;font-size:11px">' + B(m.why) + "</div>" : "") + "</td></tr>";
    }).join("");
    SM.innerHTML = "อ่านได้ " + mdl.length + " แถว · เทียบกับงาน " + nj.toLocaleString("th-TH") + " รายการ &nbsp;|&nbsp; " +
      '<b style="color:#067647">จะบันทึก ' + c.ok + "</b> · ไม่เปลี่ยนแปลง " + c.nochg + ' · <span style="color:#8a6d1f">ข้ามเพราะว่าง ' + c.empty +
      '</span> · <span style="color:#b42318">ไม่พบงาน ' + c.nf + "</span> · " + '<span style="color:#b42318">ขัดแย้ง ' + c.conf + '</span> · <span style="color:#b54708">รอเลือกงาน ' + c.pend + "</span>";
  }
  AP873.onclick = function () {   /* V.873 : ใช้กับรายการที่ตรวจสอบสำเร็จทั้งหมด (รวมรายการนอกหน้าที่มองเห็น) */
    var d = DT873.value || "";
    if (!d) { p("กรุณาเลือกวันที่วางบิลก่อน", "err"); return; }
    var bad = UG866(mdl), n = 0;
    mdl.forEach(function (m) { if (m.pick && UES868(m, bad).ok) { m.dov = d; n++; } });
    draw();
    p(n ? "ใช้วันที่ " + V(d) + " กับ " + n + " รายการที่ตรวจสอบสำเร็จ (ยังไม่บันทึก)" : "ไม่มีรายการที่ตรวจสอบสำเร็จ", n ? "ok" : "err");
  };
  [T1873, T2873].forEach(function (b) { b.onclick = function () { TAB873 = b.getAttribute("data-tab873"); draw(); }; });
  draw();
  body.addEventListener("change", function (ev) {
    var s = ev.target && ev.target.closest ? ev.target.closest(".uc866-pk") : null;
    if (!s) return;
    mdl[+s.dataset.i].pick = s.value; draw();
  });
  ft.querySelector("#uc866-ok").onclick = async function () {
    if (UCS866) return; UCS866 = true; this.disabled = true;
    try {
      var bad = UG866(mdl), plan = UPL866(mdl, bad);
      if (!plan.length) { p("ไม่มีรายการที่ต้องบันทึก — ยังไม่เปลี่ยนข้อมูลใด", "err"); return; }
      var pg = N("Upload Calcom — กำลังบันทึก"), res;
      try { res = await USV866(plan, pg.set); } finally { pg.close(); }
      try { t.refresh && t.refresh(); } catch (e2) {}
      UMK868(mdl, plan, bad);   /* V.868 : บันทึกผลจริงรายแถว (ใช้กับ EXPORT EXCEL) */
      URP866(res, mdl, bad, meta);
    } catch (e) { p("บันทึกไม่สำเร็จ : " + (e && e.message ? e.message : e), "err"); }
    finally { UCS866 = false; }
  };
}
function UMK868(mdl, plan, bad) {   /* ผลจริงต่อ "งาน" → กระจายกลับทุกแถวที่ชี้งานนั้น (แถวอื่นคงสถานะตรวจสอบเดิม) */
  var mp = new Map();
  plan.forEach(function (o) { mp.set(String(o.id), o); });
  mdl.forEach(function (m) {
    if (!m.pick) return;
    var o = mp.get(String(m.pick));
    if (o && (o.rows || []).indexOf(m.no) >= 0) { m.sv = o.rs || "ok"; m.sve = o.rsx || ""; m.svd = o.rsd || "";   /* V.877 */ return; }   /* V.873 : เฉพาะแถวที่ส่งข้อมูลเข้าไปจริง */
    if (m.st !== "empty" && m.st !== "nf" && !bad.has(m.pick) && UST866(m, bad).k === "nochg") m.sv = "nochg";
  });
}
function URP866(res, mdl, bad, meta) {
  var c = { nochg: 0, empty: 0, nf: 0, conf: 0, pend: 0 };
  mdl.forEach(function (m) { var k = UST866(m, bad).k; if (k !== "ok") c[k]++; });
  var body = document.createElement("div"), li = function (a) { return a.length ? "<ul style='margin:4px 0 10px 18px'>" + a.join("") + "</ul>" : ""; };
  body.innerHTML =
    '<div style="margin-bottom:10px;font-size:13px">' +
    '<div><b style="color:#067647">สำเร็จ ' + res.ok.length + " งาน</b></div>" +
    "<div>ไม่เปลี่ยนแปลง " + c.nochg + " แถว</div>" +
    '<div style="color:#8a6d1f">ข้ามเพราะข้อมูลว่าง ' + c.empty + " แถว</div>" +
    '<div style="color:#b42318">ไม่พบงาน ' + c.nf + " แถว</div>" +
    '<div style="color:#b42318">ข้อมูลขัดแย้ง ' + c.conf + " แถว</div>" +
    '<div style="color:#b54708">ไม่ได้เลือกงาน ' + c.pend + " แถว</div>" +
    '<div style="color:#b42318">บันทึกล้มเหลว / สำเร็จบางส่วน ' + res.fail.length + " งาน</div></div>" +   /* V.877 */
    (res.fail.length ? "<b style='color:#b42318'>รายละเอียดที่ล้มเหลว</b>" + li(res.fail.map(function (x) { return "<li>" + B(x.o.job_no) + " : " + (x.did.length ? "<span style='color:#067647'>สำเร็จ " + B(x.did.join(" · ")) + "</span> · " : "") + "<span style='color:#b42318'>ล้มเหลว " + B(x.er.join(" · ")) + "</span></li>";   /* V.877 */ })) : "") +
    (res.ok.length ? "<b>รายการที่บันทึกแล้ว</b>" + li(res.ok.map(function (x) { return "<li>" + B(x.o.job_no) + " : " + B(x.did.join(" · ")) + "</li>"; })) : "") +
    (c.nf ? "<b style='color:#b42318'>ไม่พบงาน</b>" + li(mdl.filter(function (m) { return m.st === "nf"; }).map(function (m) { return "<li>แถว " + m.no + " : BK# " + B(m.bk || "-") + " / Cont# " + B(m.ct || "-") + "</li>"; })) : "") +
    (c.conf ? "<b style='color:#b42318'>ข้อมูลขัดแย้ง</b>" + li(mdl.filter(function (m) { return UST866(m, bad).k === "conf"; }).map(function (m) { return "<li>แถว " + m.no + " : " + B(m.why || "หลายแถวชี้งานเดียวกันแต่ข้อมูลไม่ตรงกัน") + "</li>"; })) : "");
  var ft = document.createElement("div");
  ft.innerHTML = '<button class="btn btn-green" id="uc868-xl2">\u{1F4D7} EXPORT EXCEL</button> <button class="btn btn-p" data-close>ปิด</button>';
  L({ title: "Upload Calcom — สรุปผล", body: body, footer: ft, wide: true, cls: "uc868" });
  ft.querySelector("#uc868-xl2").onclick = function () { UX868(mdl, meta); };
  p(res.fail.length ? "บันทึกเสร็จ (มีบางงานล้มเหลว)" : "บันทึก Upload Calcom สำเร็จ " + res.ok.length + " งาน", res.fail.length ? "err" : "ok");
}
function UFP866() {
  return new Promise(function (res) {
    var el = document.createElement("input");
    el.type = "file"; el.accept = ".xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    el.onchange = function () { res(el.files && el.files[0] ? el.files[0] : null); };
    el.oncancel = function () { res(null); };
    el.click();
  });
}
async function UC866(t) {
  if (!t || t.mode !== "accounting" || String(t.charge || "").toUpperCase() !== "SERVICE") return;
  var file = await UFP866(); if (!file) return;
  if (UCB866) return; UCB866 = true;
  try {
    var rd, jobs, pg = N("Upload Calcom");
    try {
      var X = await Z(), wb = new X.Workbook();
      await wb.xlsx.load(await file.arrayBuffer());
      rd = UR866(wb);
      if (rd.err) { p(rd.err, "err"); return; }
      if (!rd.rows.length) { p("ไม่พบข้อมูลใต้หัวคอลัมน์ในไฟล์ — ยังไม่เปลี่ยนข้อมูลใด", "err"); return; }
      jobs = await UJ866(t, pg.set);
      if (!jobs || !jobs.length) { p("อ่านรายการงานไม่สำเร็จ — ยังไม่เปลี่ยนข้อมูลใด", "err"); return; }
    } finally { pg.close(); }
    var idx = UIX866(jobs);
    var mdl = rd.rows.map(function (r, k) { return UM866(r, k, idx, rd.hdr); });
    UW866(t, mdl, rd.hdr, jobs.length, "ไฟล์ : " + file.name + " · ชีท : " + rd.sheet + " · หัวคอลัมน์แถวที่ " + rd.hrow, { labels: rd.labels, nc: rd.nc, file: file.name });
  } catch (e) { p("Upload Calcom ไม่สำเร็จ : " + (e && e.message ? e.message : e), "err"); }
  finally { UCB866 = false; }
}
export{K as a,Z as b,T as c,ft as d,_t as e,gt as f,ht as g,Y as h,O as i,Rt as j,wt as k,Ct as l,U as m,yt as n,Et as o,jt as p,Jt as q,vt as r,v as s,Ft as t,Ot as u,rt as v,Nt as w,Vt as x,$t as y,Dt as z,X as A,q as B,Wt as C,zt as D,Ut as E,CC751,SNB777,SER785,ADV786,UC866};

/* ═══ V.713 · EXPORT EXCEL หน้ารายการ DOCUMENT → SERVICE / ADVANCE : เรียงเลข JOB น้อย → มาก เสมอ (ปี-เดือน YYMM → เลขลำดับ · ค่าตัวเลขจริง · ไม่มีเลข = ท้าย)
   เรียงเฉพาะข้อมูลที่ส่งออก (แยกจากหน้ารายการที่เรียง มาก → น้อย) · ข้อมูล / ตัวกรอง / สิทธิ์ / คอลัมน์ / รูปแบบ Excel เดิม · Export ประเภทอื่นไม่เปลี่ยน ═══ */
function JK713(no) { var m = /([0-9]{4})-([0-9]+)$/.exec(String(no || "").trim()); return m ? [Number(m[1]), Number(m[2])] : null; }
function JA713(t, rows) {
  if (!t || t.mode !== "document" || (t.charge !== "SERVICE" && t.charge !== "ADVANCE") || !Array.isArray(rows)) return rows;
  return rows.map(function (r, i) { return [r, JK713(r && r.job_no), i]; }).sort(function (a, b) {
    if (!a[1] || !b[1]) return a[1] ? -1 : b[1] ? 1 : a[2] - b[2];
    return a[1][0] - b[1][0] || a[1][1] - b[1][1] || a[2] - b[2];
  }).map(function (x) { return x[0]; });
}

/* ═══ V.748 · ACCOUNTING → SERVICE : Export Excel CASE / Export SOA — คอลัมน์ INVOICE = เลข INVOICE NJ ที่ระบบออกจริง (invoice_no ของ INVOICE ที่ผูกกับ JOB)
   ไม่มีเลขจริง (ยังไม่ออก / DRAFT) = ว่าง · ไม่ใช้ Invoice No. * (source_invoice_no) / JOB NO. แทน · ไม่ออกเลขใหม่ · เมนูอื่น = เดิม ═══ */
function IV748(t) { return !!(t && (t.mode === "accounting" || t.mode === "receipt") /* V.900 : FINANCE → RECEIPT ใช้เลข INVOICE NJ จริง ไม่ใช้ SRC */ && String(t.charge || "").toUpperCase() === "SERVICE"); }
function RV748(v) { var x = v == null ? "" : String(v).trim(); return x && !/^DRAFT-/i.test(x) ? x : ""; }

/* ═══ V.751 · ACCOUNTING → SERVICE → MAERSK → CALCOMP : Export Excel ตามต้นฉบับ "REPORT CALCOMP BOND FZ ขอ PO.xlsx" (Sheet BOND · 14 คอลัมน์ · ข้อมูลเริ่มแถว 2)
   แหล่งข้อมูล (อ่านอย่างเดียว · สิทธิ์เดิม) : รายการตามตัวกรองหน้าจอ (O → njacc_export_charges) เฉพาะ Company Invoice CAL-COMP
     + njacc_job_detail_billing (วันที่ตรวจปล่อย · Checkbox Bonded / FZ / FZ+FZ · Booking No. · เบอร์ตู้) + njacc_invoice_view (INVOICE ที่ผูกกับ JOB · รายการ หัวข้อ 7)
   Factory : Bonded = BONDED · FZ = FREEZONE · เลือกทั้งคู่ / FZ+FZ = ว่าง (ไม่เดา · แจ้งจำนวน) · ไม่เลือก = ว่าง
   ค่าใช้จ่าย : จับคู่ด้วย CODE (ไม่มี CODE = DESCRIPTION ตรงตัว) · AMOUNT จริง (ไม่ใช้ COST) · หลายแถวประเภทเดียวกัน = รวม · ไม่มี = ว่าง
     Customs Clearance = SERC / BOND / 124 · Handling Charge = HANDLING / HND · Customs fee = 001
   Total (THB) / VAT 7% / Total Amount = subtotal / vat_amount / total_amount ของ INVOICE จริง (DRAFT / POSTED) · Invoice No = เลข INVOICE NJ จริงเท่านั้น (RV748)
   หลายตู้ (เบอร์ตู้คั่นด้วย , ; / ช่องว่าง) = แยกแถวต่อตู้ : Customs Clearance แยกตามตู้เฉพาะเมื่อ INVOICE ระบุแยกตู้ชัดเจน (จำนวนรายการ / จำนวน CONTAINER = จำนวนตู้)
     และผลรวมทุกแถวตรงกับ INVOICE · ไม่เช่นนั้น = ยอดทั้ง JOB อยู่แถวตู้แรก แถวตู้อื่นเว้นว่าง (ไม่เฉลี่ย · ไม่คัดลอกซ้ำ)
   PO NO. / Status = ว่างเสมอ · ไม่แก้ข้อมูลใด ๆ · ไม่ออกเลข INVOICE ═══ */
var CCH751 = ["No", "Loading date", "Factory", "BK#", "Cont#", "Customs Clearance", "Handling Charge", "Customs fee", "Total (THB)", "VAT 7%", "Total Amount", "Invoice No", "PO NO.", "Status", "House B/L No.", "JOB NJ"];   /* V.865 : + House B/L No. / JOB NJ (ต่อจาก Status) */
var CCW751 = [5.36, 10.36, 10.36, 17.63, 14.63, 17.63, 13.91, 16, 10.91, 7.09, 11.91, 14.91, 13, 13, 20, 18];   /* V.865 */
var CCF751 = ["FF92D050", "FF92D050", "FF92D050", "FF92D050", "FF92D050", "FFFFFF00", "FFFFFF00", "FF92D050", "FF92D050", "FF92D050", "FF92D050", "FFFFFF00", "FFFFC000", "FFFFC000", "FF92D050", "FF92D050"];   /* V.865 */
var CCK751 = { SERC: "F", BOND: "F", "124": "F", HANDLING: "G", HND: "G", "001": "H" };
var CCD751 = { "SERVICE CHARGE CUSTOMS CLEARANCE": "F", "SERVICE CHARGE CUSTOMS CLEARANCE BONDED": "F", "CUSTOMS CLEARANCE (2ND CONTAINER)": "F", "CUSTOMS CLEARANCE": "F",
  "SERVICE CHARGE HANDLING CHARGE": "G", "HANDLING CHARGES": "G", "HANDLING CHARGE": "G", "ADVANCE CUSTOMS FEE": "H", "CUSTOMS FEE": "H" };
var CCB751 = false;
function N751(v) { var x = Number(v); return isFinite(x) ? Math.round(x * 100) / 100 : 0; }
function EQ751(a, b) { return Math.abs(N751(a) - N751(b)) < 0.005; }
function Y751(x) { return x === !0 || x === 1 || /^(true|t|1)$/i.test(String(x == null ? "" : x).trim()); }
function CK751(it) {
  var c = String(it && it.code || "").trim().toUpperCase();
  if (c) return CCK751[c] || "";
  return CCD751[String(it && it.description || "").trim().replace(/\s+/g, " ").toUpperCase()] || "";
}
function FC751(d) { var b = Y751(d.cargo_bonded), z = Y751(d.cargo_fz), zz = Y751(d.cargo_fz_fz); if (zz || (b && z)) return { v: "", amb: true }; return { v: b ? "BONDED" : z ? "FREEZONE" : "", amb: false }; }
function CT751(s) { var a = String(s == null ? "" : s).split(/[\s,;\/|]+/).map(function (x) { return x.trim(); }).filter(Boolean); return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
function DT751(v) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; }
/* แถวยอดเงินต่อตู้ : คืน { rows:[{F,G,H,I,J,K}|null ...], split, other } */
function AL751(n, inv) {
  var out = [], i;
  if (!inv) { for (i = 0; i < n; i++) out.push(null); return { rows: out, split: false, other: 0 }; }
  var ln = (inv.items || []).map(function (it) { return { k: CK751(it), a: N751(it.amount), v: N751(it.vat_amount), q: it.qty, u: it.unit, p: it.unit_price }; });
  var other = ln.filter(function (x) { return !x.k; }).length;
  var sk = function (k) { var a = ln.filter(function (x) { return x.k === k; }); return a.length ? N751(a.reduce(function (s, x) { return s + x.a; }, 0)) : null; };
  var one = function () {
    var r = [{ F: sk("F"), G: sk("G"), H: sk("H"), I: N751(inv.subtotal), J: N751(inv.vat_amount), K: N751(inv.total_amount) }];
    for (i = 1; i < n; i++) r.push(null);
    return { rows: r, split: false, other: other };
  };
  if (n < 2) return one();
  var units = [];
  ln.filter(function (x) { return x.k === "F"; }).forEach(function (x) {
    var q = Number(x.q), pv = q > 0 ? N751(x.v / q) : 0;
    if (Number.isInteger(q) && q > 1 && /^CONTAINER$/i.test(String(x.u || "").trim()) && EQ751(N751(x.p) * q, x.a) && EQ751(pv * q, x.v)) { for (var k = 0; k < q; k++) units.push({ a: N751(x.p), v: pv }); }
    else units.push({ a: x.a, v: x.v });
  });
  if (units.length !== n) return one();
  var rest = ln.filter(function (x) { return x.k !== "F"; }), ra = rest.reduce(function (s, x) { return s + x.a; }, 0), rv = rest.reduce(function (s, x) { return s + x.v; }, 0);
  for (i = 0; i < n; i++) {
    var I = N751(units[i].a + (i ? 0 : ra)), Jv = N751(units[i].v + (i ? 0 : rv));
    out.push({ F: units[i].a, G: i ? null : sk("G"), H: i ? null : sk("H"), I: I, J: Jv, K: N751(I + Jv) });
  }
  var sI = 0, sJ = 0, sK = 0; out.forEach(function (r) { sI += r.I; sJ += r.J; sK += r.K; });
  if (!EQ751(sI, inv.subtotal) || !EQ751(sJ, inv.vat_amount) || !EQ751(sK, inv.total_amount)) return one();
  return { rows: out, split: true, other: other };
}
async function LD751(rows, set) {
  var mp = new Map(), done = 0;
  for (var k = 0; k < rows.length; k += 8) {
    var part = rows.slice(k, k + 8);
    var r = await Promise.all(part.map(function (w) {
      return Promise.all([RPC751("njacc_job_detail_billing", { p_id: w.id }), w.invoice_id ? RPC751("njacc_invoice_view", { p_id: w.invoice_id }) : Promise.resolve(null)]);
    }));
    part.forEach(function (w, x) {
      var d = r[x][0], inv = r[x][1];
      if (!d || typeof d !== "object") throw new Error("JOB " + (w.job_no || w.id));
      if (!("cargo_bonded" in d)) throw new Error("ฐานข้อมูลยังไม่มี Bonded (RUN-746) — ยังไม่ Export");
      if (inv && (String(inv.job_id || "") !== String(w.id) || ["DRAFT", "POSTED"].indexOf(String(inv.status || "").toUpperCase()) < 0)) inv = null;
      mp.set(String(w.id), { d: d, inv: inv });
    });
    done += part.length; set && set(done, rows.length);
  }
  return mp;
}
async function CC751(t) {
  if (CCB751) return; CCB751 = true;
  try {
    var e = N("CALCOMP"), all, mp;
    try {
      all = await O(t, e.set); if (!all) return;
      var seen = new Set();
      all = all.filter(function (w) { if (!w || !w.id || seen.has(String(w.id))) return false; seen.add(String(w.id)); return /^\s*CAL\s*-?\s*COMP\b/i.test(String(w.company_invoice || "")); });
      if (!all.length) { p("ไม่มี JOB ของ CAL-COMP ตามตัวกรองปัจจุบัน", "err"); return; }
      mp = await LD751(all, e.set);
    } finally { e.close(); }
    var X = await Z(), wb = new X.Workbook(); wb.creator = "Billing System"; wb.created = new Date();
    var ws = wb.addWorksheet("BOND"), F0 = "Aptos Display", bd = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } };
    var hr = ws.getRow(1); hr.height = 26;
    CCH751.forEach(function (h, i) { var c = hr.getCell(i + 1); c.value = h; c.font = { name: F0, size: 10, bold: true, color: { argb: "FF000000" } }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: CCF751[i] } }; c.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; c.border = bd; });
    var out = [], amb = 0, oth = 0, nos = 0, invJobs = 0, sum = { I: 0, J: 0, K: 0 }, inv0 = { I: 0, J: 0, K: 0 };
    all.forEach(function (w) {
      var x = mp.get(String(w.id)), d = x.d, inv = x.inv, f = FC751(d), ct = CT751(d.container_no), n = Math.max(1, ct.length), al = AL751(n, inv);
      if (f.amb) amb++; oth += al.other; if (inv) { invJobs++; inv0.I += N751(inv.subtotal); inv0.J += N751(inv.vat_amount); inv0.K += N751(inv.total_amount); if (n > 1 && !al.split) nos++; }
      for (var i = 0; i < n; i++) {
        var a = al.rows[i];
        if (a) { sum.I += a.I; sum.J += a.J; sum.K += a.K; }
        var hb865 = String((d && d.house_bl_no != null ? d.house_bl_no : w.house_bl_no == null ? "" : w.house_bl_no) || "").trim();   /* V.865 : ข้อมูลจริงของงานนั้น (ล่าสุดจาก njacc_job_detail_billing) */
        var jb865 = String((d && d.job_no != null ? d.job_no : w.job_no == null ? "" : w.job_no) || "").trim();
        out.push([out.length + 1, DT751(d.release_date), f.v, String(d.booking_no == null ? "" : d.booking_no).trim(), ct[i] || "", a ? a.F : null, a ? a.G : null, a ? a.H : null, a ? a.I : null, a ? a.J : null, a ? a.K : null, inv ? RV748(inv.invoice_no) : "", "", "", hb865 || "-", jb865 || "-"]);
      }
    });
    if (!EQ751(sum.I, inv0.I) || !EQ751(sum.J, inv0.J) || !EQ751(sum.K, inv0.K)) { p("❌ Export CALCOMP Failed : ยอดรวมไม่ตรง INVOICE — ไม่ดาวน์โหลดไฟล์", "err"); return; }
    var NF = "#,##0.00;\\(#,##0.00\\)", wd = CCW751.slice();
    out.forEach(function (v, k) {
      var r = ws.getRow(2 + k);
      for (var j = 0; j < 16; j++) {   /* V.865 : 14 คอลัมน์เดิม + House B/L No. / JOB NJ */
        var c = r.getCell(j + 1), val = v[j];
        if (val !== null && val !== "") c.value = val;
        c.font = { name: F0, size: 10, color: { argb: "FF000000" } }; c.alignment = { horizontal: "center", vertical: "middle" }; c.border = bd;
        if (j === 1) c.numFmt = "dd/mm/yyyy"; else if (j === 3 || j === 4 || j === 11 || j === 14 || j === 15) c.numFmt = "@";   /* V.865 */ else if (j >= 5 && j <= 10) c.numFmt = NF;
        var len = val == null ? 0 : j === 1 ? 10 : j >= 5 && j <= 10 ? (typeof val === "number" ? val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).length : 0) : String(val).length;
        wd[j] = Math.max(wd[j], Math.min(45, len + 3));
      }
    });
    wd.forEach(function (x, i) { ws.getColumn(i + 1).width = x; });
    if (Math.max((ws.rowCount || 0) - 1, 0) !== out.length) { p("❌ Export CALCOMP Failed : Row Count Validation — ไม่ดาวน์โหลดไฟล์", "err"); return; }
    var buf = await wb.xlsx.writeBuffer(), dn = new Date(), ds = dn.getFullYear() + "-" + String(dn.getMonth() + 1).padStart(2, "0") + "-" + String(dn.getDate()).padStart(2, "0");
    H(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), "CALCOMP_" + ds + ".xlsx");
    var msg = "ส่งออก CALCOMP " + all.length + " JOB · " + out.length + " แถว";
    if (all.length - invJobs) msg += " · ไม่มี INVOICE " + (all.length - invJobs) + " JOB (ยอดว่าง)";
    if (amb) msg += " · Factory ว่าง " + amb + " JOB (เลือก Bonded+FZ / FZ+FZ)";
    if (nos) msg += " · ไม่แยกยอดตามตู้ " + nos + " JOB (ยอดอยู่ตู้แรก)";
    if (oth) msg += " · รายการอื่น " + oth + " รายการ (รวมใน Total)";
    p(msg, amb || nos ? "warn" : "ok");
  } catch (er) { p("Export CALCOMP ไม่สำเร็จ : " + String(er && er.message || er || ""), "err"); }
  finally { CCB751 = false; }
}

/* ═══ V.770 · DOCUMENT → SERVICE : Export Excel (SNX488) — 4 คอลัมน์ใหม่ต่อจาก แผนก (DEPARTMENT)
   เบอร์ตู้ (Container No.) = njacc_jobs.container_no (ฟิลด์ "เบอร์ตู้ (Container No.)" ของ DOCUMENT · RUN-770 njacc_export_charges)
   Booking No. = booking_no · วันส่งมอบ = delivery_date (วันที่ Excel dd/mm/yyyy) · หมายเหตุ = note (ข้อความเต็ม · Wrap Text) · ไม่มีข้อมูล = ว่าง
   เบอร์ตู้หลายหมายเลข = เซลล์เดียว คั่น ", " (แยกที่บรรทัดใหม่ / , / ; · ช่องว่าง / "/" แยกเฉพาะเมื่อทุกส่วนเป็นรูปแบบเบอร์ตู้ เช่น CAAU6323653 · "ZGXU 6376458" = 1 ตู้ · ไม่แก้ตัวอักษร)
   Booking No. / เบอร์ตู้ = ข้อความ (@) คงเลขศูนย์ด้านหน้า · Export เมนูอื่น / หน้าตารางเว็บ เดิม ═══ */
function CN770(v) {
  let raw = v == null ? "" : String(v), out = [];
  raw.split(/[\r\n,;]+/).map((x) => x.trim()).filter(Boolean).forEach((pt) => {
    let tk = pt.split(/[\s/]+/).filter(Boolean), mg = [];
    for (let i = 0; i < tk.length; i++) /^[A-Z]{4}$/i.test(tk[i]) && i + 1 < tk.length && /^\d{6,7}(?:-?\d)?$/.test(tk[i + 1]) ? (mg.push(tk[i] + tk[i + 1]), i++) : mg.push(tk[i]);
    mg.length > 1 && mg.every((t) => /^[A-Z]{4}\d{6,7}(?:-?\d)?$/i.test(t)) ? mg.forEach((t) => out.push(t)) : out.push(pt.replace(/\s+/g, " "));
  });
  return out.join(", ");
}
function NT770(v) { return v == null ? "" : String(v).replace(/\r\n?/g, "\n").trim(); }
/* ═══ V.785 · ACCOUNTING → SERVICE : ปุ่ม "Excel Ser" — Export Excel SER (BKKOI SER / LCHOI SER) จากข้อมูลจริง (อ่านอย่างเดียว · ไม่เขียนฐานข้อมูล · ไม่เปลี่ยนสถานะ)
   รูปแบบไฟล์ = แม่แบบต้นฉบับ (FastReport : Sheet Page1 · A–R · แถว M/C/O · HDR / INV · สี / ฟอนต์ Tahoma 8 / เส้น / ความกว้าง / ความสูงแถว / Merge H:N / #,##0.00 / แบ่งหน้าทุก Voucher)
   ส่วนคงที่ของไฟล์ (styles / workbook / rels / docProps / Content_Types) คัดลอกจากแม่แบบตรงตัว · sheet1.xml / sharedStrings.xml สร้างตามโครงเดิมทุกตัวอักษร (ตรวจแล้ว : สร้าง BKKOI SER / LCHOI SER ต้นฉบับซ้ำได้ตรงทุก Byte)
   ข้อมูล : ผลค้นหาปัจจุบันของ ACCOUNTING → SERVICE (njacc_export_charges เดิม) → เฉพาะ INVOICE ที่ POST แล้ว + ลูกค้า SCHENKER → รายการจาก njacc_invoice_view เดิม
     HDR : D = Invoice No. · E = วันที่ Invoice (DD.MM.YYYY) · G = Σ Net Amount · I = VAT % · J = Σ VAT · H = G + J − Σ WHT (ตรวจตรงกับยอด INVOICE จริงก่อน Export)
     INV : B = Customer Job No. ของ JOB · C = ARC · D = ว่าง · E = Amount รายการ · F = W3 (เฉพาะรายการ VAT + WHT 3%) · G = SERI/SERC/SERE → ICP · 128 → ECP · อื่น ๆ → HNDD · H = รายละเอียด
     สาขา : Customer Job No. ขึ้นต้น BKKOI → SJCBKK / THBKKDPEXS0001 · LCHOI → SJCLCB / THLCHDPEXS0001 · อื่น ๆ / ว่าง = แจ้งข้อผิดพลาด ไม่ Export JOB นั้น · พบทั้ง 2 สาขา = 2 ไฟล์
     ค่าอื่นตามแม่แบบ : SAP 503579 · THB · THNJ0001 · I · OE · W3 ═══ */
var SERP785 = {"[Content_Types].xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Override PartName=\"/xl/theme/theme1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.theme+xml\" /><Override PartName=\"/xl/styles.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\" /><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\" /><Default Extension=\"xml\" ContentType=\"application/xml\" /><Default Extension=\"png\" ContentType=\"image/png\"/><Override PartName=\"/xl/workbook.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\" /><Override PartName=\"/docProps/app.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\" /><Override PartName=\"/xl/worksheets/sheet1.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"  /><Override PartName=\"/xl/drawings/drawing1.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.drawing+xml\" /><Override PartName=\"/xl/sharedStrings.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml\" /><Override PartName=\"/docProps/core.xml\"  ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\" /></Types>", "_rels/.rels": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">\r\n<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\"  Target=\"docProps/app.xml\"  />\r\n<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\"  Target=\"docProps/core.xml\"  />\r\n<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\"  Target=\"xl/workbook.xml\"  />\r\n</Relationships>\r\n", "docProps/app.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\" xmlns:vt=\"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes\">\r\n<DocSecurity>0</DocSecurity>\r\n<ScaleCrop>false</ScaleCrop>\r\n<HeadingPairs>\r\n<vt:vector size=\"2\" baseType=\"variant\">\r\n<vt:variant>\r\n<vt:lpstr>Worksheets</vt:lpstr>\r\n</vt:variant>\r\n<vt:variant>\r\n<vt:i4>2</vt:i4>\r\n</vt:variant>\r\n</vt:vector>\r\n</HeadingPairs>\r\n<TitlesOfParts>\r\n<vt:vector size=\"1\" baseType=\"lpstr\">\r\n<vt:lpstr>\u041b\u0438\u0441\u04421</vt:lpstr>\r\n</vt:vector>\r\n</TitlesOfParts>\r\n<LinksUpToDate>false</LinksUpToDate>\r\n<SharedDoc>false</SharedDoc>\r\n<HyperlinksChanged>false</HyperlinksChanged>\r\n<AppVersion>12.0000</AppVersion>\r\n</Properties>\r\n", "docProps/core.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:dcmitype=\"http://purl.org/dc/dcmitype/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">\r\n<dc:title>form_BillingDB</dc:title>\r\n<dc:creator>FastReport.NET</dc:creator>\r\n</cp:coreProperties>\r\n", "xl/_rels/workbook.xml.rels": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">\r\n<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\"  Target=\"styles.xml\"  />\r\n<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme\"  Target=\"theme/theme1.xml\"  />\r\n<Relationship Id=\"rId21\"  Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\"  Target=\"worksheets/sheet1.xml\"  />\r\n<Relationship Id=\"rId6\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings\"  Target=\"sharedStrings.xml\"  />\r\n</Relationships>\r\n", "xl/workbook.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">\r\n<fileVersion appName=\"xl\" lastEdited=\"4\" lowestEdited=\"4\" rupBuild=\"4505\" />\r\n<workbookPr defaultThemeVersion=\"124226\" />\r\n<bookViews>\r\n<workbookView xWindow=\"0\" yWindow=\"0\" windowWidth=\"8610\" windowHeight=\"6225\" />\r\n</bookViews>\r\n<sheets>\r\n<sheet name=\"Page1\"  sheetId=\"1\"  r:id=\"rId21\"  />\r\n</sheets>\r\n<calcPr calcId=\"124519\" />\r\n</workbook>\r\n", "xl/styles.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\">\r\n<numFmts count=\"1\">\r\n<numFmt numFmtId=\"165\" formatCode=\"#,##0.00;-#,##0.00\" />\r\n</numFmts>\r\n<fonts count=\"5\">\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><b/><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n</fonts>\r\n<fills count=\"7\">\r\n<fill><patternFill patternType=\"none\"/></fill>\r\n<fill><patternFill patternType=\"gray125\"/></fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"FFF0F0F0\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n</fills>\r\n\r\n<borders count=\"5\">\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FFFF0000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FFFF0000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FFFF0000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FFFF0000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n</borders>\r\n\r\n<cellStyleXfs count=\"1\">\r\n<xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" />\r\n</cellStyleXfs>\r\n<cellXfs count=\"5\">\r\n<xf numFmtId=\"0\"\r\nfontId=\"0\" \r\nfillId=\"2\" borderId=\"0\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"left\" vertical=\"top\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"1\" \r\nfillId=\"3\" borderId=\"1\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"2\" \r\nfillId=\"4\" borderId=\"2\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"3\" \r\nfillId=\"5\" borderId=\"3\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"165\"\r\nfontId=\"4\" \r\nfillId=\"6\" borderId=\"4\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n</cellXfs>\r\n<cellStyles count=\"1\">\r\n<cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\" />\r\n</cellStyles>\r\n<dxfs count=\"0\" />\r\n<tableStyles count=\"0\" defaultTableStyle=\"TableStyleMedium9\" defaultPivotStyle=\"PivotStyleLight16\" />\r\n</styleSheet>\r\n", "__sheet_head": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">\r\n", "__sheet_mid": "\r\n<sheetViews><sheetView tabSelected=\"1\" workbookViewId=\"0\" /></sheetViews>\r\n<sheetFormatPr defaultRowHeight=\"15\" />\r\n<cols><col min=\"1\" max=\"1\" width=\"13.5\" customWidth=\"1\" /><col min=\"2\" max=\"2\" width=\"15\" customWidth=\"1\" /><col min=\"3\" max=\"3\" width=\"15\" customWidth=\"1\" /><col min=\"4\" max=\"4\" width=\"19.5\" customWidth=\"1\" /><col min=\"5\" max=\"5\" width=\"15\" customWidth=\"1\" /><col min=\"6\" max=\"6\" width=\"12\" customWidth=\"1\" /><col min=\"7\" max=\"7\" width=\"18\" customWidth=\"1\" /><col min=\"8\" max=\"8\" width=\"15\" customWidth=\"1\" /><col min=\"9\" max=\"9\" width=\"12\" customWidth=\"1\" /><col min=\"10\" max=\"10\" width=\"12\" customWidth=\"1\" /><col min=\"11\" max=\"11\" width=\"12\" customWidth=\"1\" /><col min=\"12\" max=\"12\" width=\"12\" customWidth=\"1\" /><col min=\"13\" max=\"13\" width=\"16.5\" customWidth=\"1\" /><col min=\"14\" max=\"14\" width=\"18\" customWidth=\"1\" /><col min=\"15\" max=\"15\" width=\"13.5\" customWidth=\"1\" /><col min=\"16\" max=\"16\" width=\"15\" customWidth=\"1\" /><col min=\"17\" max=\"17\" width=\"18\" customWidth=\"1\" /><col min=\"18\" max=\"18\" width=\"15\" customWidth=\"1\" /></cols>\r\n<sheetData>"};
var SERH785 = ["RECORD ID", "SCHENKER BRANCH CODE", "SAP ACCOUNT NO.", "VOUCHER NO.\n(เลขที่อินวอยซ์)", "VOUCHER DATE\n(วันที่อินวอยซ์)", "VOUCHER \nCURRENCY", "TOTAL NET AMOUNT VOUCHER (ยอดรวมใบแจ้งหนี้ไม่รวมภาษี) ", "TOTAL AMOUNT VOUCHER", "TAX PERCENTAGE", "TAX AMOUNT\n(ยอดภาษี)", "ADDRESS ID", "ODM LINK", "INVOICE REF NO.", "TANGO PARTNER \nID", "VOUCHER \nTYPE", "TRANSPORT \nMODE & DIRECTION", "TANGO RECEIVING \nDEPARTMENT ID", "TAX CODE"];
var SERI785 = ["RECORD ID", "SHIPMENT REFERENCE NO.\n(เลขจ๊อบ)", "REFERENCE \nTYPE", "PROCARS CHARGE CODE", "NET AMOUNT\n(จำนวนเงิน ไม่รวมภาษีมูลค่าเพิ่ม)", "TAX CODE\n(รหัสภาษี)", "GLOBAL CHARGE \nCODE (รหัสค่าใช้จ่าย)", "Remark (หมายเหตุ)"];
var SERM785 = ["M", "C", "O", "M", "M", "M", "M", "C", "O", "C", "O", "O", "O", "M", "O", "M", "C", "O"], SERN785 = ["M", "M", "M", "O", "M", "M", "M", "O"];
var SERB785 = { BKKOI: { b: "SJCBKK", q: "THBKKDPEXS0001" }, LCHOI: { b: "SJCLCB", q: "THLCHDPEXS0001" } };
var SERC785 = "ABCDEFGHIJKLMNOPQR".split("");
function SERX785(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;"); }
/* vouchers : [{ no, date, G, H, I, J (ข้อความตามแม่แบบ), lines : [{ ref, amt (ตัวเลข), g, rem }] }] · br : SERB785[x] → { sheet, sst } */
function SERW785(vouchers, br) {
  var ss = [], si = new Map(), S = function (v) { v = String(v == null ? "" : v); if (!si.has(v)) { si.set(v, ss.length); ss.push(v); } return si.get(v); };
  var rows = [], merges = [], brks = [], r = 0;
  var cs = function (c, n, st, v) { return '<c r="' + c + n + '" s="' + st + '" t="s"><v>' + S(v) + "</v></c>"; }, ce = function (c, n, st) { return '<c r="' + c + n + '" s="' + st + '"  />'; };
  var row = function (n, ht, cells) { rows.push('<row r="' + n + '" ht="' + ht + '" customHeight="1">' + cells + "</row>"); };
  var mid = function (n, st, vals) { return SERC785.map(function (c, i) { return i < 8 ? cs(c, n, st, vals[i]) : i < 14 ? ce(c, n, st) : cs(c, n, st, ""); }).join(""); };
  vouchers.forEach(function (v) {
    r++; row(r, "27.47", SERC785.map(function (c, i) { return cs(c, r, 1, SERH785[i]); }).join(""));
    r++; row(r, "13.74", SERC785.map(function (c, i) { return cs(c, r, 2, SERM785[i]); }).join(""));
    r++; var hv = ["HDR", br.b, "503579", v.no, v.date, "THB", v.G, v.H, v.I, v.J, "", "", "", "THNJ0001", "I", "OE", br.q, "W3"];
    row(r, "13.74", SERC785.map(function (c, i) { return cs(c, r, 3, hv[i]); }).join(""));
    r++; row(r, "27.47", mid(r, 1, SERI785)); merges.push("H" + r + ":N" + r);
    r++; row(r, "13.74", mid(r, 2, SERN785)); merges.push("H" + r + ":N" + r);
    v.lines.forEach(function (l) {
      r++; var n = r;
      row(n, "13.74", SERC785.map(function (c, i) { return i === 4 ? '<c r="E' + n + '" s="4"><v>' + Number(l.amt).toFixed(2) + "</v></c>" : i < 8 ? cs(c, n, 3, ["INV", l.ref, "ARC", "", "", "W3", l.g, l.rem][i]) : i < 14 ? ce(c, n, 3) : cs(c, n, 3, ""); }).join(""));
      merges.push("H" + n + ":N" + n);
    });
    brks.push(r);
  });
  var NL = "\r\n";   /* แม่แบบใช้ CRLF (ยกเว้นหลัง </sheetData>) */
  var sheet = SERP785.__sheet_head + '<dimension ref="A1:R' + (r + 1) + '" />' + SERP785.__sheet_mid + NL + rows.join(NL) + NL + "</sheetData>\n" +
    '<mergeCells count="' + merges.length + '">' + merges.map(function (m) { return '<mergeCell ref=' + NL + '"' + m + '"/>'; }).join("") + "</mergeCells>" +
    '<pageMargins left="0.39" right="0.39" top="0.39" bottom="0.39" header="0" footer="0" />' + NL + '<pageSetup paperSize="9"  orientation="landscape"  horizontalDpi="300"  verticalDpi="300"  />' + NL +
    '<rowBreaks count="' + (brks.length - 1) + '" manualBreakCount="' + (brks.length - 1) + '">' + brks.map(function (b) { return '<brk id="' + b + '" max="16383" man="1"/>' + NL; }).join("") + "</rowBreaks>" + NL + "</worksheet>";
  var sst = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + NL + '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="' + ss.length + '" uniqueCount="' + ss.length + '">' + NL +
    ss.map(function (t) { return "<si><t" + (/^\s|\s$/.test(t) && !/\n$/.test(t) ? ' xml:space="preserve"' : "") + ">" + SERX785(t) + "</t></si>"; }).join("") + NL + "</sst>" + NL;
  return { sheet: sheet, sst: sst };
}
/* SER785(t) : ปุ่ม Excel Ser (ACCOUNTING → SERVICE) — ข้อมูลชุดเดียวกับ EXPORT EXCEL เดิม (ตัวกรอง / การค้นหาปัจจุบัน ผ่าน O())
   ขอบเขต : INVOICE ที่ POST แล้ว · charge SERVICE · ลูกค้า SCHENKER เท่านั้น (DRAFT / VOID / ลูกค้าอื่น = ข้าม)
   ข้อมูลจริงต่อ INVOICE จาก njacc_invoice_view (อ่านอย่างเดียว) :
     HDR  D = invoice_no · E = invoice_date (DD.MM.YYYY) · G = Σ amount รายการ · I = VAT % ของรายการ · J = Σ vat_amount · H = G + J − Σ wht_amount
     INV  B = Customer Job No. ของ JOB (ค่าจริง ทุกแถวของ JOB) · E = amount · G = SERI/SERC/SERE → ICP · 128 → ECP · อื่น ๆ → HNDD · H = description
          C = ARC · D = ว่าง · F = W3 (ตามแม่แบบ)
   สาขา = ตัวหน้าเลข Customer Job No. : BKKOI → BKKOI SER · LCHOI → LCHOI SER · อื่น ๆ = Error
   ข้อมูลไม่ครบ / เงื่อนไขภาษีไม่ตรงแม่แบบ (VAT % ต่างกัน / VAT 0 / WHT ≠ 3%) / ยอดรวมรายการไม่ตรงหัว INVOICE = แจ้ง Error และไม่ Export INVOICE นั้น (ไม่ใส่ค่าปลอม) */
var SERB_785 = false;
function SERN785n(v) { var x = Number(v); return isFinite(x) ? x : NaN; }
function SERS785(v) { return Math.round(SERN785n(v) * 100); }   /* สตางค์ */
function SERV785(c) { return String(Math.round(c) / 100); }      /* ข้อความแบบแม่แบบ : 380 / 395.2 / 26.6 */
function SERD785(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d == null ? "" : d)); return m ? m[3] + "." + m[2] + "." + m[1] : ""; }
function SERG785(code) { var c = String(code == null ? "" : code).trim().toUpperCase(); return c === "SERI" || c === "SERC" || c === "SERE" ? "ICP\n" : c === "128" ? "ECP\n" : "HNDD\n"; }
function SERE785(t, rows) {
  var b = document.createElement("div");
  b.innerHTML = '<div style="max-height:60vh;overflow:auto;font-size:13px;line-height:1.5">' + rows.map(function (r) { return "<div>• " + SERX785(r) + "</div>"; }).join("") + "</div>";
  L({ title: t, body: b });
}
/* ═══ V.1009 · Excel Ser / Excel Adv : เงื่อนไขชื่อลูกค้าของแบบฟอร์ม SCHENKER เดิม
   SCHENKER เปลี่ยนชื่อเป็น DSV → DSV ทุกบริษัท / ทุกสาขา (DSV เป็นคำของชื่อ · ไม่จับ DSV ที่เป็นส่วนของคำอื่น) + ข้อมูลเก่าชื่อ SCHENKER
   แก้เฉพาะเงื่อนไขชื่อ 4 จุด (SER785 / ADV786 : w.customer_name + v.customer.name) · แบบฟอร์ม / สูตร / การดึงข้อมูล / Checkbox เดิมไม่เปลี่ยน ═══ */
/* ═══ V.1016 · Excel Ser / Excel Adv : DSV 3 บริษัท — ยกเลิกข้อจำกัด Customer Job No. ทั้งหมด (ไม่บังคับ BKKOI / LCHOI · ว่าง / N/A / - ส่งออกได้ · ไม่ตัดรายการเพราะระบุสาขาไม่ได้)
   ลูกค้า = MASTER ลูกค้าของ INVOICE จริง (njacc_invoice_view → customer : tax_id + branch_code + ชื่อ) :
     DSV AIR & SEA LTD. 0105530026922 · DSV CONTRACT LOGISTICS (THAILAND) LTD. 0105517008975 · DSV ROAD LTD. 0105569086071 — สาขา 00000 และชื่อเป็น DSV
     (ชื่อ SCHENKER เดิมที่ใช้เลขภาษีเดียวกัน / สาขาอื่น / ลูกค้าอื่น = เงื่อนไขเดิมทุกข้อ)
   รหัสสาขา : BKKOI / LCHOI = Mapping เดิม (SERB785) · รูปแบบอื่นไม่มี Mapping ในระบบ = เว้นว่าง SCHENKER BRANCH CODE + TANGO RECEIVING DEPARTMENT ID (ไม่เดา · ไม่ใช้สาขาภาษี 00000) → ไฟล์ "DSV SER / DSV ADV"
   SHIPMENT REFERENCE NO. = Customer Job No. จริงของ JOB (ข้อความ · คงเลขศูนย์นำหน้า) · ไม่มี = ว่าง · แบบฟอร์ม / สูตร / VAT / WHT เดิมไม่เปลี่ยน ═══ */
var TX1016 = { "0105530026922": 1, "0105517008975": 1, "0105569086071": 1 }, BR1016 = { b: "", q: "" };
function DSV1016(c) {
  if (!c || typeof c !== "object") return false;
  var tx = String(c.tax_id == null ? "" : c.tax_id).replace(/[^0-9]/g, ""), br = String(c.branch_code == null ? "" : c.branch_code).replace(/[^0-9]/g, ""), nm = String(c.name == null ? "" : c.name).normalize("NFKC").toUpperCase();
  return TX1016[tx] === 1 && br === "00000" && /(^|[^A-Z0-9])DSV(?=$|[^A-Z0-9])/.test(nm);
}
function FN1016(b) { return b === "OTHER" ? "DSV" : b; }
function DSV1009(n) { var v = String(n == null ? "" : n).normalize("NFKC").replace(/\s+/g, " ").trim().toUpperCase(); return /SCHENKER/.test(v) || /(^|[^A-Z0-9])DSV(?=$|[^A-Z0-9])/.test(v); }
async function SER785(t) {
  if (SERB_785) return; SERB_785 = true;
  try {
    var e = N("Excel Ser"), all, invs = [], errs = [], std1008 = [], pk1008 = PK1008();
    try {
      all = await O(t, e.set); if (!all) return;
      /* V.1008 : ติ๊กเลือก = เฉพาะ JOB ที่ติ๊ก (ตรวจ invoice_id กันซ้ำ) · ไม่ติ๊ก = ผลค้นหา / ตัวกรองปัจจุบันเดิม */
      if (pk1008.size) {
        var hit1008 = new Set(); all = all.filter(function (w) { var ok = w && pk1008.has(String(w.id)); ok && hit1008.add(String(w.id)); return ok; });
        pk1008.forEach(function (jn, k1) { hit1008.has(k1) || errs.push("JOB " + (jn || k1) + " : ไม่อยู่ในผลค้นหา / ตัวกรองปัจจุบัน"); });
      }
      var seen = new Set();
      all.forEach(function (w) {
        if (!w) return;
        var tg1008 = "JOB " + (w.job_no || "-") + (w.invoice_no ? " · INVOICE " + w.invoice_no : "") + " : ";
        if (!w.invoice_id) { pk1008.size && errs.push(tg1008 + "ยังไม่มี INVOICE"); return; }
        if (seen.has(String(w.invoice_id))) return;
        if (String(w.invoice_status || "").toUpperCase() !== "POSTED") { pk1008.size && errs.push(tg1008 + "INVOICE ยังไม่ POST (" + (w.invoice_status || "-") + ")"); return; }
        seen.add(String(w.invoice_id));
        /* V.1009 : DSV ทุกบริษัท (SCHENKER เปลี่ยนชื่อเป็น DSV) + ชื่อ SCHENKER เดิม = แบบฟอร์ม SER เดิม (BKKOI / LCHOI) 100% · ลูกค้าอื่น = ไฟล์ SERVICE มาตรฐานเดิม (ไม่ใช้รหัสสาขา SAP / ค่าคงที่ SCHENKER) */
        DSV1009(w.customer_name) ? invs.push(w) : std1008.push(w);
      });
      if (!invs.length && !std1008.length) {
        p(errs.length ? "❌ Excel Ser : ไม่มี INVOICE ที่ส่งออกได้ — พบ Error " + errs.length + " รายการ" : "ไม่มี INVOICE ที่ POST แล้วตามรายการที่เลือก / ตัวกรองปัจจุบัน", "err");
        errs.length && SERE785("Excel Ser — รายการที่ไม่ได้ Export (" + errs.length + ")", errs); return;
      }
      var done = 0, got = [], sv1008 = [], all1008 = invs.concat(std1008);
      for (var k = 0; k < all1008.length; k += 8) {
        var part = all1008.slice(k, k + 8);
        var r = await Promise.all(part.map(function (w) { return RPC751("njacc_invoice_view", { p_id: w.invoice_id }); }));
        part.forEach(function (w, x) { (invs.indexOf(w) >= 0 ? got : sv1008).push({ w: w, v: r[x] }); });
        done += part.length; e.set(done, all1008.length);
      }
    } finally { e.close(); }
    var grp = { BKKOI: [], LCHOI: [], OTHER: [] };
    got.forEach(function (g) {
      var v = g.v, w = g.w, no = String(v && v.invoice_no || w.invoice_no || "").trim(), jb = v && v.job || {}, jn = String(jb.job_no || w.job_no || "").trim();
      var tag = "INVOICE " + (no || "-") + (jn ? " · JOB " + jn : "") + " : ";
      if (!v || typeof v !== "object") { errs.push(tag + "อ่านข้อมูล INVOICE ไม่ได้"); return; }
      if (String(v.status || "").toUpperCase() !== "POSTED" || String(v.charge_type || "").toUpperCase() !== "SERVICE" || !DSV1009(v.customer && v.customer.name)) return;
      if (!no) { errs.push(tag + "ไม่มีเลขที่ INVOICE"); return; }
      var dt = SERD785(v.invoice_date); if (!dt) { errs.push(tag + "ไม่มีวันที่ INVOICE"); return; }
      var ref = String(jb.customer_job_no == null ? "" : jb.customer_job_no).trim();
      var d16 = DSV1016(v.customer);   /* V.1016 : DSV 3 บริษัท — ไม่ใช้ Customer Job No. เป็นเงื่อนไขตัดรายการ */
      if (!d16 && (!ref || /^(N\/?A|-+)$/i.test(ref))) { errs.push(tag + "ไม่มี Customer Job No. (" + (ref || "ว่าง") + ") — ไม่ Export JOB นี้"); return; }
      var bk = /^BKKOI/i.test(ref) ? "BKKOI" : /^LCHOI/i.test(ref) ? "LCHOI" : d16 ? "OTHER" : "";
      if (!bk) { errs.push(tag + "Customer Job No. \"" + ref + "\" ไม่ขึ้นต้นด้วย BKKOI หรือ LCHOI — ระบุสาขาไม่ได้"); return; }
      var it = Array.isArray(v.items) ? v.items.slice() : [];
      if (!it.length) { errs.push(tag + "ไม่มีรายการค่าใช้จ่าย"); return; }
      it.sort(function (a, b) { return (Number(a.line_no) || 0) - (Number(b.line_no) || 0); });
      var sa = 0, sv = 0, sw = 0, vr = null, bad = "";
      it.forEach(function (x) {
        if (bad) return;
        var a = SERN785n(x.amount), vp = SERN785n(x.vat_rate), wp = SERN785n(x.wht_rate), va = SERN785n(x.vat_amount), wa = SERN785n(x.wht_amount);
        if ([a, vp, wp, va, wa].some(function (q) { return isNaN(q) || x.amount == null; })) { bad = "รายการ " + (x.line_no || "?") + " ยอดเงิน / ภาษีไม่ครบ"; return; }
        if (!(vp > 0) || wp !== 3) { bad = "รายการ \"" + String(x.description || x.code || x.line_no || "") + "\" VAT " + vp + "% / WHT " + wp + "% ไม่ตรงเงื่อนไขภาษีของแบบฟอร์ม SER (VAT + W3)"; return; }
        if (vr !== null && vr !== vp) { bad = "รายการมี VAT % ต่างกัน (" + vr + "% / " + vp + "%)"; return; }
        vr = vp; sa += SERS785(a); sv += SERS785(va); sw += SERS785(wa);
      });
      if (bad) { errs.push(tag + bad); return; }
      if (sa !== SERS785(v.subtotal) || sv !== SERS785(v.vat_amount) || sw !== SERS785(v.wht_amount)) { errs.push(tag + "ยอดรวมรายการไม่ตรงยอด INVOICE (Net / VAT / WHT)"); return; }
      grp[bk].push({ no: no, date: dt, G: SERV785(sa), I: String(vr), J: SERV785(sv), H: SERV785(sa + sv - sw),
        lines: it.map(function (x) { return { ref: ref, amt: SERN785n(x.amount), g: SERG785(x.code), rem: String(x.description == null ? "" : x.description) }; }) });
    });
    var JZ = null, dn = new Date(), ds = dn.getFullYear() + "-" + String(dn.getMonth() + 1).padStart(2, "0") + "-" + String(dn.getDate()).padStart(2, "0"), files = [];
    for (var b of ["BKKOI", "LCHOI", "OTHER"]) {
      var vs = grp[b]; if (!vs.length) continue;
      vs.sort(function (x, y) { return x.no < y.no ? -1 : x.no > y.no ? 1 : 0; });
      JZ = JZ || await G();
      var o = SERW785(vs, SERB785[b] || BR1016), z = new JZ();
      Object.keys(SERP785).forEach(function (n) { if (n.indexOf("__") !== 0) z.file(n, SERP785[n]); });
      z.file("xl/worksheets/sheet1.xml", o.sheet); z.file("xl/sharedStrings.xml", o.sst);
      var blob = await z.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      H(blob, FN1016(b) + " SER (" + ds + ").xlsx");
      files.push(FN1016(b) + " SER " + vs.length + " Voucher · " + vs.reduce(function (q, v) { return q + v.lines.length; }, 0) + " รายการ");
    }
    var std = await ST1008(t, sv1008, errs, all);   /* V.1008 */
    std.forEach(function (x) { files.push("ไฟล์ SERVICE มาตรฐาน (ไม่มีแบบฟอร์ม SER เฉพาะของลูกค้านี้) : " + x.cust + " " + x.n + " INVOICE · " + x.r + " JOB"); });
    if (files.length) p("ส่งออก Excel Ser : " + files.join(" | ") + (errs.length ? " · ข้าม " + errs.length + " INVOICE (ดูรายการ Error)" : ""), errs.length ? "warn" : "ok");
    else p("❌ Excel Ser : ไม่มี INVOICE ที่ส่งออกได้" + (errs.length ? " — พบ Error " + errs.length + " รายการ" : ""), "err");
    if (errs.length) SERE785("Excel Ser — รายการที่ไม่ได้ Export (" + errs.length + ")", errs);
  } catch (er) { p("Excel Ser ไม่สำเร็จ : " + String(er && er.message || er || ""), "err"); }
  finally { SERB_785 = false; }
}
/* ═══ V.1008 · ACCOUNTING → SERVICE → Excel Ser : ลูกค้าอื่นที่ไม่ใช่ SCHENKER
   PK1008 = JOB ที่ติ๊กในตารางหลัก (ชุดเดียวกับ "เลือกแล้ว N รายการ") · ST1008 = ไฟล์ SERVICE มาตรฐานเดิม (XS861 ชุดเดียวกับ Export Excel · คอลัมน์ตามตาราง) แยกไฟล์ต่อลูกค้า
   ตรวจซ้ำจาก njacc_invoice_view : POSTED + SERVICE เท่านั้น (DRAFT / VOID / CANCEL ไม่ส่งออก) · อ่านอย่างเดียว · แบบฟอร์ม SER / Excel Adv / Export Excel เดิมไม่เปลี่ยน ═══ */
function PK1008() { var m = new Map(); try { document.querySelectorAll("#ch-tbody input[data-cb]:checked").forEach(function (c) { c.dataset.id && m.set(String(c.dataset.id), c.dataset.job || ""); }); } catch (x) {} return m; }
async function ST1008(t, list, errs, all) {
  var ok = [], out = [];
  list.forEach(function (g) {
    var v = g.v, w = g.w, tag = "INVOICE " + (w.invoice_no || "-") + (w.job_no ? " · JOB " + w.job_no : "") + " : ";
    if (!v || typeof v !== "object") { errs.push(tag + "อ่านข้อมูล INVOICE ไม่ได้"); return; }
    var st = String(v.status || "").toUpperCase(), ct = String(v.charge_type || "").toUpperCase();
    if (st !== "POSTED") { errs.push(tag + "สถานะ INVOICE " + (st || "-") + " — ไม่ส่งออก"); return; }
    if (ct !== "SERVICE") { errs.push(tag + "ไม่ใช่ INVOICE SERVICE"); return; }
    if (String(w.operational_status || "").toUpperCase() === "CANCELED") { errs.push(tag + "งานถูกยกเลิก — ไม่ส่งออก"); return; }
    ok.push(String(w.invoice_id));
  });
  if (!ok.length) return out;
  /* แถวของไฟล์มาตรฐาน = แถว JOB เดิม (ยอดเงินระดับ JOB ตาม Export Excel) ของ INVOICE ที่ผ่านการตรวจ · ตามรายการที่ติ๊ก / ตัวกรอง · JOB ไม่ซ้ำ */
  var okS = new Set(ok), jb = new Set(), rows = (all || []).filter(function (w) { if (!w || !okS.has(String(w.invoice_id)) || jb.has(String(w.id))) return !1; jb.add(String(w.id)); return !0; });
  var gm = new Map();
  rows.forEach(function (w) { var k = String(w.customer_id || w.customer_name || "").toUpperCase(); gm.has(k) || gm.set(k, { cust: String(w.customer_name || "-"), rows: [], iv: new Set() }); gm.get(k).rows.push(w); gm.get(k).iv.add(String(w.invoice_id)); });
  var n = document.querySelector("#ch-tbl") || document.querySelector("table.tbl-charge"), o = n ? ht(n) : { cols: [] }, cols = o.cols.length ? o.cols : T;
  for (var g of gm.values()) {
    var nm = String(g.cust).replace(/[\\/?*[\]:"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    await XS861(g.rows, cols, Object.assign({}, t, { group: (t.group || "NJ") + "_SER-STANDARD_" + nm }), !1);
    out.push({ cust: g.cust, n: g.iv.size, r: g.rows.length });
  }
  return out;
}
/* ═══ V.786 · ACCOUNTING → ADVANCE : ปุ่ม "Excel Adv" — Export Excel ADV (BKKOI ADV / LCHOI ADV) จากข้อมูลจริง (อ่านอย่างเดียว · ไม่เขียนฐานข้อมูล · ไม่เปลี่ยนสถานะ)
   รูปแบบไฟล์ = แม่แบบ ADV ต้นฉบับ (FastReport form_BillingDB_ADV : Sheet Page1 · A–R · แถว M/C/O · HDR / INV · Tahoma 8 · Merge H:N · แบ่งหน้าต่อ Voucher)
   ส่วนที่เหมือนแม่แบบ SER ทุกไบต์ (Content_Types / rels / app.xml / workbook / หัว Sheet / ความกว้างคอลัมน์) ใช้ SERP785 · ต่างกันเฉพาะ core.xml / styles.xml (ADVP786)
   ตรวจแล้ว : สร้างจากข้อมูลของแม่แบบเอง → ได้ไฟล์ตรงต้นฉบับ BKKOI ADV / LCHOI ADV ทุกไบต์ ═══ */
var ADVP786 = {"docProps/core.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:dcmitype=\"http://purl.org/dc/dcmitype/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">\r\n<dc:title>form_BillingDB_ADV</dc:title>\r\n<dc:creator>FastReport.NET</dc:creator>\r\n</cp:coreProperties>\r\n", "xl/styles.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\">\r\n<numFmts count=\"0\">\r\n\r\n</numFmts>\r\n<fonts count=\"4\">\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><b/><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n<font><sz val=\"8\" />\r\n<color rgb=\"FF000000\" />\r\n<name val=\"Tahoma\" />\r\n</font>\r\n</fonts>\r\n<fills count=\"6\">\r\n<fill><patternFill patternType=\"none\"/></fill>\r\n<fill><patternFill patternType=\"gray125\"/></fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"FFF0F0F0\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n<fill>\r\n<patternFill patternType=\"solid\">\r\n<fgColor rgb=\"00FFFFFF\"/>\r\n</patternFill>\r\n</fill>\r\n</fills>\r\n\r\n<borders count=\"4\">\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FFFF0000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FFFF0000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FFFF0000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FFFF0000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n<border>\r\n<left style=\"thin\"><color rgb=\"FF000000\" /></left>\r\n<right style=\"thin\"><color rgb=\"FF000000\" /></right>\r\n<top style=\"thin\"><color rgb=\"FF000000\" /></top>\r\n<bottom style=\"thin\"><color rgb=\"FF000000\" /></bottom>\r\n<diagonal />\r\n</border>\r\n</borders>\r\n\r\n<cellStyleXfs count=\"1\">\r\n<xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" />\r\n</cellStyleXfs>\r\n<cellXfs count=\"4\">\r\n<xf numFmtId=\"0\"\r\nfontId=\"0\" \r\nfillId=\"2\" borderId=\"0\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"left\" vertical=\"top\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"1\" \r\nfillId=\"3\" borderId=\"1\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"2\" \r\nfillId=\"4\" borderId=\"2\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n<xf numFmtId=\"0\"\r\nfontId=\"3\" \r\nfillId=\"5\" borderId=\"3\" \r\nxfId=\"0\" \r\napplyAlignment=\"1\">\r\n<alignment horizontal=\"center\" vertical=\"center\" textRotation=\"0\" wrapText=\"1\" />\r\n</xf>\r\n</cellXfs>\r\n<cellStyles count=\"1\">\r\n<cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\" />\r\n</cellStyles>\r\n<dxfs count=\"0\" />\r\n<tableStyles count=\"0\" defaultTableStyle=\"TableStyleMedium9\" defaultPivotStyle=\"PivotStyleLight16\" />\r\n</styleSheet>\r\n"};
var ADVH786 = ["RECORD ID", "SCHENKER BRANCH CODE", "SAP ACCOUNT NO.", "VOUCHER NO.", "VOUCHER DATE", "VOUCHER \nCURRENCY", "TOTAL NET AMOUNT VOUCHER", "TOTAL AMOUNT VOUCHER", "TAX PERCENTAGE", "TAX AMOUNT", "ADDRESS ID", "ODM LINK", "INVOICE REF NO.", "TANGO PARTNER \nID", "VOUCHER \nTYPE", "TRANSPORT \nMODE & DIRECTION", "TANGO RECEIVING \nDEPARTMENT ID", "TAX CODE"], ADVI786 = ["RECORD ID", "SHIPMENT REFERENCE NO.", "REFERENCE TYPE", "PROCARS CHARGE CODE", "NET AMOUNT", "TAX CODE", "GLOBAL CHARGE CODE", "Remark"];
function ADVW786(vouchers, br) {
  var ss = [], si = new Map(), S = function (v) { v = String(v == null ? "" : v); if (!si.has(v)) { si.set(v, ss.length); ss.push(v); } return si.get(v); };
  var rows = [], merges = [], brks = [], r = 0;
  var cs = function (c, n, st, v) { return '<c r="' + c + n + '" s="' + st + '" t="s"><v>' + S(v) + "</v></c>"; }, ce = function (c, n, st) { return '<c r="' + c + n + '" s="' + st + '"  />'; };
  var row = function (n, ht, cells) { rows.push('<row r="' + n + '" ht="' + ht + '" customHeight="1">' + cells + "</row>"); };
  var mid = function (n, st, vals) { return SERC785.map(function (c, i) { return i < 8 ? cs(c, n, st, vals[i]) : i < 14 ? ce(c, n, st) : cs(c, n, st, ""); }).join(""); };
  vouchers.forEach(function (v) {
    r++; row(r, "27.47", SERC785.map(function (c, i) { return cs(c, r, 1, ADVH786[i]); }).join(""));
    r++; row(r, "13.74", SERC785.map(function (c, i) { return cs(c, r, 2, SERM785[i]); }).join(""));
    r++; var hv = ["HDR", br.b, "596802", v.no, v.date, "", v.G, v.H, "7", "0", "", "", "", "THNJ0001", "", "OE", br.q, "W3"];
    row(r, "13.74", SERC785.map(function (c, i) { return cs(c, r, 3, hv[i]); }).join(""));
    r++; row(r, "27.47", mid(r, 1, ADVI786)); merges.push("H" + r + ":N" + r);
    r++; row(r, "13.74", mid(r, 2, SERN785)); merges.push("H" + r + ":N" + r);
    v.lines.forEach(function (l) { r++; row(r, "13.74", mid(r, 3, ["INV", l.ref, "ARC", "", l.amt, "O", "FOF", l.rem])); merges.push("H" + r + ":N" + r); });
    brks.push(r);
  });
  var NL = "\r\n";
  var sheet = SERP785.__sheet_head + '<dimension ref="A1:R' + (r + 1) + '" />' + SERP785.__sheet_mid + NL + rows.join(NL) + NL + "</sheetData>\n" +
    '<mergeCells count="' + merges.length + '">' + merges.map(function (m) { return '<mergeCell ref=' + NL + '"' + m + '"/>'; }).join("") + "</mergeCells>" +
    '<pageMargins left="0.39" right="0.39" top="0.39" bottom="0.39" header="0" footer="0" />' + NL + '<pageSetup paperSize="9"  orientation="landscape"  horizontalDpi="300"  verticalDpi="300"  />' + NL +
    '<rowBreaks count="' + (brks.length - 1) + '" manualBreakCount="' + (brks.length - 1) + '">' + brks.map(function (b) { return '<brk id="' + b + '" max="16383" man="1"/>' + NL; }).join("") + "</rowBreaks>" + NL + "</worksheet>";
  var sst = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + NL + '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="' + ss.length + '" uniqueCount="' + ss.length + '">' + NL +
    ss.map(function (t) { return "<si><t" + (/^\s|\s$/.test(t) && !/\n$/.test(t) ? ' xml:space="preserve"' : "") + ">" + SERX785(t) + "</t></si>"; }).join("") + NL + "</sst>" + NL;
  return { sheet: sheet, sst: sst };
}
/* ADV786(t) : ปุ่ม Excel Adv (ACCOUNTING → ADVANCE) — ข้อมูลชุดเดียวกับ EXPORT EXCEL เดิม (ตัวกรอง / การค้นหาปัจจุบัน ผ่าน O())
   ขอบเขต : INVOICE ADV ที่ POST แล้ว · charge ADVANCE · ลูกค้า SCHENKER (เหมือน Excel Ser) · DRAFT / VOID / ลูกค้าอื่น = ข้าม
   ข้อมูลจริงต่อ INVOICE จาก njacc_invoice_view (อ่านอย่างเดียว · รายการบัญชี INVOICE ADV ไม่ใช่ยอดขอเบิก / จ่ายของ CASH ADVANCE) :
     HDR  D = invoice_no ของ INVOICE ADV · E = invoice_date (DD.MM.YYYY) · G = Σ amount รายการ · H = G · I = 7 · J = 0 (ตามแม่แบบ ADV · ไม่ใช้สูตร VAT / WHT ของ SER)
     INV  B = Customer Job No. ของ JOB ของ INVOICE (ค่าจริง) · E = amount รายการ · H = description รายการ · C = ARC · D = ว่าง · F = O · G = FOF (ตามแม่แบบ)
   สาขา = ตัวหน้าเลข Customer Job No. : BKKOI → BKKOI ADV · LCHOI → LCHOI ADV · อื่น ๆ = Error
   FLOW ADV ปัจจุบัน : รายการ VAT 0 / WHT 0 · amount = line_total · Σ amount = subtotal = total_amount (Grand Total) — ไม่ตรง = แจ้ง Error ไม่ Export INVOICE นั้น (ไม่เดาค่า) */
var ADVB_786 = false;
async function ADV786(t) {
  if (ADVB_786) return; ADVB_786 = true;
  try {
    var e = N("Excel Adv"), all, invs = [], errs = [], got = [];
    try {
      all = await O(t, e.set); if (!all) return;
      var seen = new Set();
      all.forEach(function (w) {
        if (!w || !w.invoice_id || seen.has(String(w.invoice_id))) return;
        if (String(w.invoice_status || "").toUpperCase() !== "POSTED" || !DSV1009(w.customer_name)) return;
        seen.add(String(w.invoice_id)); invs.push(w);
      });
      if (!invs.length) { p("ไม่มี INVOICE ADV ที่ POST แล้วของลูกค้า DSV / SCHENKER ตามตัวกรองปัจจุบัน", "err"); return; }
      var done = 0;
      for (var k = 0; k < invs.length; k += 8) {
        var part = invs.slice(k, k + 8);
        var r = await Promise.all(part.map(function (w) { return RPC751("njacc_invoice_view", { p_id: w.invoice_id }); }));
        part.forEach(function (w, x) { got.push({ w: w, v: r[x] }); });
        done += part.length; e.set(done, invs.length);
      }
    } finally { e.close(); }
    var grp = { BKKOI: [], LCHOI: [], OTHER: [] };
    got.forEach(function (g) {
      var v = g.v, w = g.w, no = String(v && v.invoice_no || w.invoice_no || "").trim(), jb = v && v.job || {}, jn = String(jb.job_no || w.job_no || "").trim();
      var tag = "INVOICE " + (no || "-") + (jn ? " · JOB " + jn : "") + " : ";
      if (!v || typeof v !== "object") { errs.push(tag + "อ่านข้อมูล INVOICE ไม่ได้"); return; }
      if (String(v.status || "").toUpperCase() !== "POSTED" || String(v.charge_type || "").toUpperCase() !== "ADVANCE" || !DSV1009(v.customer && v.customer.name)) return;
      if (!no) { errs.push(tag + "ไม่มีเลขที่ INVOICE ADV"); return; }
      var dt = SERD785(v.invoice_date); if (!dt) { errs.push(tag + "ไม่มีวันที่ INVOICE ADV"); return; }
      var ref = String(jb.customer_job_no == null ? "" : jb.customer_job_no).trim();
      var d16 = DSV1016(v.customer);   /* V.1016 : DSV 3 บริษัท — ไม่ใช้ Customer Job No. เป็นเงื่อนไขตัดรายการ */
      if (!d16 && (!ref || /^(N\/?A|-+)$/i.test(ref))) { errs.push(tag + "ไม่มี Customer Job No. (" + (ref || "ว่าง") + ") — ไม่ Export JOB นี้"); return; }
      var bk = /^BKKOI/i.test(ref) ? "BKKOI" : /^LCHOI/i.test(ref) ? "LCHOI" : d16 ? "OTHER" : "";
      if (!bk) { errs.push(tag + "Customer Job No. \"" + ref + "\" ไม่ขึ้นต้นด้วย BKKOI หรือ LCHOI — ระบุสาขาไม่ได้"); return; }
      var it = Array.isArray(v.items) ? v.items.slice() : [];
      if (!it.length) { errs.push(tag + "ไม่มีรายการค่าใช้จ่าย"); return; }
      it.sort(function (a, b) { return (Number(a.line_no) || 0) - (Number(b.line_no) || 0); });
      var sa = 0, bad = "";
      it.forEach(function (x) {
        if (bad) return;
        var a = SERN785n(x.amount), lt = x.line_total == null ? a : SERN785n(x.line_total);
        if (x.amount == null || isNaN(a) || isNaN(lt)) { bad = "รายการ " + (x.line_no || "?") + " ยอดเงินไม่ครบ"; return; }
        if ([x.vat_rate, x.vat_amount, x.wht_rate, x.wht_amount].some(function (q) { return q != null && SERN785n(q) !== 0; })) { bad = "รายการ \"" + String(x.description || x.code || x.line_no || "") + "\" มี VAT / WHT — เงื่อนไขภาษีต่างจากแบบฟอร์ม ADV (ต้องตรวจ FLOW ก่อน)"; return; }
        if (SERS785(a) !== SERS785(lt)) { bad = "รายการ \"" + String(x.description || x.code || x.line_no || "") + "\" ยอดรายการไม่ตรงยอดรวมบรรทัด"; return; }
        sa += SERS785(a);
      });
      if (bad) { errs.push(tag + bad); return; }
      if (SERS785(v.vat_amount || 0) !== 0 || SERS785(v.wht_amount || 0) !== 0) { errs.push(tag + "INVOICE มี VAT / WHT — เงื่อนไขภาษีต่างจากแบบฟอร์ม ADV (ต้องตรวจ FLOW ก่อน)"); return; }
      if (sa !== SERS785(v.subtotal) || sa !== SERS785(v.total_amount)) { errs.push(tag + "ยอดรวมรายการไม่ตรงยอด INVOICE (Subtotal / Grand Total)"); return; }
      grp[bk].push({ no: no, date: dt, G: SERV785(sa), H: SERV785(sa),
        lines: it.map(function (x) { return { ref: ref, amt: SERV785(SERS785(x.amount)), rem: String(x.description == null ? "" : x.description) }; }) });
    });
    var JZ = null, dn = new Date(), ds = dn.getFullYear() + "-" + String(dn.getMonth() + 1).padStart(2, "0") + "-" + String(dn.getDate()).padStart(2, "0"), files = [];
    for (var b of ["BKKOI", "LCHOI", "OTHER"]) {
      var vs = grp[b]; if (!vs.length) continue;
      vs.sort(function (x, y) { return x.no < y.no ? -1 : x.no > y.no ? 1 : 0; });
      JZ = JZ || await G();
      var o = ADVW786(vs, SERB785[b] || BR1016), z = new JZ();
      Object.keys(SERP785).forEach(function (n) { if (n.indexOf("__") !== 0) z.file(n, ADVP786[n] != null ? ADVP786[n] : SERP785[n]); });
      z.file("xl/worksheets/sheet1.xml", o.sheet); z.file("xl/sharedStrings.xml", o.sst);
      var blob = await z.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      H(blob, FN1016(b) + " ADV (" + ds + ").xlsx");
      files.push(FN1016(b) + " ADV " + vs.length + " Voucher · " + vs.reduce(function (q, v) { return q + v.lines.length; }, 0) + " รายการ");
    }
    if (files.length) p("ส่งออก Excel Adv : " + files.join(" | ") + (errs.length ? " · ข้าม " + errs.length + " INVOICE (ดูรายการ Error)" : ""), errs.length ? "warn" : "ok");
    else p("❌ Excel Adv : ไม่มี INVOICE ADV ที่ส่งออกได้" + (errs.length ? " — พบ Error " + errs.length + " รายการ" : ""), "err");
    if (errs.length) SERE785("Excel Adv — รายการที่ไม่ได้ Export (" + errs.length + ")", errs);
  } catch (er) { p("Excel Adv ไม่สำเร็จ : " + String(er && er.message || er || ""), "err"); }
  finally { ADVB_786 = false; }
}
