import{b as h}from"./chunk-FHYZBT2Q.js";import"./chunk-LAFWE2EM.js";import"./chunk-Q7FMECGI.js";import{a as ST627}from"./chunk-GDT6F23K.js";import{a as TS651}from"./chunk-OFOOXWUM.js";import{a as MO651,b as MC651}from"./chunk-LNP7HEMP.js";import{e as ES651}from"./chunk-NQOCXXA2.js";import{j as LC651}from"./chunk-6NADHKLT.js";import{h as IV651}from"./chunk-JXQJ6337.js";import{c as JD651}from"./chunk-VS5POHCJ.js";import{m as RPC947}from"./chunk-SGWIBJH6.js";var O="assets/templates/SOA_GOLDEN.xlsx",_=13,S=23,x=S-_+1,R=["C5","C6","C7","C8","R5","R6","R7","R8","J33","N33","O33","L37","L38"],b=e=>String(e||"").replace(/[\\/?*[\]:]/g," ").trim().slice(0,31),N=e=>"SOA_"+String(e||"").replace(/[\\/?*[\]:"<>|]/g,"_")+".xlsx";function p(e){if(!e)return null;let c=String(e),a=/^(\d{4})-(\d{2})-(\d{2})/.exec(c);if(a)return new Date(Date.UTC(+a[1],+a[2]-1,+a[3]));let s=new Date(c);return isNaN(s.getTime())?null:s}function n(e,c,a){e.getCell(c).value=a===void 0||a===""?null:a}async function A(e,c,a={}){let s=e&&e.invoice_no;if(!s||/^DRAFT-/.test(String(s)))throw new Error("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35 Invoice No. \u0E08\u0E23\u0E34\u0E07 \u2014 \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E43\u0E1A\u0E27\u0E32\u0E07\u0E1A\u0E34\u0E25\u0E01\u0E48\u0E2D\u0E19\u0E08\u0E36\u0E07\u0E08\u0E30 Export \u0E44\u0E14\u0E49");let m=Array.isArray(e.items)?e.items.length:0;if(m>x&&a.noExpand627)throw new Error("SOA \u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 "+x+" \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E19\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19 \u2014 \u0E1E\u0E1A\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 "+m+" \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19 Export");let d=a.ExcelJS||await h(),f=a.fetch||(t=>fetch(t)),u;try{let t=await f(a.templateUrl||O);if(!t||t.ok===!1)throw new Error("HTTP "+(t&&t.status));u=await t.arrayBuffer()}catch{throw new Error("\u0E42\u0E2B\u0E25\u0E14\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21 GOLDEN (SOA) \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01")}let i=new d.Workbook;await i.xlsx.load(u);let o=i.worksheets[0];if(!o)throw new Error("\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21 GOLDEN (SOA) \u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07 \u2014 \u0E44\u0E21\u0E48\u0E1E\u0E1A Sheet");R.forEach(t=>n(o,t,null));for(let t=_;t<=S;t++)for(let l=1;l<=18;l++)o.getRow(t).getCell(l).value=null;n(o,"C5",e.customer_name),n(o,"C6",e.customer_address),n(o,"C7",e.customer_phone),n(o,"C8",e.customer_tax_id),n(o,"R5",s),n(o,"R6",null),n(o,"R7",null),n(o,"R8",e.customer_job_no),n(o,"P8","Kevin / PO No. :"),PB628(o,e);/* V.628 : R6 / R7 ว่าง · P8 ชื่อหัวข้อใหม่ · L37/L38 ผู้ POST / วันที่ POST จริง */let w=Array.isArray(e.items)?e.items.slice():[];w.sort((t,l)=>Number(t.line_no)-Number(l.line_no));let E=p(c&&c.job_date),xt627=Math.max(0,Math.max(w.length,CL650(c||{}).list.length)-x);/* V.650 : แถว = max(รายการ INVOICE, จำนวนตู้ ≤ 10) */xt627&&XR627(o,xt627);let F627=FL627(o,e,c||{},w,E,a),_627=0;return _627,o.eachRow({includeEmpty:!1},t=>{t.eachCell({includeEmpty:!1},l=>{let r=l.value;r&&typeof r=="object"&&r.formula!==void 0&&(l.value=r.sharedFormula!==void 0?{sharedFormula:r.sharedFormula,ref:r.ref}:{formula:r.formula,ref:r.ref})})}),i.calcProperties=i.calcProperties||{},i.calcProperties.fullCalcOnLoad=!0,o.name=b(s),{wb:i,sheetName:o.name,fileName:N(s),rows:w.length,warn:F627}}
/* V.627 : ACCOUNTING — SERVICE · EXPORT EXCEL (SOA_GOLDEN) — ดึงจาก INVOICE + JOB ที่เปิดอยู่ (ไม่อ่าน PDF) ให้ครบตาม Template
   A ลำดับ · B วันที่งาน · C ลูกค้า (Company Invoice code → ชื่อ → ชื่อลูกค้า) · D Description · E Booking → House · F Routing (export_location)
   G Container → Master · H Size / I Quantity (ระดับ JOB = แถวแรก · I25 = SUM(I) ไม่ซ้ำ) · N = SERVICE · R = ADVANCE (Other-NON VAT)
   (ระบบ : SERVICE มี VAT 7 % / WHT 3 % = สูตร N29/N30/N32 · ADVANCE ไม่มี VAT = R31=R25) · ไม่มีข้อมูลจริง = เว้นว่าง
   รายการ > 11 แถว = แทรกแถวหลังแถว 23 (สไตล์แถวรายการเดิม) + ขยายช่วงสูตรรวม + เลื่อนสูตร/Merge ด้านล่าง */
var r2627=v=>Math.round((Number(v)+Number.EPSILON)*100)/100,nz627=v=>v===null||v===void 0||String(v).trim()===""?null:v;
function CO627(e,c){let id=c.company_invoice_id||e.company_invoice_id,ms=ST627&&ST627.masters&&Array.isArray(ST627.masters.companies)?ST627.masters.companies:[],co=id?ms.find(z=>z&&z.id===id):null;
  return nz627(co&&co.code)||nz627(co&&co.name)||nz627(c.company_invoice)||nz627(e.company_invoice)||nz627(e.customer_name)||nz627(c.customer_name)}

/* V.650 · ACCOUNTING — SERVICE · EXPORT EXCEL (SOA) : E = Booking No. ของ JOB (ไม่มี = ว่าง · ไม่ใช้ House / Container แทน)
   F = "FZ" เมื่อติ๊ก FZ ในหัวข้อ 4 ค่าใช้จ่าย / เงื่อนไขเพิ่มเติม (cargo_fz · ไม่ติ๊ก = ว่าง · FZ+FZ ไม่นับ) · แสดงทุกแถวที่มีข้อมูล
   G = เบอร์ตู้ (Container No.) 1 ตู้ / แถว ตามลำดับที่บันทึก · สูงสุด 10 ตู้ / JOB (เกิน = แจ้งเตือน · ข้อมูลในระบบไม่ถูกแก้)
   ตู้มากกว่ารายการ = เพิ่มแถว (E / F / G เท่านั้น ไม่มียอดเงิน) · แถวเกิน 11 = แทรกแถว + ขยายช่วงสูตรเดิม (XR627) · ยอด / สูตรเดิมไม่เปลี่ยน
   แยกเบอร์ตู้ : ขึ้นบรรทัดใหม่ , ; = แยก · เว้นวรรค / = แยกเมื่อทุกส่วนเป็นรูปแบบเบอร์ตู้ (เช่น ZGXU6376458 FFAU5035975 · "ZGXU 6376458" = 1 ตู้) · ข้อความอื่น = 1 แถวตามเดิม */
var MX650=10,RX650=/^[A-Z]{4}\d{6,7}(?:-?\d)?$/i;
function CL650(c){let raw=c&&c.container_no==null?"":String(c&&c.container_no),out=[];
  raw.split(/[\r\n,;]+/).map(x=>x.trim()).filter(Boolean).forEach(pt=>{let tk=pt.split(/[\s/]+/).filter(Boolean),mg=[];
    for(let i=0;i<tk.length;i++){/^[A-Z]{4}$/i.test(tk[i])&&i+1<tk.length&&/^\d{6,7}(?:-?\d)?$/.test(tk[i+1])?(mg.push(tk[i]+tk[i+1]),i++):mg.push(tk[i])}
    mg.length>1&&mg.every(t=>RX650.test(t))?mg.forEach(t=>out.push(t.toUpperCase())):out.push(pt.replace(/\s+/g," "))});
  return{total:out.length,list:out.slice(0,MX650),rest:out.slice(MX650),more:Math.max(0,out.length-MX650)}}
/* V.628 : ข้อ 1 C = ชื่อ "บริษัท" (Company Invoice) ส่วนก่อน "(THAILAND)" (ไม่สนตัวพิมพ์) · ไม่มีวงเล็บ = ชื่อเต็ม · ไม่ใช้ฟิลด์ลูกค้าแทน
   ข้อ 2 E = House B/L · F = House B/L (Mapping เดิม) · ข้อ 3 G = Master B/L (ไม่ใช้ Container No.)
   ข้อ 7 L37 = ชื่อผู้ POST ล่าสุด (posted_by_name · RUN-627) · L38 = วันที่ POST จริง (posted_at → เวลาไทย · DD/MM/YYYY) · ยังไม่ POST / ไม่มีข้อมูล = เว้นว่าง */
function CN628(e,c){let id=c.company_invoice_id||e.company_invoice_id,ms=ST627&&ST627.masters&&Array.isArray(ST627.masters.companies)?ST627.masters.companies:[],co=id?ms.find(z=>z&&z.id===id):null,
  nm=nz627(e.company_invoice)||nz627(c.company_invoice)||nz627(co&&co.name);if(nm===null)return null;nm=String(nm).trim();
  let m=/^(.*?)\s*\(\s*THAILAND\s*\)/i.exec(nm);nm=m&&m[1].trim()?m[1].trim():nm;return Array.from(nm).slice(0,10).join("").trim()||null}/* V.629 : C \u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19 10 \u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23 (\u0E44\u0E21\u0E48\u0E40\u0E15\u0E34\u0E21 ...) */
function PB628(o,e){let st=String(e&&e.status||"").toUpperCase(),at=e&&e.posted_at?new Date(e.posted_at):null,who=nz627(e&&e.posted_by_name);
  if(st!=="POSTED"||!at||isNaN(at.getTime())){n(o,"L37",null),n(o,"L38",null);return}
  let th=new Date(at.getTime()+7*36e5),dt=new Date(Date.UTC(th.getUTCFullYear(),th.getUTCMonth(),th.getUTCDate()));
  n(o,"L37",who),n(o,"L38",dt);try{o.getCell("L38").numFmt="dd/mm/yyyy"}catch{}}
/* V.654 \u00B7 ACCOUNTING \u2014 SERVICE \u00B7 \u0E1B\u0E38\u0E48\u0E21 EXPORT EXCEL \u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07 (\u0E2A\u0E48\u0E07 mode654) : \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C E \u0E15\u0E32\u0E21\u0E42\u0E2B\u0E21\u0E14\u0E02\u0E2D\u0E07 JOB (data_type \u0E08\u0E23\u0E34\u0E07)
   IM (SEA / AIR / TRUCK) = House B/L No. \u00B7 EX (SEA / AIR / TRUCK) = Booking No. \u00B7 \u0E42\u0E2B\u0E21\u0E14\u0E2D\u0E37\u0E48\u0E19 / \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 = Booking No. (\u0E40\u0E14\u0E34\u0E21 V.650)
   \u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 = \u0E27\u0E48\u0E32\u0E07 (\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E49\u0E0A\u0E48\u0E2D\u0E07\u0E2D\u0E37\u0E48\u0E19\u0E41\u0E17\u0E19) \u00B7 F (FZ) / G (\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E15\u0E39\u0E49) / \u0E22\u0E2D\u0E14 / \u0E2A\u0E39\u0E15\u0E23 / \u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21\u0E40\u0E14\u0E34\u0E21 \u00B7 \u0E1B\u0E38\u0E48\u0E21 EXCEL SOA \u0E14\u0E49\u0E32\u0E19\u0E1A\u0E19\u0E44\u0E21\u0E48\u0E2A\u0E48\u0E07 mode654 = \u0E40\u0E2B\u0E21\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21 */
function EK654(c){let md=String(c&&c.data_type||"").trim().toUpperCase();return/^IM\b/.test(md)?nz627(c.house_bl_no):nz627(c.booking_no)}
function FL627(o,e,c,w,E,o654){let C=CN628(e,c),Bk=o654&&o654.mode654?EK654(c):nz627(c.booking_no),Rt=c&&c.cargo_fz===!0?"FZ":null,CT=CL650(c),Cs=CT.list,/* V.650 : E = Booking No. · F = FZ (หัวข้อ 4) · G = เบอร์ตู้ 1 ตู้ / แถว */
  Sz=nz627(c.container_size),Qc=nz627(c.qty_container),sv=0,ad=0,bad=0;
  Sz!==null&&/^\d+(\.\d+)?$/.test(String(Sz).trim())&&(Sz=Number(Sz));
  w.forEach((t,l)=>{let r=_+l,k=String(t&&t.charge_kind||"").toUpperCase(),am=Number(t&&t.amount);am=Number.isFinite(am)?r2627(am):0;
    n(o,"A"+r,Number(t.line_no)),n(o,"B"+r,E),n(o,"C"+r,C),n(o,"D"+r,t.description),n(o,"E"+r,Bk),n(o,"F"+r,Rt),n(o,"G"+r,l<Cs.length?Cs[l]:null);
    l===0&&(n(o,"H"+r,Sz),n(o,"I"+r,t.qty===null||t.qty===void 0?Qc===null?null:Number(Qc):Number(t.qty)));
    l>0&&t.qty!==null&&t.qty!==void 0&&n(o,"I"+r,Number(t.qty));
    k==="ADVANCE"?(n(o,"R"+r,am||null),ad=r2627(ad+am)):(k!=="SERVICE"&&bad++,n(o,"N"+r,am||null),sv=r2627(sv+am))});
  for(let l=w.length;l<Cs.length;l++){let r=_+l;n(o,"E"+r,Bk),n(o,"F"+r,Rt),n(o,"G"+r,Cs[l])}/* V.650 : แถวเพิ่มสำหรับตู้ที่เหลือ — ไม่มีรายการ / ยอดเงิน */
  let W=[],vt=r2627(sv*.07),wt=r2627(sv*.03),tt=r2627(sv+vt+ad),cmp=(a,b,l)=>{b!==null&&b!==void 0&&b!==""&&Math.abs(r2627(a)-r2627(b))>.009&&W.push(l+" Excel "+r2627(a).toFixed(2)+" / ระบบ "+r2627(b).toFixed(2))};
  cmp(sv,e.service_amount,"SERVICE"),cmp(ad,e.advance_amount,"ADVANCE"),cmp(vt,e.vat_amount,"VAT 7 %"),cmp(wt,e.wht_amount,"WHT 3 %"),cmp(tt,e.total_amount,"TOTAL");
  bad&&W.push("มี "+bad+" รายการไม่ระบุประเภท (ใส่ SERVICE)");
  CT.more&&W.push("เบอร์ตู้ทั้งหมด "+CT.total+" ตู้ — แสดง "+CT.list.length+" ตู้แรก · ไม่ได้แสดง "+CT.more+" ตู้ ("+CT.rest.join(", ")+")");
  return W.join(" · ")}
function SF627(f,k){return String(f).replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)(?![\d(])/g,(m,a,col,b2,row,off,str)=>{let r=+row;return r>=S+1?a+col+b2+(r+k):r===S&&str[off-1]===":"?a+col+b2+(r+k):m})}
function XR627(o,k){let mg=(o.model&&o.model.merges||[]).slice(),low=[];
  mg.forEach(ref=>{let m2=/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/.exec(ref);if(m2&&+m2[2]>S){low.push([m2[1],+m2[2],m2[3],+m2[4]]);try{o.unMergeCells(ref)}catch{}}});
  let src=o.getRow(S-1),ht=src.height;
  o.spliceRows(S+1,0,...Array.from({length:k},()=>[]));
  for(let i=1;i<=k;i++){let rw=o.getRow(S+i);ht&&(rw.height=ht);for(let cc=1;cc<=19;cc++){let sc=src.getCell(cc),dc=rw.getCell(cc);dc.style=JSON.parse(JSON.stringify(sc.style||{}))}rw.getCell(19).value={formula:"SUM(J"+(S+i)+":R"+(S+i)+")"}}
  o.eachRow({includeEmpty:!1},(rw,rn)=>{if(rn<=S+k)return;rw.eachCell({includeEmpty:!1},cl=>{let v=cl.value;v&&typeof v=="object"&&typeof v.formula=="string"&&(cl.value={formula:SF627(v.formula,k)})})});
  low.forEach(([c1,r1,c2,r2])=>{try{o.mergeCells(c1+(r1+k)+":"+c2+(r2+k))}catch{}})}
async function y(e,c,a={}){let s=await A(e,c,a),m=await s.wb.xlsx.writeBuffer(),d=new Blob([m],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),f=URL.createObjectURL(d),u=document.createElement("a");return u.href=f,u.download=s.fileName,u.click(),setTimeout(()=>URL.revokeObjectURL(f),6e3),s}/* V.651 · ACCOUNTING — SERVICE · EXCEL SOA หลาย JOB → Excel ไฟล์เดียว หลาย Sheet
   ใช้ตัวสร้าง SOA เดิม (A = buildSoaWorkbook · แบบฟอร์ม SOA_GOLDEN · Booking / FZ / เบอร์ตู้ ≤ 10 · ยอด / สูตรเดิม) ทีละ JOB แล้วคัดลอก Sheet เข้าไฟล์เดียว
   ข้อมูลล่าสุดของแต่ละ JOB : njacc_invoice_draft_view + njacc_job_detail_billing (ชุดเดียวกับปุ่ม EXPORT EXCEL ด้านล่าง) · อ่านอย่างเดียว
   Sheet = INVOICE No. จริง เรียงน้อย → มาก (ตัวเลขจริง) · ซ้ำ = เติม -2 / -3 ที่ชื่อ Sheet เท่านั้น · ยังไม่มี INVOICE No. = แจ้งเตือน + ไม่รวม
   ชื่อไฟล์ : Maersk LnS Pre-Invoice format_VYYYY_MM-COMPANY.xlsx (ปี/เดือน = วันที่ EXPORT เวลาไทย · บริษัทเดียว = รหัสบริษัท · หลายบริษัท = MULTI-COMPANY) */
var CC651=typeof Intl=="object"&&Intl.Collator?new Intl.Collator("en",{numeric:!0,sensitivity:"base"}):null,
  RN651=v=>{let s=String(v==null?"":v).trim();return s&&!/^DRAFT-/i.test(s)?s:""},
  CMP651=(a,b)=>CC651?CC651.compare(a,b):String(a).localeCompare(String(b),"en",{numeric:!0}),
  CO651=id=>{let ms=ST627&&ST627.masters&&Array.isArray(ST627.masters.companies)?ST627.masters.companies:[];return id?ms.find(z=>z&&z.id===id)||null:null};
function SN651(inv,used){let base=b(inv)||"SOA",nm=base,k=1;while(used.has(nm.toUpperCase())){k++;let sf="-"+k;nm=base.slice(0,31-sf.length)+sf}used.add(nm.toUpperCase());return nm}
function FN651(list,now){let th=new Date((now||new Date()).getTime()+7*36e5),yy=th.getUTCFullYear(),mm=String(th.getUTCMonth()+1).padStart(2,"0"),
  ids=[...new Set(list.map(x=>x.job&&x.job.company_invoice_id||x.inv&&x.inv.company_invoice_id||x.row&&x.row.company_invoice_id||"").filter(Boolean))],co;
  if(ids.length===1){let m=CO651(ids[0]),j=list[0];co=nz627(m&&m.code)||CN628(j.inv||{},j.job||{})||"COMPANY"}else co=ids.length?"MULTI-COMPANY":(CN628(list[0].inv||{},list[0].job||{})||"COMPANY");
  return("Maersk LnS Pre-Invoice format_V"+yy+"_"+mm+"-"+String(co).trim()).replace(/[\\/:*?"<>|\u0000-\u001f]+/g,"_").replace(/\s+/g," ").trim()+".xlsx"}
function CP651(out,src,name){let ws=out.addWorksheet(name),md=src.model;ws.model=Object.assign({},md,{name:name,mergeCells:md.merges||[]});ws.name=name;return ws}
async function BM651(list,a={}){let d=a.ExcelJS||await h(),f=a.fetch||(t=>fetch(t)),tp;
  try{let t=await f(a.templateUrl||O);if(!t||t.ok===!1)throw new Error("HTTP "+(t&&t.status));tp=await t.arrayBuffer()}catch{throw new Error("โหลดแบบฟอร์ม GOLDEN (SOA) ไม่สำเร็จ — ยกเลิกการส่งออก")}
  let ok=list.filter(x=>x&&x.inv&&RN651(x.inv.invoice_no)).slice().sort((x,y)=>CMP651(RN651(x.inv.invoice_no),RN651(y.inv.invoice_no))||CMP651(String(x.job&&x.job.job_no||""),String(y.job&&y.job.job_no||""))),
    out=new d.Workbook,used=new Set,sheets=[],warn=[],cf=()=>Promise.resolve({ok:!0,arrayBuffer:()=>Promise.resolve(tp.slice(0))});
  for(let x of ok){let s=await A(x.inv,x.job||{},{ExcelJS:d,fetch:cf,mode654:!0})/* V.665 : \u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A EXPORT EXCEL \u0E20\u0E32\u0E22\u0E43\u0E19 JOB */,nm=SN651(RN651(x.inv.invoice_no),used);ST665(CP651(out,s.wb.worksheets[0],nm),s.wb.worksheets[0]);sheets.push({name:nm,invoice_no:RN651(x.inv.invoice_no),job_no:x.job&&x.job.job_no||"",rows:s.rows});s.warn&&warn.push(nm+" : "+s.warn)}
  if(!sheets.length)throw new Error("ไม่มี JOB ที่มี INVOICE No. สำหรับ EXPORT");
  out.calcProperties=out.calcProperties||{},out.calcProperties.fullCalcOnLoad=!0;try{out.views=[{activeTab:0,firstSheet:0,visibility:"visible"}]}catch{}
  return{wb:out,sheets,warn,fileName:FN651(ok,a.now)}}
async function PL651(arr,n,fn){let i=0;await Promise.all(Array.from({length:Math.max(1,Math.min(n,arr.length))},async()=>{for(;;){let k=i++;if(k>=arr.length)return;await fn(arr[k],k)}}))}
async function openSoaMulti(o={}){
  let E=ES651,sel=new Map,rows=new Map,busy=!1,body=document.createElement("div"),foot=document.createElement("div");
  (o.selected||[]).forEach(x=>{x&&x.id&&sel.set(String(x.id),{id:String(x.id),job_no:x.job_no||"",invoice_no:"",customer_name:x.customer_name||"",pre:!0})});
  body.className="so651";body.innerHTML=`<style>.so651 .so651-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:8px;align-items:end;margin-bottom:8px}.so651 .so651-f label{font-size:12px;font-weight:600;color:#475569;display:block;margin-bottom:3px}.so651 .so651-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}.so651 .so651-n{font-weight:700;color:#1d4ed8;margin-left:auto}.so651 .so651-w{color:#b45309;font-size:12.5px;margin:4px 0;white-space:pre-line}.so651 .so651-tb{max-height:52vh;overflow:auto;border:1px solid #e2e8f0;border-radius:8px}.so651 table{width:100%;border-collapse:collapse;font-size:13px}.so651 th,.so651 td{padding:6px 8px;border-bottom:1px solid #eef2f7;text-align:left;white-space:nowrap}.so651 thead th{position:sticky;top:0;background:#f8fafc;z-index:1}.so651 tr.no-inv td{color:#94a3b8}.so651 .so651-tag{font-size:11px;color:#b45309;background:#fef3c7;border-radius:6px;padding:1px 6px;margin-left:6px}.so651 .so651-pre{font-size:11px;color:#1d4ed8;background:#dbeafe;border-radius:6px;padding:1px 6px;margin-left:6px}#so651-go{background:#1d6f42;border-color:#1d6f42;color:#fff}@media(max-width:760px){.so651 .so651-f{grid-template-columns:1fr}}</style>
  <div class="so651-f"><div><label>JOB No.</label><input class="inp" id="so651-job" placeholder="เช่น JOB2610-00614"></div>
  <div><label>INVOICE No.</label><input class="inp" id="so651-inv" placeholder="เช่น NJL2610-00147"></div>
  <div><label>บริษัท / ลูกค้า</label><input class="inp" id="so651-co" placeholder="ชื่อหรือรหัส"></div>
  <button class="btn btn-p" id="so651-q" type="button">\u{1F50D} ค้นหา</button></div>
  <div class="so651-bar"><button class="btn btn-o btn-sm" id="so651-all" type="button">เลือกทั้งหมด</button><button class="btn btn-o btn-sm" id="so651-clr" type="button">ล้างการเลือก</button><span class="so651-n" id="so651-n"></span></div>
  <div class="so651-w" id="so651-w" hidden></div>
  <div class="so651-tb"><table><thead><tr><th style="width:34px"></th><th>JOB No.</th><th>INVOICE No.</th><th>บริษัท</th><th>ลูกค้า</th><th>วันที่</th></tr></thead><tbody id="so651-tb"><tr><td colspan="6">กำลังโหลด…</td></tr></tbody></table></div>`;
  foot.innerHTML=`<div class="mf-left"><span class="t-xs t-3" id="so651-st"></span></div><div class="mf-right"><button class="btn btn-o" data-close type="button">✕ ปิด</button><button class="btn" id="so651-go" type="button">\u{1F4D7} EXPORT EXCEL</button></div>`;
  MO651({title:"EXCEL SOA — เลือก JOB (1 ไฟล์ หลาย Sheet)",body,footer:foot,large:!0,cls:"so651-modal"});
  let q=s=>body.querySelector(s),tb=q("#so651-tb"),st=foot.querySelector("#so651-st"),go=foot.querySelector("#so651-go"),wn=q("#so651-w"),
    has=r=>!!RN651(r&&r.invoice_no),
    cnt=()=>{let n=[...sel.values()].filter(x=>has(rows.get(x.id)||x)).length,bad=[...sel.values()].filter(x=>!has(rows.get(x.id)||x)&&rows.has(x.id));q("#so651-n").textContent="เลือกแล้ว "+n+" JOB";go.disabled=busy||n<1;
      wn.hidden=!bad.length;wn.textContent=bad.length?"⚠ ยังไม่มี INVOICE No. (ไม่รวมในไฟล์) : "+bad.map(x=>(rows.get(x.id)||x).job_no||x.id).join(", "):""},
    tr=r=>{let ok=has(r),on=sel.has(r.id),pre=sel.get(r.id)&&sel.get(r.id).pre;return`<tr class="${ok?"":"no-inv"}" data-id="${E(r.id)}"><td><input type="checkbox" data-so651="${E(r.id)}"${on&&ok?" checked":""}${ok?"":" disabled"}></td><td>${E(r.job_no||"-")}${pre?'<span class="so651-pre">เลือกจากตาราง</span>':""}</td><td>${ok?E(RN651(r.invoice_no)):'<span class="so651-tag">ยังไม่มี INVOICE No.</span>'}</td><td>${E(r.company_invoice||"-")}</td><td>${E(r.customer_name||"-")}</td><td>${E(K(r.invoice_date||r.date||r.job_date)||"")}</td></tr>`},
    view=[],draw=()=>{let pre=[...sel.keys()].map(id=>rows.get(id)).filter(Boolean),ids=new Set(view.map(r=>r.id)),all=pre.filter(r=>!ids.has(r.id)).concat(view);
      tb.innerHTML=all.length?all.map(tr).join(""):'<tr><td colspan="6">ไม่พบ JOB</td></tr>';cnt()},
    K=v=>{let m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(v||""));return m?m[3]+"/"+m[2]+"/"+m[1]:""},
    mapRow=r=>({id:String(r.id),job_no:r.job_no||"",invoice_no:r.invoice_no||"",company_invoice:r.company_invoice||"",company_invoice_id:r.company_invoice_id||"",customer_name:r.customer_name||"",invoice_date:r.invoice_date||"",date:r.date||r.job_date||""}),
    search=async()=>{let jn=q("#so651-job").value.trim(),iv=q("#so651-inv").value.trim(),co=q("#so651-co").value.trim().toUpperCase(),ms=ST627&&ST627.masters||{},
      cids=co?(ms.companies||[]).filter(c=>[c.code,c.name].some(v=>String(v||"").toUpperCase().includes(co))).map(c=>c.id):[],
      uids=co&&!cids.length?(ms.customers||[]).filter(c=>[c.code,c.name,c.customer_name].some(v=>String(v||"").toUpperCase().includes(co))).map(c=>c.id):[];
      st.textContent="กำลังค้นหา…";
      try{let r=await LC651({charge:o.charge||"SERVICE",group:o.group||"NJ",filters:{q:iv||jn||null,...cids.length?{company_ids:cids}:{},...uids.length?{customer_ids:uids}:{}},page:1,size:200,scope:"all"}),L=(r&&r.rows||[]).map(mapRow);
        L.forEach(x=>rows.set(x.id,x));
        view=L.filter(x=>(!jn||x.job_no.toUpperCase().includes(jn.toUpperCase()))&&(!iv||RN651(x.invoice_no).toUpperCase().includes(iv.toUpperCase()))&&(!co||[x.company_invoice,x.customer_name].some(v=>String(v).toUpperCase().includes(co))||cids.length||uids.length));
        view.sort((a,b2)=>Number(has(b2))-Number(has(a))||CMP651(RN651(b2.invoice_no),RN651(a.invoice_no)));
        st.textContent="พบ "+view.length+" JOB"+(r&&r.total>200?" (แสดง 200 รายการแรก — ค้นหาให้แคบลง)":"");draw()}catch(e){st.textContent="ค้นหาไม่สำเร็จ";TS651(String(e&&e.message||e),"err")}};
  // รายการที่เลือกจากตารางหลัก : อ่าน INVOICE No. ล่าสุด
  let pre=[...sel.values()];pre.length&&(await PL651(pre,4,async x=>{try{let v=await IV651(x.id);rows.set(x.id,Object.assign({},x,{invoice_no:v&&v.invoice_no||"",company_invoice:v&&v.company_invoice||"",company_invoice_id:v&&v.company_invoice_id||"",customer_name:v&&v.customer_name||x.customer_name,invoice_date:v&&v.invoice_date||""}))}catch{rows.set(x.id,Object.assign({},x))}}));
  pre.forEach(x=>{let r=rows.get(x.id);r&&!has(r)&&sel.set(x.id,Object.assign({},sel.get(x.id)))});
  draw();pre.length?(st.textContent="\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E09\u0E1E\u0E32\u0E30 JOB \u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E15\u0E32\u0E23\u0E32\u0E07 "+pre.length+" JOB \u00B7 \u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E40\u0E1E\u0E34\u0E48\u0E21 JOB \u0E2D\u0E37\u0E48\u0E19 \u0E01\u0E14 \u0E04\u0E49\u0E19\u0E2B\u0E32"):search();/* V.664 */
  tb.addEventListener("change",ev=>{let c=ev.target.closest("input[data-so651]");if(!c)return;let id=c.dataset.so651,r=rows.get(id);c.checked?sel.set(id,{id,pre:!!(sel.get(id)&&sel.get(id).pre)}):sel.delete(id);cnt()});
  q("#so651-all").onclick=()=>{[...tb.querySelectorAll("input[data-so651]:not(:disabled)")].forEach(c=>{c.checked=!0;sel.has(c.dataset.so651)||sel.set(c.dataset.so651,{id:c.dataset.so651})});cnt()};
  q("#so651-clr").onclick=()=>{sel.clear();tb.querySelectorAll("input[data-so651]").forEach(c=>c.checked=!1);cnt();draw()};
  q("#so651-q").onclick=search;body.querySelectorAll("#so651-job,#so651-inv,#so651-co").forEach(i=>i.addEventListener("keydown",ev=>{ev.key==="Enter"&&(ev.preventDefault(),search())}));
  go.onclick=async()=>{if(busy)return;let ids=[...sel.keys()].filter(id=>has(rows.get(id)));if(!ids.length)return;busy=!0;go.disabled=!0;let list=[],fail=[],n=0;
    try{await PL651(ids,4,async id=>{try{let[inv,job]=await Promise.all([IV651(id),JD651(id)]);if(!inv||!RN651(inv.invoice_no)){fail.push((rows.get(id)||{}).job_no+" (ยังไม่มี INVOICE No.)");return}list.push({inv,job:job||{},row:rows.get(id)})}catch(e){fail.push((rows.get(id)||{}).job_no+" ("+String(e&&e.message||e)+")")}finally{n++;st.textContent="กำลังอ่านข้อมูล "+n+" / "+ids.length}});
      st.textContent="กำลังสร้าง Excel…";let s=await BM651(list),buf=await s.wb.xlsx.writeBuffer(),bl=new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),u=URL.createObjectURL(bl),a=document.createElement("a");a.href=u,a.download=s.fileName,a.click(),setTimeout(()=>URL.revokeObjectURL(u),6e3);
      let msg="ส่งออก "+s.fileName+" แล้ว ("+s.sheets.length+" Sheet)"+(fail.length?" · ⚠ ไม่รวม : "+fail.join(", "):"")+(s.warn.length?" · ⚠ "+s.warn.join(" | "):"");
      st.textContent=msg;TS651(msg,fail.length||s.warn.length?"err":"ok");openSoaMulti.last=s}catch(e){st.textContent="EXPORT ไม่สำเร็จ";TS651(String(e&&e.message||e),"err")}finally{busy=!1;cnt()}};
  return{close:MC651}}

/* ══ V.947 BUILD START ══ */
/* ═══ V.947 (local947) · ACCOUNTING → BILLING → Billing PDF : ปุ่ม 📗 EXCEL SOA (ซ้ายปุ่ม "ยกเลิก")
   โคลนความสามารถ EXPORT EXCEL SOA จาก ACCOUNTING → SERVICE · ใช้ชุดงานเดียวกับ Preview PDF ([...g.values()] = ทุกงานที่เลือก รวมหน้าอื่น)
   1 ไฟล์ 3 Sheet : SOA (ต้นแบบชีต Template ของ Maersk LnS Pre-Invoice) · Billing Detail (ทุกงาน) · Summary
   ยอดทุกชีตมาจากรายการจริงใน INVOICE ของแต่ละ JOB (njacc_invoice_items ผ่าน njacc_invoice_view) ฐานภาษี/ปัดเศษเดียวกับ Billing PDF
   อ่านอย่างเดียว · ไม่แก้ข้อมูล · ไม่เปลี่ยนสถานะเอกสาร · ใบที่ POST แล้วกดได้ทันที ═══ */
var MF947 = '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)', DF947 = "[$-409]d\\-mmm\\-yy",
  HB947 = "FFECECEC", YB947 = "FFFFFF00", TH947 = { style: "thin" },
  BX947 = { top: TH947, left: TH947, bottom: TH947, right: TH947 },
  /* คอลัมน์ J..R ตามต้นแบบ : กลุ่ม MAE = ใบเสร็จชื่อ Maersk Logistics · กลุ่ม CUS = ใบเสร็จชื่อลูกค้า */
  CO947 = [
    { k: "J", c: 10, th: "ค่าขนส่ง", en: "Transport", g: "MAE", wht: "A1" },
    { k: "K", c: 11, th: "ค่ายกตู้", en: "LOLO/GATE", g: "MAE" },
    { k: "L", c: 12, th: "ค่าใช้จ่ายอื่น", en: "Other-VAT", g: "MAE" },
    { k: "M", c: 13, th: "ค่าใช้จ่ายอื่น", en: "Other-NON VAT", g: "MAE", pass: !0 },
    { k: "N", c: 14, th: "ค่าบริการ", en: "Service Charge", g: "MAE", wht: "J1" },
    { k: "O", c: 15, th: "ค่าแรงงาน", en: "Labor Charge", g: "MAE", wht: "J1" },
    { k: "P", c: 16, th: "ค่ายกตู้", en: "LOLO/GATE", g: "CUS" },
    { k: "Q", c: 17, th: "ค่าใช้จ่ายอื่น", en: "Other-VAT", g: "CUS" },
    { k: "R", c: 18, th: "ค่าใช้จ่ายอื่น", en: "Other-NON VAT", g: "CUS", pass: !0 }
  ],
  WD947 = [10, 16.29, 24, 41.14, 22.29, 25.71, 22.71, 10.43, 14, 22.43, 19.86, 21.86, 25.71, 24.29, 21.71, 20.71, 20.71, 25.71, 20.71, 5.57];
function R947(v) { return Math.round(((Number(v) || 0) + Number.EPSILON) * 100) / 100; }
function N947(v) { return v == null || v === "" || isNaN(Number(v)) ? 0 : Number(v); }
function T947(v) { return v == null ? "" : String(v).trim(); }
function D947(v) { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; }
function DS947(v) { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
function U947(list) { let s = [...new Set(list.map(T947).filter(Boolean))]; return s.length === 1 ? s[0] : ""; }
/* ประเภทรายการ -> คอลัมน์ : ADVANCE = ใบเสร็จชื่อลูกค้า (มี VAT = Other-VAT · ไม่มี = Other-NON VAT)
   SERVICE = ใบเสร็จชื่อ Maersk (มี VAT = ค่าบริการ · ไม่มี = Other-NON VAT ฝั่ง Maersk) */
function MP947(it) {
  let adv = String(it && it.charge_kind || "").toUpperCase() === "ADVANCE", v = N947(it && it.vat_amount) !== 0;
  return adv ? (v ? "Q" : "R") : (v ? "N" : "M");
}
function FN947(no) { return "SOA_" + (T947(no) || "DRAFT").replace(/[\\/?*[\]:"<>|]/g, "_") + ".xlsx"; }
/* รวมข้อมูลทุกงานที่เลือก -> โครงยอดของทั้ง 3 Sheet (คำนวณครั้งเดียว · นับค่าใช้จ่ายแต่ละรายการเพียงครั้งเดียว) */
function BD947(ctx) {
  let jobs = (ctx && ctx.jobs || []), gkey = new Map(), order = [], det = [], types = new Map(), warn = [],
    col = {}, vat = {}, wht = {};
  CO947.forEach(c => { col[c.k] = 0; vat[c.k] = 0; wht[c.k] = 0; });
  jobs.forEach((j, ji) => {
    let items = (j.items || []).slice(), per = {}, pv = 0, pw = 0, sv = 0, ad = 0;
    items.forEach(it => {
      let k = MP947(it), amt = N947(it.amount), vt = N947(it.vat_amount), wt = N947(it.wht_amount);
      col[k] = R947(col[k] + amt); vat[k] = R947(vat[k] + vt); wht[k] = R947(wht[k] + wt);
      pv = R947(pv + vt); pw = R947(pw + wt);
      String(it.charge_kind || "").toUpperCase() === "ADVANCE" ? ad = R947(ad + amt) : sv = R947(sv + amt);
      let ck = T947(j.company_invoice) + "\0" + T947(it.code) + "\0" + T947(it.description);
      if (!gkey.has(ck)) { gkey.set(ck, { comp: T947(j.company_invoice), code: T947(it.code), desc: T947(it.description), col: k, amt: 0, vat: 0, wht: 0, qty: 0, n: 0, dates: [], bk: [], cn: [], cs: [] }); order.push(ck); }
      let g = gkey.get(ck);
      g.amt = R947(g.amt + amt); g.vat = R947(g.vat + vt); g.wht = R947(g.wht + wt);
      g.qty = R947(g.qty + (it.qty == null || it.qty === "" ? 1 : N947(it.qty))); g.n++;
      g.dates.push(j.date); g.bk.push(j.booking_no); g.cn.push(j.container_no); g.cs.push(j.container_size);
      let tk = T947(it.code) + "\0" + T947(it.description);
      types.has(tk) || types.set(tk, { code: T947(it.code), desc: T947(it.description), kind: String(it.charge_kind || "").toUpperCase(), col: k, amt: 0, vat: 0, wht: 0, qty: 0, n: 0 });
      let t = types.get(tk);
      t.amt = R947(t.amt + amt); t.vat = R947(t.vat + vt); t.wht = R947(t.wht + wt);
      t.qty = R947(t.qty + (it.qty == null || it.qty === "" ? 1 : N947(it.qty))); t.n++;
      per[tk] = R947((per[tk] || 0) + amt);
    });
    /* ตรวจย้อน : ยอดรายการของ JOB ต้องเท่ากับยอดในใบวางบิล (ชุดเดียวกับ Preview PDF)
       เทียบเฉพาะช่องที่ใบวางบิลมีค่าจริง — แถวที่ยังไม่มี snapshot จะข้ามการเทียบ ไม่แจ้งเตือนเท็จ */
    let ss = j.snap || {}, hv = k => ss[k] != null && ss[k] !== "",
      d1 = hv("service") ? R947(sv - N947(ss.service)) : 0, d2 = hv("advance") ? R947(ad - N947(ss.advance)) : 0,
      d3 = hv("vat") ? R947(pv - N947(ss.vat)) : 0, d4 = hv("wht") ? R947(pw - N947(ss.wht)) : 0;
    (d1 || d2 || d3 || d4) && warn.push(T947(j.job_no) || "(JOB)");
    det.push({ j, per, sv, ad, vat: pv, wht: pw, diff: !!(d1 || d2 || d3 || d4) });
  });
  let soa = order.map(k => gkey.get(k)).map(g => Object.assign({}, g, {
    date: U947(g.dates), booking: U947(g.bk), cont: U947(g.cn), size: U947(g.cs)
  }));
  let before = R947(CO947.reduce((a, c) => a + col[c.k], 0)),
    tvat = R947(CO947.reduce((a, c) => a + vat[c.k], 0)),
    twht = R947(CO947.reduce((a, c) => a + wht[c.k], 0));
  return {
    soa, det, warn, col, vat, wht,
    types: [...types.values()],
    jobCount: new Set(jobs.map(j => T947(j.job_no)).filter(Boolean)).size,
    totals: { before, vat: tvat, after: R947(before + tvat), wht: twht, net: R947(before + tvat - twht) }
  };
}
function ST947(ws, ad, v, o) { let c = ws.getCell(ad); if (v !== void 0) c.value = v === "" ? null : v; o && Object.assign(c, o); return c; }
function FT947(sz, b) { return { name: "Calibri", size: sz, bold: !!b }; }
function FL947(argb) { return { type: "pattern", pattern: "solid", fgColor: { argb } }; }
/* Sheet 1 — SOA : โครงเดียวกับชีต "Template" ของไฟล์ต้นแบบ (หัวเอกสาร · ข้อมูลลูกค้า · หัวตารางไทย–อังกฤษ 3 แถว
   · กลุ่มค่าใช้จ่ายตามชื่อผู้รับใบเสร็จ · ช่องลงชื่อผู้วางบิล / ผู้รับวางบิล)
   แถวยอดรวมใช้สูตร =SUM เพื่อให้ตรวจย้อนได้ · แถว VAT / WHT ใช้ยอดจริงจากรายการใน INVOICE (ไม่ใช้สูตรอัตรา
   เพื่อให้ตรงกับ Billing PDF ทุกบาท แม้รายการจะมีอัตราต่างกัน) */
function S1947(wb, ctx, d) {
  let ws = wb.addWorksheet("SOA", { views: [{ showGridLines: !1 }], pageSetup: { orientation: "landscape", fitToPage: !0, fitToWidth: 1, fitToHeight: 0 } });
  WD947.forEach((w, i) => { ws.getColumn(i + 1).width = w; });
  ["A1:U1", "A2:U2", "A3:U3", "C5:F5", "P4:S4", "P5:Q5", "R5:S5", "P6:Q6", "R6:S6", "P7:Q7", "R7:S7", "P8:Q8", "R8:S8"].forEach(r => ws.mergeCells(r));
  let V = ctx.vendor || {}, C = ctx.customer || {};
  [[1, "VENDOR Name : " + T947(V.name)], [2, "Address : " + T947(V.addr)], [3, "Tax ID : " + T947(V.taxId)]].forEach(([r, t]) => {
    ws.getRow(r).height = 28.15; ST947(ws, "A" + r, t, { font: FT947(18, !0), alignment: { horizontal: "center", vertical: "middle", wrapText: !0 } });
  });
  ws.getRow(4).height = 15.75;
  ST947(ws, "P4", "BILLING NOTE", { font: FT947(18, !0), fill: FL947(YB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  let hd = [[5, "Customer :", C.name, "Invoice no. ", T947(ctx.noteNo)],
  [6, "Address :", C.address, "Invoice Date : ", D947(ctx.billingDate)],
  [7, "Tel :", C.phone, "Due Date :", D947(ctx.submitDate)],
  [8, "Tax ID :", C.taxId, "Kevin / PO No. :", T947(ctx.jobOwner) || T947(ctx.caseNo)]];
  hd.forEach(([r, la, lv, ra, rv]) => {
    ws.getRow(r).height = 27;
    ST947(ws, "A" + r, la, { font: FT947(16), alignment: { vertical: "middle" } });
    ST947(ws, "C" + r, T947(lv), { font: FT947(16), alignment: { horizontal: "left", vertical: "middle", wrapText: !0 } });
    ST947(ws, "P" + r, ra, { font: FT947(14), border: BX947, alignment: { horizontal: "left", vertical: "middle" } });
    let c = ST947(ws, "R" + r, rv === "" || rv == null ? null : rv, { font: FT947(14), border: BX947, alignment: { horizontal: "center", vertical: "middle", wrapText: !0 } });
    rv instanceof Date && (c.numFmt = DF947);
  });
  ws.getRow(9).height = 15.75;
  [10, 11, 12].forEach(r => { ws.getRow(r).height = 15.75; });
  let L = ["ลำดับที่", "วันที่ทำงาน", "ชื่อลูกค้า", "รายการ", "เลขที่ใบจอง", "เส้นทาง(จาก-ถึง)", "หมายเลขตู้", "ขนาดตู้", "จำนวน"],
    E = ["No.", "Date", "Customer", "Description", "Booking no. ", "Routing", "Container No.", "Size", "Quantity"];
  L.forEach((t, i) => { ws.mergeCells(10, i + 1, 11, i + 1); ST947(ws, ws.getCell(10, i + 1).address, t, { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } }); });
  E.forEach((t, i) => ST947(ws, ws.getCell(12, i + 1).address, t, { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } }));
  ws.mergeCells("J10:O10"); ws.mergeCells("P10:R10");
  ST947(ws, "J10", "ใบเสร็จชื่อ Maersk Logistics", { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  ST947(ws, "P10", "ใบเสร็จชื่อลูกค้า", { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  CO947.forEach(c => {
    ST947(ws, c.k + "11", c.th, { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
    ST947(ws, c.k + "12", c.en, { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  });
  ws.mergeCells("S10:S11");
  ST947(ws, "S10", "ยอดรวม", { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  ST947(ws, "S12", "Total Amount", { font: FT947(13, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  let r0 = 13, r = r0;
  d.soa.forEach((g, i) => {
    ws.getRow(r).height = 30;
    let cells = [i + 1, D947(g.date), g.comp, g.desc, g.booking, "", g.cont, g.size, g.qty || null];
    cells.forEach((v, k) => {
      let c = ST947(ws, ws.getCell(r, k + 1).address, v === "" || v == null ? null : v, { font: FT947(14), border: BX947, alignment: { horizontal: k === 3 ? "left" : "center", vertical: "middle" } });
      k === 1 && v instanceof Date && (c.numFmt = DF947);
    });
    CO947.forEach(c => ST947(ws, c.k + r, c.k === g.col ? g.amt : null, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { horizontal: "center", vertical: "middle" } }));
    ST947(ws, "S" + r, { formula: "SUM(J" + r + ":R" + r + ")" }, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { horizontal: "center", vertical: "middle" } });
    r++;
  });
  let rl = r - 1, sk = n => d.soa.length ? "SUM(" + n + r0 + ":" + n + rl + ")" : "0";
  r++;                                                            /* แถวว่าง 1 แถว เหมือนต้นแบบ */
  let tb = r, tag = (rw, lb, code) => {
    ws.getRow(rw).height = 36.75;
    ws.mergeCells(rw, 7, rw, 8);
    ST947(ws, "G" + rw, lb, { font: FT947(16, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "left", vertical: "middle" } });
    ST947(ws, "I" + rw, code === void 0 ? null : code, { font: FT947(16), fill: code ? FL947(HB947) : void 0, border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  };
  tag(tb, "Total (Before Vat)");
  ST947(ws, "I" + tb, { formula: sk("I") }, { font: FT947(16, !0), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  CO947.forEach(c => ST947(ws, c.k + tb, { formula: sk(c.k) }, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } }));
  ST947(ws, "S" + tb, { formula: "SUM(J" + tb + ":R" + tb + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let grp = [["1I", ["J"], 0], ["1J", ["P", "Q"], 1], ["1E", ["K", "L"], 0], ["1F", ["N", "O"], 0]], gr = {};
  grp.forEach(([code, ks, inc], x) => {
    let rw = tb + 1 + x; gr[code] = rw; tag(rw, "", code);
    CO947.forEach(c => {
      let on = ks.indexOf(c.k) >= 0;
      ST947(ws, c.k + rw, on ? (inc ? R947(d.col[c.k] + d.vat[c.k]) : { formula: c.k + tb }) : null, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
    });
    ST947(ws, "S" + rw, { formula: "SUM(J" + rw + ":R" + rw + ")" }, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  });
  let rv = tb + 5; tag(rv, "VAT 7%");
  CO947.forEach(c => ST947(ws, c.k + rv, c.g === "MAE" && d.vat[c.k] ? d.vat[c.k] : null, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } }));
  ST947(ws, "S" + rv, { formula: "SUM(J" + rv + ":R" + rv + ")" }, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let ra = tb + 6; tag(ra, "Total (After VAT)");
  ST947(ws, "I" + ra, { formula: sk("I") }, { font: FT947(16, !0), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  CO947.forEach(c => ST947(ws, c.k + ra, { formula: c.pass ? c.k + tb : "SUM(" + c.k + (tb + 1) + ":" + c.k + rv + ")" }, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } }));
  ST947(ws, "S" + ra, { formula: "SUM(J" + ra + ":R" + ra + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let rw2 = tb + 7; tag(rw2, "WHT 1% / 3%");
  CO947.forEach(c => ST947(ws, c.k + rw2, d.wht[c.k] ? d.wht[c.k] : null, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } }));
  ST947(ws, "S" + rw2, { formula: "SUM(J" + rw2 + ":R" + rw2 + ")" }, { font: FT947(14, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let rc = tb + 8; tag(rc, "WHT Code");
  CO947.forEach(c => ST947(ws, c.k + rc, c.wht && d.wht[c.k] ? c.wht : null, { font: FT947(14, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } }));
  let rn = tb + 9; tag(rn, "Total (After WHT)");
  CO947.forEach(c => ST947(ws, c.k + rn, { formula: c.k + ra + "-" + c.k + rw2 }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } }));
  ST947(ws, "S" + rn, { formula: "SUM(J" + rn + ":R" + rn + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  ws.mergeCells(tb, 1, rn, 6);
  ST947(ws, "A" + tb, "REMARK : Billing Note no. " + T947(ctx.noteNo) + " · " + d.jobCount + " JOB · " + d.soa.length + " ประเภทรายการ" + (d.warn.length ? " · ⚠ ตรวจยอด JOB : " + d.warn.join(", ") : ""), { font: FT947(14), alignment: { horizontal: "left", vertical: "top", wrapText: !0 } });
  let s1 = rn + 2;
  [[11, "ผู้วางบิล"], [16, "ผู้รับวางบิล"]].forEach(([cc, t]) => {
    ST947(ws, ws.getCell(s1, cc).address, t, { font: FT947(14, !0), alignment: { horizontal: "center", vertical: "middle" } });
    ST947(ws, ws.getCell(s1 + 1, cc).address, "ลงชื่อ", { font: FT947(14), alignment: { horizontal: "center", vertical: "middle" } });
    ST947(ws, ws.getCell(s1 + 2, cc).address, "วันที่", { font: FT947(14), alignment: { horizontal: "center", vertical: "middle" } });
  });
  ws.getRow(s1 + 1).height = 28.5; ws.getRow(s1 + 2).height = 30;
  return { rowFirst: r0, rowLast: rl, rowTotal: tb, rowVat: rv, rowAfter: ra, rowWht: rw2, rowNet: rn };
}
/* Sheet 2 — Billing Detail : ทุกงานตามลำดับใน Billing PDF · 1 คอลัมน์ต่อ 1 ประเภทค่าใช้จ่าย
   ตรวจย้อนจากยอดในชีต SOA -> JOB -> Invoice ต้นทางได้ */
function S2947(wb, ctx, d) {
  let ws = wb.addWorksheet("Billing Detail", { views: [{ state: "frozen", xSplit: 2, ySplit: 1 }] }),
    tp = d.types.map(t => ({ k: T947(t.code) + "\0" + T947(t.desc), h: (t.desc || t.code || "-") + (t.code ? " [" + t.code + "]" : "") })),
    H = ["ลำดับ", "เลขที่งาน", "Customer Job No.", "ลูกค้า", "ชื่อบริษัท", "Invoice No.", "House B/L", "ประเภทงาน", "LOT", "โหมด", "วันที่งาน", "USER"]
      .concat(tp.map(x => x.h))
      .concat(["ยอดก่อน VAT", "VAT", "ยอดรวม VAT", "WHT", "ยอดสุทธิหลังหัก WHT"]),
    nF = 12, nT = tp.length, money = [], hr = ws.addRow(H);
  for (let i = nF + 1; i <= nF + nT + 5; i++) money.push(i);
  d.det.forEach((x, i) => {
    let j = x.j, before = R947(x.sv + x.ad),
      row = [i + 1, T947(j.job_no) || "-", T947(j.customer_job_no) || "-", T947(j.customer_name) || "-", T947(j.company_invoice) || "-",
      T947(j.invoice_no) || "-", T947(j.house_bl_no) || "-", T947(j.job_category) || "-", T947(j.lot_no) || "-", T947(j.data_type) || "-",
      DS947(j.date) || "-", T947(j.user) || "-"]
        .concat(tp.map(t => N947(x.per[t.k])))
        .concat([before, x.vat, R947(before + x.vat), x.wht, R947(before + x.vat - x.wht)]);
    ws.addRow(row);
  });
  let lr = ws.rowCount + 1, sumAt = c => ({ formula: "SUM(" + ws.getColumn(c).letter + "2:" + ws.getColumn(c).letter + (lr - 1) + ")" }),
    tot = new Array(H.length).fill(null);
  tot[0] = "รวม"; d.det.length && money.forEach(c => { tot[c - 1] = sumAt(c); });
  ws.addRow(tot);
  ws.columns.forEach((c, i) => { c.width = i === 0 ? 7 : i < nF ? [0, 18, 20, 30, 30, 18, 18, 18, 12, 14, 13, 14][i] || 16 : 20; });
  for (let r = 1; r <= lr; r++) for (let c = 1; c <= H.length; c++) {
    let p = ws.getCell(r, c);
    p.font = FT947(11, r === 1 || r === lr); p.border = BX947;
    r === 1 ? (p.fill = FL947(YB947), p.alignment = { horizontal: "center", vertical: "middle", wrapText: !0 }) : money.indexOf(c) >= 0 && (p.numFmt = MF947);
  }
  ws.getRow(1).height = 32;
  return { cols: tp.length, rows: d.det.length };
}
/* Sheet 3 — Summary : หัวใบวางบิล + จำนวน JOB ไม่ซ้ำ + สรุปยอดแยกตามประเภทค่าใช้จ่าย + 5 ยอดรวม */
function S3947(wb, ctx, d) {
  let ws = wb.addWorksheet("Summary", { views: [{ showGridLines: !1 }] }), r = 1,
    put = (lb, v, o) => { let a = ws.getCell(r, 2), b = ws.getCell(r, 3); a.value = lb; a.font = FT947(11, !0); a.alignment = { vertical: "middle" }; b.value = v === "" || v == null ? null : v; b.font = FT947(11, !!(o && o.b)); b.alignment = { horizontal: o && o.m ? "right" : "left", vertical: "middle" }; o && o.m && (b.numFmt = MF947); r++; return b; };
  ws.getColumn(1).width = 3; ws.getColumn(2).width = 34; ws.getColumn(3).width = 44; ws.getColumn(4).width = 18; ws.getColumn(5).width = 18; ws.getColumn(6).width = 18; ws.getColumn(7).width = 18;
  ws.getCell("B" + r).value = "SUMMARY — EXCEL SOA"; ws.getCell("B" + r).font = FT947(16, !0); r += 2;
  put("Billing Note No.", T947(ctx.noteNo) || "-");
  put("วันที่ใบวางบิล", DS947(ctx.billingDate) || "-");
  put("ชื่อลูกค้า", T947(ctx.customer && ctx.customer.name) || "-");
  put("จำนวน JOB (ไม่ซ้ำ)", d.jobCount);
  put("จำนวนรายการที่ส่งออก", d.det.length);
  r++;
  let h0 = r, H = ["ประเภทค่าใช้จ่าย", "รหัส", "กลุ่ม", "จำนวน", "ยอดก่อน VAT", "VAT", "WHT"];
  H.forEach((t, i) => { let c = ws.getCell(h0, i + 2); c.value = t; c.font = FT947(11, !0); c.fill = FL947(YB947); c.border = BX947; c.alignment = { horizontal: "center", vertical: "middle", wrapText: !0 }; });
  r++;
  d.types.forEach(t => {
    let cc = CO947.filter(x => x.k === t.col)[0], vals = [t.desc || t.code || "-", t.code || "-", (cc ? (cc.g === "MAE" ? "ใบเสร็จชื่อ Maersk Logistics" : "ใบเสร็จชื่อลูกค้า") + " · " + cc.en : "-"), t.qty, t.amt, t.vat, t.wht];
    vals.forEach((v, i) => { let c = ws.getCell(r, i + 2); c.value = v; c.font = FT947(11); c.border = BX947; i >= 4 && (c.numFmt = MF947); i === 3 && (c.alignment = { horizontal: "center" }); });
    r++;
  });
  let le = r - 1, sm = col => d.types.length ? { formula: "SUM(" + col + (h0 + 1) + ":" + col + le + ")" } : 0;
  ["รวม", "", "", sm("E"), sm("F"), sm("G"), sm("H")].forEach((v, i) => {
    let c = ws.getCell(r, i + 2); c.value = v === "" ? null : v; c.font = FT947(11, !0); c.border = BX947; c.fill = FL947(HB947); i >= 4 && (c.numFmt = MF947); i === 3 && (c.alignment = { horizontal: "center" });
  });
  let rt = r; r += 2;
  put("ยอดก่อน VAT", { formula: "F" + rt }, { m: !0, b: !0 });
  put("VAT", { formula: "G" + rt }, { m: !0, b: !0 });
  put("ยอดรวม VAT", { formula: "F" + rt + "+G" + rt }, { m: !0, b: !0 });
  put("WHT", { formula: "H" + rt }, { m: !0, b: !0 });
  put("ยอดสุทธิหลังหัก WHT", { formula: "F" + rt + "+G" + rt + "-H" + rt }, { m: !0, b: !0 });
  d.warn.length && (r++, put("⚠ JOB ที่ยอดรายการไม่ตรงกับใบวางบิล", d.warn.join(", ")));
  return { rowTotal: rt };
}
async function WB947(ctx, ExcelJS) {
  let d = BD947(ctx), wb = new ExcelJS.Workbook();
  wb.calcProperties = wb.calcProperties || {}; wb.calcProperties.fullCalcOnLoad = !0;
  let a = S1947(wb, ctx, d), b = S2947(wb, ctx, d), c = S3947(wb, ctx, d);
  try { wb.views = [{ activeTab: 0, firstSheet: 0, visibility: "visible" }] } catch { }
  return { wb, data: d, map: { soa: a, detail: b, summary: c }, fileName: FN947(ctx.noteNo) };
}
function UN947(s) { let e = String(s == null ? "" : s).trim().split(/\s+/).filter(Boolean), P = ["นาย", "นาง", "นางสาว", "น.ส.", "น.ส", "mr", "mr.", "mrs", "mrs.", "ms", "ms.", "miss"]; for (; e.length > 1 && P.indexOf(e[0].toLowerCase()) >= 0;) e.shift(); return e[0] || ""; }
function AU947(t) {   /* คอลัมน์ USER = ชุดเดียวกับหน้า Billing PDF (V.638) */
  if (t && ("acc_user_name" in t || "acc_user_nickname" in t)) return T947(t.acc_user_nickname) || UN947(t.acc_user_name) || "";
  return T947(t && t.created_by_nickname) || UN947(t && t.created_by_name) || "";
}
/* โหลดข้อมูลงานที่เลือก -> สร้างไฟล์ -> ดาวน์โหลด · อ่านอย่างเดียว ไม่เขียนกลับ ไม่เปลี่ยนสถานะเอกสาร
   อ่านไม่ครบ = ยกเลิกการส่งออก (ไม่ปล่อยไฟล์ที่ยอดคลาดเคลื่อน) */
async function exportBillingSoa947(o = {}) {
  let rows = (o.rows || []).filter(x => x && x.id);
  if (!rows.length) throw new Error("กรุณาเลือกงานอย่างน้อย 1 งาน");
  let pg = typeof o.onProgress == "function" ? o.onProgress : () => { }, dm = new Map(), im = new Map(), bad = [], k = 0, m = 0;
  pg("กำลังอ่านข้อมูลงาน 0 / " + rows.length);
  await PL651(rows, 6, async w => {
    try { let d = await JD651(w.id); if (!d || typeof d != "object") throw new Error("x"); dm.set(String(w.id), d) }
    catch { bad.push(T947(w.job_no) || String(w.id)) }
    finally { k++; pg("กำลังอ่านข้อมูลงาน " + k + " / " + rows.length) }
  });
  if (bad.length) throw new Error("อ่านข้อมูลงานไม่สำเร็จ : " + bad.slice(0, 10).join(", ") + (bad.length > 10 ? " …" : ""));
  let ids = [...new Set([...dm.values()].map(d => d && d.invoice_id).filter(Boolean).map(String))];
  pg("กำลังอ่านรายการ INVOICE 0 / " + ids.length);
  await PL651(ids, 6, async id => {
    try { let v = await RPC947("njacc_invoice_view", { p_id: id }); if (!v || !Array.isArray(v.items)) throw new Error("x"); im.set(String(id), v) }
    catch { bad.push("INVOICE " + id) }
    finally { m++; pg("กำลังอ่านรายการ INVOICE " + m + " / " + ids.length) }
  });
  if (bad.length) throw new Error("อ่านรายการ INVOICE ไม่สำเร็จ — ยกเลิกการส่งออก เพื่อไม่ให้ยอดคลาดเคลื่อน");
  let cu = null, nv = [], P = (a, b2) => a != null && a !== "" ? a : b2,
    jobs = rows.map(w => {
      let d = dm.get(String(w.id)) || {}, iv = d.invoice_id ? im.get(String(d.invoice_id)) : null;
      iv && iv.customer && !cu && (cu = { name: iv.customer.name, address: iv.customer.address, phone: iv.customer.phone, taxId: iv.customer.tax_id });
      iv || nv.push(T947(w.job_no) || T947(d.job_no) || String(w.id));
      return {
        job_no: P(w.job_no, d.job_no), customer_job_no: P(w.customer_job_no, d.customer_job_no),
        customer_name: P(w.customer_name, d.customer_name), company_invoice: P(w.company_invoice, d.company_invoice),
        invoice_no: P(w.invoice_no, iv && iv.invoice_no), house_bl_no: P(w.house_bl_no, d.house_bl_no),
        job_category: P(w.job_category, d.job_category), lot_no: d.lot_no,
        data_type: P(w.data_type, d.data_type), date: P(w.date, d.job_date), user: AU947(w),
        booking_no: d.booking_no, container_no: d.container_no, container_size: d.container_size,
        snap: { service: w.service_amount, advance: w.advance_amount, vat: w.vat_amount, wht: w.wht_amount },
        items: iv && Array.isArray(iv.items) ? iv.items : []
      };
    });
  pg("กำลังสร้าง Excel…");
  let X = o.ExcelJS || await h(),
    r = await WB947({
      noteNo: o.noteNo, billingDate: o.billingDate, submitDate: o.submitDate, template: o.template,
      jobOwner: o.jobOwner, caseNo: o.caseNo, vendor: o.vendor || {}, customer: cu || {}, jobs
    }, X);
  if (o.noDownload947 !== !0) {
    let buf = await r.wb.xlsx.writeBuffer(), bl = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
      u = URL.createObjectURL(bl), a = document.createElement("a");
    a.href = u; a.download = r.fileName; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 6e3);
  }
  return { fileName: r.fileName, rows: jobs.length, jobCount: r.data.jobCount, types: r.data.types.length, warn: r.data.warn, noInvoice: nv, totals: r.data.totals, wb: r.wb };
}
/* ══ V.947 BUILD END ══ */
export{x as SOA_ROWS,_ as SOA_ROW_FIRST,S as SOA_ROW_LAST,R as SOA_SAMPLE_CELLS,A as buildSoaWorkbook,y as exportSoa,N as soaFileName,b as soaSheetName,BM651 as buildSoaMultiWorkbook,FN651 as soaMultiFileName,openSoaMulti,exportBillingSoa947,BD947 as buildBillingSoaData947,WB947 as buildBillingSoaWorkbook947,FN947 as billingSoaFileName947};

/* \u2550\u2550\u2550 V.665 \u00B7 EXCEL SOA (1 \u0E44\u0E1F\u0E25\u0E4C \u0E2B\u0E25\u0E32\u0E22 Sheet) : \u0E41\u0E15\u0E48\u0E25\u0E30 Sheet = \u0E1C\u0E25 EXPORT EXCEL \u0E20\u0E32\u0E22\u0E43\u0E19 JOB \u0E17\u0E38\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23
   \u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38\u0E40\u0E2A\u0E49\u0E19\u0E02\u0E32\u0E14 : CP651 \u0E15\u0E31\u0E49\u0E07 model + mergeCells \u0E43\u0E2B\u0E21\u0E48 \u2192 ExcelJS \u0E25\u0E49\u0E32\u0E07\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E23\u0E2D\u0E07\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07 Merge (\u0E40\u0E0A\u0E48\u0E19 A11:I11 \u0E40\u0E2A\u0E49\u0E19\u0E25\u0E48\u0E32\u0E07\u0E2B\u0E31\u0E27\u0E15\u0E32\u0E23\u0E32\u0E07 \u00B7 Q4:S8 \u0E01\u0E23\u0E2D\u0E1A INVOICE \u00B7 H25:H34 \u00B7 \u0E01\u0E23\u0E2D\u0E1A REMARK)
   \u0E41\u0E01\u0E49 : \u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01 style \u0E02\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E08\u0E32\u0E01 Sheet \u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A (buildSoaWorkbook) \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E15\u0E23\u0E07\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E40\u0E14\u0E34\u0E21 \u2014 \u0E44\u0E21\u0E48\u0E40\u0E15\u0E34\u0E21 / \u0E44\u0E21\u0E48 Hardcode \u0E40\u0E2A\u0E49\u0E19\u0E40\u0E2D\u0E07 \u2550\u2550\u2550 */
function ST665(w,src){if(!w||!src)return w;src.eachRow({includeEmpty:!0},(r,rn)=>{r.eachCell({includeEmpty:!0},(c,cn)=>{let st=c.style;if(!st)return;let k=JSON.stringify(st),t=w.getRow(rn).getCell(cn);JSON.stringify(t.style||{})!==k&&(t.style=JSON.parse(k))})});return w}
