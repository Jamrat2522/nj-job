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

/* ══ V.951 BUILD START ══ */
/* ═══ V.947 (local947) · ACCOUNTING → BILLING → Billing PDF : ปุ่ม 📗 EXCEL SOA (ซ้ายปุ่ม "ยกเลิก")
   โคลนความสามารถ EXPORT EXCEL SOA จาก ACCOUNTING → SERVICE · ใช้ชุดงานเดียวกับ Preview PDF ([...g.values()] = ทุกงานที่เลือก รวมหน้าอื่น)
   1 ไฟล์ 3 Sheet (V.948) : Summary → SOA → Report · ชีต SOA ตรงแม่แบบ Maersk LnS Pre-Invoice NJ Calcomp 100% (V.949) · วันที่ทำงานทุกแถว (V.950) · ชีต Summary อ่านครบไม่ทับกัน (V.951 · local951)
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
/* V.950 : วันที่ทำงานของรายการ = วันแรกสุดของ JOB ที่ประกอบเป็นรายการนั้น
   (1 รายการใน SOA รวมหลาย JOB ที่อาจทำงานคนละวัน — ใช้วันแรกสุดเพื่อให้ทุกแถวที่มีรายการมีวันที่เสมอ) */
function MN949(list) { let s = (list || []).map(T947).filter(Boolean).sort(); return s.length ? s[0] : ""; }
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
    date: MN949(g.dates), booking: U947(g.bk), cont: U947(g.cn), size: U947(g.cs)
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
/* ═══ V.949 · Sheet 2 — SOA : ใช้ชีต "Template" ของไฟล์แม่แบบ Maersk LnS Pre-Invoice NJ Calcomp เป็นต้นแบบ 100%
   หัวเอกสาร INVOICE (P4:S4) · Kevin / PO No. (P8:Q8) หัวข้อคงไว้ แต่ค่า R8:S8 เว้นว่างเสมอ
   พื้นที่รายการแถว 13–20 คงไว้ครบ (รายการน้อยกว่านั้นเว้นแถวที่เหลือ) ส่วนสรุปจึงเริ่มแถว 22 เสมอ
   รายการเกิน 8 แถว = ขยายพื้นที่และช่วงสูตรให้ครบเอง · ช่องลงชื่อถัดจากส่วนสรุป 2 แถว
   แถว VAT / WHT ใช้ยอดจริงจากรายการใน INVOICE (ไม่ใช้สูตรอัตรา) เพื่อให้ตรงกับ Billing PDF ทุกบาท ═══ */
var GY949 = "FF7F7F7F",                                  /* สีเทาช่องที่ไม่เกี่ยวข้อง ตามแม่แบบ */
  CN949 = { "CAL-COMP ELECTRONICS (THAILAND) PUBLIC COMPANY LIMITED": "CAL-COMP" },   /* ชื่อย่อเฉพาะตอน Export */
  GP949 = [["1I", ["J"], 0], ["1J", ["P", "Q"], 1], ["1E", ["K", "L"], 0], ["1F", ["N", "O"], 0]],
  VA949 = ["K", "L", "N", "O"],                          /* แถว VAT 7% : ช่องที่ใช้งาน */
  WA949 = ["J", "N", "O"];                               /* แถว WHT : ช่องที่ใช้งาน */
function SN949(v) { let t = T947(v); return CN949[t.toUpperCase().replace(/\s+/g, " ")] || t; }
function S1947(wb, ctx, d) {
  let ws = wb.addWorksheet("SOA", {
    views: [{ showGridLines: !1, zoomScale: 60 }],
    pageSetup: { orientation: "landscape", fitToPage: !0, fitToWidth: 1, fitToHeight: 0, horizontalCentered: !1, margins: { left: .7086614173228347, right: .7086614173228347, top: .7480314960629921, bottom: .7480314960629921, header: 0, footer: 0 } }
  });
  WD947.forEach((w, i) => { ws.getColumn(i + 1).width = w; });
  ["A1:U1", "A2:U2", "A3:U3", "C5:F5", "P4:S4", "P5:Q5", "R5:S5", "P6:Q6", "R6:S6", "P7:Q7", "R7:S7", "P8:Q8", "R8:S8"].forEach(r => ws.mergeCells(r));
  let V = ctx.vendor || {}, C = ctx.customer || {};
  [[1, "VENDOR Name : " + T947(V.name)], [2, "Address : " + T947(V.addr)], [3, "Tax ID : " + T947(V.taxId)]].forEach(([r, t]) => {
    ws.getRow(r).height = 28.15; ST947(ws, "A" + r, t, { font: FT947(24, !0), alignment: { horizontal: "center", vertical: "middle", wrapText: !0 } });
  });
  ws.getRow(4).height = 15.75;
  ST947(ws, "P4", "INVOICE", { font: FT947(18, !0), fill: FL947(YB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  /* R8:S8 (Kevin / PO No.) เว้นว่างเสมอ — ไม่ดึง JOB OWNER CODE มาใส่ */
  let hd = [[5, "Customer :", C.name, "Invoice no. ", T947(ctx.noteNo)],
  [6, "Address :", C.address, "Invoice Date : ", D947(ctx.billingDate)],
  [7, "Tel :", C.phone, "Due Date :", null],
  [8, "Tax ID :", C.taxId, "Kevin / PO No. :", null]];
  hd.forEach(([r, la, lv, ra, rv]) => {
    ws.getRow(r).height = 27;
    ST947(ws, "A" + r, la, { font: FT947(22), alignment: { vertical: "middle" } });
    ST947(ws, "C" + r, T947(lv), { font: FT947(22, r === 8), alignment: { horizontal: "left", vertical: "middle", wrapText: r === 5 } });   /* ตัดบรรทัดเฉพาะ C5 ที่รวมเซลล์ C5:F5 — แถวอื่นปล่อยข้อความล้นเหมือนแม่แบบ */
    ST947(ws, "P" + r, ra, { font: FT947(18), border: BX947, alignment: { horizontal: "left", vertical: "middle" } });
    let c = ST947(ws, "R" + r, rv === "" || rv == null ? null : rv, { font: FT947(18), border: BX947, alignment: { horizontal: "center", vertical: "middle", wrapText: !0 } });
    rv instanceof Date && (c.numFmt = "[$-409]d\\-mmm\\-yyyy");
  });
  [9, 10, 11, 12].forEach(r => { ws.getRow(r).height = 15.75; });
  let L = ["ลำดับที่", "วันที่ทำงาน", "ชื่อลูกค้า", "รายการ", "เลขที่ใบจอง", "เส้นทาง(จาก-ถึง)", "หมายเลขตู้", "ขนาดตู้", "จำนวน"],
    E = ["No.", "Date", "Customer", "Description", "Booking no. ", "Routing", "Container No.", "Size", "Quantity"],
    BR = (t, l, b, r) => ({ top: t ? TH947 : void 0, left: l ? TH947 : void 0, bottom: b ? TH947 : void 0, right: r ? TH947 : void 0 }),
    HS = (t, l, b, r) => ({ font: FT947(13, !0), fill: FL947(HB947), border: BR(t, l, b, r), alignment: { horizontal: "center", vertical: "middle" } });
  /* แถบหัวตาราง 3 แถว : เส้นคั่นใต้แถวกลุ่ม (J10:R10) และใต้แถว 12 เท่านั้น — คอลัมน์ A–I รวมเซลล์ 10:11 เหมือนแม่แบบ
     หมายเหตุ : ห้ามเขียนค่าลงเซลล์ลูกของช่วงที่ merge ไว้ เพราะจะไปทับค่าของเซลล์แม่ */
  L.forEach((t, i) => { ws.mergeCells(10, i + 1, 11, i + 1); ST947(ws, ws.getCell(10, i + 1).address, t, HS(1, 1, 0, 1)); ST947(ws, ws.getCell(12, i + 1).address, E[i], HS(0, 1, 1, 1)); });
  ws.mergeCells("J10:O10"); ws.mergeCells("P10:R10");   /* S10 / S11 / S12 ไม่รวมเซลล์ — ตามแม่แบบ */
  ST947(ws, "J10", "ใบเสร็จชื่อ Maersk Logistics", HS(1, 1, 1, 1));
  ST947(ws, "P10", "ใบเสร็จชื่อลูกค้า", HS(1, 1, 1, 1));
  ST947(ws, "S10", "ยอดรวม", HS(1, 1, 0, 1)); ST947(ws, "S11", null, HS(0, 1, 0, 1)); ST947(ws, "S12", "Total Amount", HS(0, 1, 1, 1));
  CO947.forEach(c => { ST947(ws, c.k + "11", c.th, HS(0, 1, 0, 1)); ST947(ws, c.k + "12", c.en, HS(0, 1, 1, 1)); });
  let r0 = 13, n = d.soa.length, rl = Math.max(r0 + 7, r0 + n - 1);   /* คงพื้นที่รายการ 8 แถว (13–20) เป็นอย่างน้อย */
  for (let r = r0; r <= rl; r++) {
    let g = d.soa[r - r0] || null;
    ws.getRow(r).height = 30;
    let cells = g ? [r - r0 + 1, D947(g.date), SN949(g.comp), g.desc, g.booking, "", g.cont, g.size, g.qty || null] : [null, null, null, null, null, null, null, null, null];
    cells.forEach((v, k) => {
      let c = ST947(ws, ws.getCell(r, k + 1).address, v === "" || v == null ? null : v, { font: FT947(14), border: BX947, alignment: { horizontal: k === 3 ? "left" : "center", vertical: "middle" } });
      k === 1 && (c.numFmt = DF947);
    });
    CO947.forEach(c => ST947(ws, c.k + r, g && c.k === g.col ? g.amt : null, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { horizontal: "center", vertical: "middle" } }));
    ST947(ws, "S" + r, { formula: "SUM(J" + r + ":R" + r + ")" }, { font: FT947(14), border: BX947, numFmt: MF947, alignment: { horizontal: "center", vertical: "middle" } });
  }
  ws.getRow(rl + 1).height = 15.75;                                   /* แถวว่าง 1 แถว เหมือนแม่แบบ */
  let tb = rl + 2, sk = x => "SUM(" + x + r0 + ":" + x + rl + ")",
    GC = (rw, on, val, f, bold) => CO947.forEach(c => {
      let a = on.indexOf(c.k) >= 0;
      ST947(ws, c.k + rw, a ? val(c) : null, { font: FT947(f, bold), fill: a ? void 0 : FL947(GY949), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
    }),
    LB = (rw, lb, code, cf) => {
      ws.getRow(rw).height = 36.75; ws.mergeCells(rw, 7, rw, 8);
      ST947(ws, "G" + rw, lb, { font: FT947(18, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "left", vertical: "middle" } });
      ST947(ws, "I" + rw, code === void 0 ? null : code, { font: FT947(16, !!cf), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
    };
  LB(tb, "Total (Before Vat)"); ST947(ws, "I" + tb, { formula: sk("I") }, { font: FT947(16, !0), fill: void 0, border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  GC(tb, CO947.map(c => c.k), c => ({ formula: sk(c.k) }), 14, !0);
  ST947(ws, "S" + tb, { formula: "SUM(J" + tb + ":R" + tb + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  GP949.forEach(([code, ks, inc], x) => {
    let rw = tb + 1 + x; LB(rw, "", code);
    GC(rw, ks, c => inc ? R947(d.col[c.k] + d.vat[c.k]) : { formula: c.k + tb }, 14, !1);
    ST947(ws, "S" + rw, { formula: "SUM(J" + rw + ":R" + rw + ")" }, { font: FT947(16), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  });
  let rv = tb + 5; LB(rv, "VAT 7%", null, !0);
  GC(rv, VA949, c => d.vat[c.k] || null, 14, !0);
  ST947(ws, "S" + rv, { formula: "SUM(J" + rv + ":R" + rv + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let ra = tb + 6; LB(ra, "Total (After VAT)");
  ST947(ws, "I" + ra, { formula: sk("I") }, { font: FT947(16, !0), fill: void 0, border: BX947, alignment: { horizontal: "center", vertical: "middle" } });
  GC(ra, CO947.map(c => c.k), c => ({ formula: c.pass ? c.k + tb : "SUM(" + c.k + (tb + 1) + ":" + c.k + rv + ")" }), 14, !0);
  ST947(ws, "S" + ra, { formula: "SUM(J" + ra + ":R" + ra + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let rw2 = tb + 7; LB(rw2, "WHT 1% / 3%", null, !0);
  GC(rw2, WA949, c => d.wht[c.k] || null, 14, !0);
  ST947(ws, "S" + rw2, { formula: "SUM(J" + rw2 + ":R" + rw2 + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  let rc = tb + 8; LB(rc, "WHT Code", null, !0);
  CO947.forEach(c => ST947(ws, c.k + rc, c.wht && d.wht[c.k] ? c.wht : null, { font: FT947(14, !0), fill: FL947(HB947), border: BX947, alignment: { horizontal: "center", vertical: "middle" } }));
  ST947(ws, "S" + rc, null, { font: FT947(14, !0), fill: FL947(HB947), border: BX947, alignment: { vertical: "middle" } });
  let rn = tb + 9; LB(rn, "Total (After WHT)", null, !0);
  GC(rn, CO947.map(c => c.k), c => ({ formula: c.k + ra + "-" + c.k + rw2 }), 16, !0);
  ST947(ws, "S" + rn, { formula: "SUM(J" + rn + ":R" + rn + ")" }, { font: FT947(16, !0), border: BX947, numFmt: MF947, alignment: { vertical: "middle" } });
  ST947(ws, "A" + tb, "REMARK :", { font: FT947(18, !0), alignment: { vertical: "middle" } });
  ws.mergeCells(tb + 1, 1, rn, 6);                                    /* พื้นที่ REMARK ว่างตามแม่แบบ — ใส่ข้อความเฉพาะเมื่อมีเรื่องต้องแจ้ง */
  ws.getCell(tb + 1, 1).border = BX947;                               /* กรอบรอบพื้นที่ REMARK เหมือนแม่แบบ (ช่วงที่ merge ใช้สไตล์ของเซลล์แม่) */
  d.warn.length && ST947(ws, "A" + (tb + 1), "⚠ ตรวจยอด JOB : " + d.warn.join(", "), { font: FT947(14), alignment: { horizontal: "left", vertical: "top", wrapText: !0 } });
  ws.getRow(rn + 1).height = 15.75;
  let s1 = rn + 2;
  ws.getRow(s1).height = 15.75; ws.getRow(s1 + 1).height = 28.5; ws.getRow(s1 + 2).height = 30;
  [[11, "ผู้วางบิล"], [16, "ผู้รับวางบิล"]].forEach(([cc, t]) => {
    let ce = Math.min(cc + 4, 19);                                     /* กรอบช่องลงชื่อ + เส้นสำหรับเซ็น 2 เส้น เหมือนแม่แบบ (ไม่เกินคอลัมน์ S) */
    for (let c = cc; c <= ce; c++) {
      ws.getCell(s1, c).border = BR(1, c === cc, 0, c === ce);
      ws.getCell(s1 + 1, c).border = BR(0, c === cc, c > cc, c === ce);
      ws.getCell(s1 + 2, c).border = BR(c > cc, c === cc, c > cc, c === ce);
    }
    ST947(ws, ws.getCell(s1, cc).address, t, { font: FT947(14, !0), alignment: { horizontal: "center", vertical: "middle" } });
    ST947(ws, ws.getCell(s1 + 1, cc).address, "ลงชื่อ", { font: FT947(14), alignment: { horizontal: "center", vertical: "middle" } });
    ST947(ws, ws.getCell(s1 + 2, cc).address, "วันที่", { font: FT947(14), alignment: { horizontal: "center", vertical: "middle" } });
  });
  return { rowFirst: r0, rowLast: rl, rowTotal: tb, rowVat: rv, rowAfter: ra, rowWht: rw2, rowCode: rc, rowNet: rn, rowSign: s1 };
}
/* ═══ V.948 · Sheet 1 — Summary : คัดลอกรูปแบบจากชีต "Summary" ของไฟล์แม่แบบ
   หัวข้อ 2 ฝั่งตำแหน่งเดิม (A1:E3 · G1:N3) · หัวตารางแถว 5 ทั้ง 2 ฝั่ง
   ช่องกรอกใต้หัวตารางเว้นว่างจริงทั้งหมด (ไม่เติมยอดเงิน เลขเอกสาร เลข 0 หรือขีด) ═══ */
var SH948L = ["Supplier Inv No. ", "Execution Date ", "Booking no./Job no. ", "Kevin no", "Remark"],
  SH948R = ["Customer name", "Case no", "CM Send Date", "Supplier Inv No. ", "Execution Date ", "Booking no./Job no. ", "Kevin no", "Remark"],
  SB948 = [1, 7, 8, 9, 10],        /* คอลัมน์ที่มีเส้นขอบซ้าย : A G H I J */
  SD948 = [2, 11],                 /* คอลัมน์วันที่ : B K */
  SL948 = [3, 12],                 /* คอลัมน์ชิดซ้าย : C L */
  SF948 = "FF002451", SA948 = "FFFFC000", SW948 = "FFFFFFFF";
function S0948(wb) {
  /* V.951 : หัวเรื่อง 2 ฝั่งอยู่กึ่งกลางและตัดบรรทัดได้ · หัวตารางแถว 5 สูง 30pt ตัดบรรทัด · แถวกรอก 6–13 สูง 20pt
     ความกว้างพื้นฐาน 18 ตัวอักษร · C และ L กว้าง 23 ตัวอักษร · คอลัมน์ F เว้นเป็นช่องว่างระหว่าง 2 ตาราง */
  let ws = wb.addWorksheet("Summary"), B = c => ({ top: void 0, left: SB948.indexOf(c) >= 0 ? TH947 : void 0, bottom: TH947, right: TH947 }),
    hd = (r, c, t) => {
      let x = ws.getCell(r, c);
      x.value = t; x.font = { name: "Aptos", size: 11, bold: !0, color: { argb: SF948 } };
      x.fill = FL947(SA948); x.alignment = { horizontal: "center", vertical: "middle", wrapText: !0 };
      x.border = { top: TH947, left: SB948.indexOf(c) >= 0 ? TH947 : void 0, bottom: TH947, right: TH947 };
    },
    bl = (r, c) => {
      let x = ws.getCell(r, c);
      x.value = null; x.font = { name: "Aptos", size: 11, color: { argb: SF948 } };
      x.fill = FL947(SW948); x.border = B(c);
      x.alignment = { horizontal: SD948.indexOf(c) >= 0 ? "center" : SL948.indexOf(c) >= 0 ? "left" : void 0, vertical: "middle" };
      SD948.indexOf(c) >= 0 && (x.numFmt = "d-mmm-yy");
    };
  ws.mergeCells("A1:E3"); ws.mergeCells("G1:N3");
  let t1 = ws.getCell("A1");
  t1.value = "แบบฟอร์มการทำสรุปในหน้าเมล";
  t1.font = { name: "Arial", size: 18, bold: !0 }; t1.alignment = { horizontal: "center", vertical: "middle", wrapText: !0 };
  t1.fill = { type: "pattern", pattern: "solid", fgColor: { theme: 7, tint: .3999755851924192 } };
  let t2 = ws.getCell("G1");
  t2.value = "แบบฟอร์มการทำสรุปเพื่อติดตามเคสรอนานเกิน 4 วันทำการ";
  t2.font = { name: "Arial", size: 20, bold: !0 }; t2.alignment = { horizontal: "center", vertical: "middle", wrapText: !0 };
  t2.fill = { type: "pattern", pattern: "solid", fgColor: { theme: 4, tint: .3999755851924192 } };
  SH948L.forEach((t, k) => hd(5, k + 1, t));
  SH948R.forEach((t, k) => hd(5, k + 7, t));
  for (let r = 6; r <= 13; r++) { for (let c = 1; c <= 5; c++) bl(r, c); if (r <= 8) for (let c = 7; c <= 14; c++) bl(r, c); }
  [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14].forEach(c => { ws.getColumn(c).width = SL948.indexOf(c) >= 0 ? 23 : 18; });
  ws.getRow(5).height = 30;
  for (let r = 6; r <= 13; r++) ws.getRow(r).height = 20;
  return { rows: 0 };
}
/* ═══ V.948 · Sheet 3 — Report : ชีต "Report" ของแม่แบบ (แทน Billing Detail)
   หัวตารางแถว 1 ตรงต้นฉบับทุกตัวอักษร 10 คอลัมน์ · ข้อมูลจริงของงานที่เลือกเริ่มแถว 2 · แถว Total ต่อท้าย (SUBTOTAL รวมเฉพาะ G:J)
   Customs OT2 = เฉพาะ ADVANCE OVER TIME · WHARF HANDLING CHARGE ไม่ลงช่องนี้ (และไม่ลงช่องอื่นของตารางนี้) ═══ */
var RH948 = ["Loading date", "Factory", "Warehouse", "Carrier BKG", "Customer's inv no", "Entry no",
  "Service charge Customs clearance", "Handing charge", "Customs Fee2", "Customs OT2"],
  RW948 = [15.57, 11.285, 14.57, 15.426, 39.426, 20.426, 15.285, 17.426, 16.57, 15.855],
  RK948 = ["G", "H", "I", "J"];
function MR948(it) {
  let kd = String(it && it.charge_kind || "").toUpperCase(),
    d = (" " + T947(it && it.description) + " " + T947(it && it.code) + " ").toUpperCase().replace(/\s+/g, " ");
  if (kd === "ADVANCE") {
    if (d.indexOf("WHARF") >= 0) return "";                       /* ห้ามนำ WHARF HANDLING CHARGE มาลง Customs OT2 */
    if (d.indexOf("CUSTOMS FEE") >= 0) return "I";
    if (d.indexOf("OVER TIME") >= 0 || d.indexOf("OVERTIME") >= 0) return "J";
    return "";
  }
  if (kd === "SERVICE") {
    if (d.indexOf("HANDLING") >= 0) return "H";
    if (d.indexOf("CLEARANCE") >= 0) return "G";
    return "";
  }
  return "";
}
function BR948(d) {
  let rows = [], off = { G: 0, H: 0, I: 0, J: 0 }, skip = 0;
  d.det.forEach(x => {
    let j = x.j, a = { G: 0, H: 0, I: 0, J: 0 };
    (j.items || []).forEach(it => {
      let k = MR948(it), v = N947(it.amount);
      k ? (a[k] = R947(a[k] + v), off[k] = R947(off[k] + v)) : skip = R947(skip + v);
    });
    /* ช่องใดไม่มีข้อมูล = เว้นว่าง (เหมือนแม่แบบ · SUBTOTAL ข้ามช่องว่างอยู่แล้ว) */
    rows.push([D947(j.date), T947(j.factory) || null, T947(j.warehouse) || null, T947(j.booking_no) || null,
      T947(j.source_invoice_no) || null, T947(j.customs_declaration_no) || null,
      a.G || null, a.H || null, a.I || null, a.J || null]);
  });
  return { rows, total: off, skipped: skip };
}
function S2948(wb, ctx, d) {
  let ws = wb.addWorksheet("Report"), R = BR948(d),
    body = R.rows.length ? R.rows : [[null, "", "", "", "", "", 0, 0, 0, 0]];
  ws.addTable({
    name: "Table1", ref: "A1", headerRow: !0, totalsRow: !0,
    style: { theme: "TableStyleMedium2", showRowStripes: !0 },
    columns: RH948.map((h, k) => k === 0 ? { name: h, totalsRowLabel: "Total", filterButton: !0 }
      : k < 6 ? { name: h, filterButton: !0 } : { name: h, totalsRowFunction: "sum", filterButton: !0 }),
    rows: body
  });
  RW948.forEach((w, k) => { ws.getColumn(k + 1).width = w; });
  let last = body.length + 2;
  for (let r = 1; r <= last; r++) {
    ws.getRow(r).height = r === 1 ? 38.25 : 14.25;
    for (let c = 1; c <= 10; c++) {
      let p = ws.getCell(r, c);
      p.font = { name: "Calibri", size: 10, bold: r === 1 };
      p.alignment = { horizontal: r > 1 && c >= 7 ? "left" : "center", vertical: "middle", wrapText: r === 1 };
      p.border = r === 1
        ? { left: c > 1 ? TH947 : void 0, bottom: { style: "thick" }, right: c < 10 ? TH947 : void 0 }
        : { top: TH947, left: c > 1 ? TH947 : void 0, bottom: r < last ? TH947 : void 0, right: c < 10 ? TH947 : void 0 };
      r > 1 && (p.fill = { type: "pattern", pattern: "solid", fgColor: { theme: 4, tint: .5999938962981048 } });
      c === 1 && (p.numFmt = "[$-409]d/mmm/yy;@");
      c >= 7 && (p.numFmt = MF947);
    }
  }
  ws.getCell("A1").numFmt = "[$-409]d/mmm/yy;@";
  return { rows: R.rows.length, total: R.total, skipped: R.skipped };
}
async function WB947(ctx, ExcelJS) {
  let d = BD947(ctx), wb = new ExcelJS.Workbook();
  wb.calcProperties = wb.calcProperties || {}; wb.calcProperties.fullCalcOnLoad = !0;
  let s = S0948(wb), a = S1947(wb, ctx, d), r = S2948(wb, ctx, d);   /* V.948 : ลำดับชีต Summary → SOA → Report (3 ชีตเท่านั้น) */
  try { wb.views = [{ activeTab: 0, firstSheet: 0, visibility: "visible" }] } catch { }
  return { wb, data: d, map: { summary: s, soa: a, report: r }, fileName: FN947(ctx.noteNo) };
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
        factory: d.cargo_fz ? "FREEZONE" : d.cargo_bonded ? "BONDED" : "", warehouse: "",   /* V.948 : Report · Warehouse ไม่มีในระบบ = เว้นว่าง */
        source_invoice_no: P(w.source_invoice_no, d.source_invoice_no),
        customs_declaration_no: P(w.customs_declaration_no, d.customs_declaration_no),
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
  return { fileName: r.fileName, rows: jobs.length, jobCount: r.data.jobCount, types: r.data.types.length, warn: r.data.warn, noInvoice: nv, totals: r.data.totals, report: r.map.report, wb: r.wb };
}
/* ══ V.951 BUILD END ══ */
export{x as SOA_ROWS,_ as SOA_ROW_FIRST,S as SOA_ROW_LAST,R as SOA_SAMPLE_CELLS,A as buildSoaWorkbook,y as exportSoa,N as soaFileName,b as soaSheetName,BM651 as buildSoaMultiWorkbook,FN651 as soaMultiFileName,openSoaMulti,exportBillingSoa947,BD947 as buildBillingSoaData947,WB947 as buildBillingSoaWorkbook947,FN947 as billingSoaFileName947,OPEN1007 as openSoaDsv1007,BK1007 as buildSoaDsv1007,RW1007 as soaDsvRow1007,SM1007 as soaDsvSum1007,DSV1025 as exportSoaDsv1025,MSG1025 as soaDsvMsg1025,BK1025 as buildSoaDsv1025};

/* \u2550\u2550\u2550 V.665 \u00B7 EXCEL SOA (1 \u0E44\u0E1F\u0E25\u0E4C \u0E2B\u0E25\u0E32\u0E22 Sheet) : \u0E41\u0E15\u0E48\u0E25\u0E30 Sheet = \u0E1C\u0E25 EXPORT EXCEL \u0E20\u0E32\u0E22\u0E43\u0E19 JOB \u0E17\u0E38\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23
   \u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38\u0E40\u0E2A\u0E49\u0E19\u0E02\u0E32\u0E14 : CP651 \u0E15\u0E31\u0E49\u0E07 model + mergeCells \u0E43\u0E2B\u0E21\u0E48 \u2192 ExcelJS \u0E25\u0E49\u0E32\u0E07\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E23\u0E2D\u0E07\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07 Merge (\u0E40\u0E0A\u0E48\u0E19 A11:I11 \u0E40\u0E2A\u0E49\u0E19\u0E25\u0E48\u0E32\u0E07\u0E2B\u0E31\u0E27\u0E15\u0E32\u0E23\u0E32\u0E07 \u00B7 Q4:S8 \u0E01\u0E23\u0E2D\u0E1A INVOICE \u00B7 H25:H34 \u00B7 \u0E01\u0E23\u0E2D\u0E1A REMARK)
   \u0E41\u0E01\u0E49 : \u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01 style \u0E02\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E08\u0E32\u0E01 Sheet \u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A (buildSoaWorkbook) \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E15\u0E23\u0E07\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E40\u0E14\u0E34\u0E21 \u2014 \u0E44\u0E21\u0E48\u0E40\u0E15\u0E34\u0E21 / \u0E44\u0E21\u0E48 Hardcode \u0E40\u0E2A\u0E49\u0E19\u0E40\u0E2D\u0E07 \u2550\u2550\u2550 */
function ST665(w,src){if(!w||!src)return w;src.eachRow({includeEmpty:!0},(r,rn)=>{r.eachCell({includeEmpty:!0},(c,cn)=>{let st=c.style;if(!st)return;let k=JSON.stringify(st),t=w.getRow(rn).getCell(cn);JSON.stringify(t.style||{})!==k&&(t.style=JSON.parse(k))})});return w}
/* \u2550\u2550\u2550 V.1006 \u00b7 V.1007 : EXCEL SOA DSV \u2014 FINANCE \u2192 RECEIPT / ADVANCE (\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48 + \u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32)
   V.1007 : \u0e01\u0e14\u0e1b\u0e38\u0e48\u0e21 \u2192 \u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07\u0e40\u0e25\u0e37\u0e2d\u0e01 CUSTOMER NAME (\u0e04\u0e49\u0e19\u0e2b\u0e32\u0e0a\u0e37\u0e48\u0e2d / \u0e23\u0e2b\u0e31\u0e2a) + \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e2a\u0e23\u0e38\u0e1b\u0e22\u0e2d\u0e14 \u2192 \u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 (njacc_soa1007 \u00b7 INVOICE \u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14\u0e02\u0e2d\u0e07\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 \u0e13 \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e19\u0e31\u0e49\u0e19 \u00b7 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27)
            \u2192 \u0e2a\u0e23\u0e38\u0e1b\u0e22\u0e2d\u0e14 + \u0e15\u0e32\u0e23\u0e32\u0e07\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 \u2192 EXPORT EXCEL (\u0e22\u0e2d\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07) \u00b7 \u0e44\u0e21\u0e48\u0e43\u0e0a\u0e49\u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07 / \u0e2b\u0e19\u0e49\u0e32 / Checkbox \u0e02\u0e2d\u0e07\u0e15\u0e32\u0e23\u0e32\u0e07\u0e2b\u0e25\u0e31\u0e01
   MASTER TEMPLATE = "\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 DSV CON 17.12.26.xlsx" \u0e1d\u0e31\u0e07\u0e17\u0e31\u0e49\u0e07\u0e44\u0e1f\u0e25\u0e4c (\u0e17\u0e38\u0e01 Part \u0e44\u0e1a\u0e15\u0e4c\u0e40\u0e14\u0e34\u0e21) \u00b7 \u0e40\u0e02\u0e35\u0e22\u0e19\u0e43\u0e2b\u0e21\u0e48\u0e40\u0e09\u0e1e\u0e32\u0e30 sheet1.xml / sharedStrings.xml / calcChain.xml
   \u0e0a\u0e35\u0e15\u0e15\u0e48\u0e2d\u0e40\u0e19\u0e37\u0e48\u0e2d\u0e07\u0e0a\u0e35\u0e15\u0e40\u0e14\u0e35\u0e22\u0e27 : \u2264 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 = \u0e41\u0e16\u0e27\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07 Template \u00b7 > 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 = \u0e15\u0e48\u0e2d\u0e41\u0e16\u0e27\u0e25\u0e07\u0e21\u0e32\u0e17\u0e31\u0e19\u0e17\u0e35 \u2192 \u0e40\u0e27\u0e49\u0e19 1 \u0e41\u0e16\u0e27 \u2192 TOTAL \u0e04\u0e23\u0e31\u0e49\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27\u0e14\u0e49\u0e32\u0e19\u0e25\u0e48\u0e32\u0e07\u0e2a\u0e38\u0e14 (\u0e15\u0e32\u0e21\u0e44\u0e1f\u0e25\u0e4c\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07 50 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23) \u2550\u2550\u2550 */
var TP1006 = {"[Content_Types].xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"bin\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings\"/><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/><Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/theme/theme1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.theme+xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/><Override PartName=\"/xl/sharedStrings.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml\"/><Override PartName=\"/xl/calcChain.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml\"/><Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/><Override PartName=\"/docProps/app.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\"/><Override PartName=\"/docProps/custom.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.custom-properties+xml\"/></Types>", "_rels/.rels": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\" Target=\"docProps/app.xml\"/><Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\"/><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\"/><Relationship Id=\"rId4\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties\" Target=\"docProps/custom.xml\"/></Relationships>", "xl/workbook.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" mc:Ignorable=\"x15 xr xr6 xr10 xr2\" xmlns:x15=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/main\" xmlns:xr=\"http://schemas.microsoft.com/office/spreadsheetml/2014/revision\" xmlns:xr6=\"http://schemas.microsoft.com/office/spreadsheetml/2016/revision6\" xmlns:xr10=\"http://schemas.microsoft.com/office/spreadsheetml/2016/revision10\" xmlns:xr2=\"http://schemas.microsoft.com/office/spreadsheetml/2015/revision2\"><fileVersion appName=\"xl\" lastEdited=\"7\" lowestEdited=\"7\" rupBuild=\"30625\"/><workbookPr defaultThemeVersion=\"124226\"/><mc:AlternateContent xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"><mc:Choice Requires=\"x15\"><x15ac:absPath url=\"C:\\Users\\jamra\\Downloads\\\" xmlns:x15ac=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/ac\"/></mc:Choice></mc:AlternateContent><xr:revisionPtr revIDLastSave=\"0\" documentId=\"13_ncr:1_{EDF47C34-7433-4415-9201-CFA947571000}\" xr6:coauthVersionLast=\"47\" xr6:coauthVersionMax=\"47\" xr10:uidLastSave=\"{00000000-0000-0000-0000-000000000000}\"/><bookViews><workbookView xWindow=\"-108\" yWindow=\"-108\" windowWidth=\"23256\" windowHeight=\"12456\" xr2:uid=\"{F4226FF5-6457-47AF-A72A-110898515296}\"/></bookViews><sheets><sheet name=\"DSV\" sheetId=\"1\" r:id=\"rId1\"/></sheets><calcPr calcId=\"191028\"/><extLst><ext uri=\"{140A7094-0E35-4892-8432-C4D2E57EDEB5}\" xmlns:x15=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/main\"><x15:workbookPr chartTrackingRefBase=\"1\"/></ext><ext uri=\"{B58B0392-4F1F-4190-BB64-5DF3571DCE5F}\" xmlns:xcalcf=\"http://schemas.microsoft.com/office/spreadsheetml/2018/calcfeatures\"><xcalcf:calcFeatures><xcalcf:feature name=\"microsoft.com:RD\"/><xcalcf:feature name=\"microsoft.com:Single\"/><xcalcf:feature name=\"microsoft.com:FV\"/><xcalcf:feature name=\"microsoft.com:CNMTM\"/><xcalcf:feature name=\"microsoft.com:LET_WF\"/></xcalcf:calcFeatures></ext></extLst></workbook>", "xl/_rels/workbook.xml.rels": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/><Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme\" Target=\"theme/theme1.xml\"/><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet1.xml\"/><Relationship Id=\"rId5\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/calcChain\" Target=\"calcChain.xml\"/><Relationship Id=\"rId4\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings\" Target=\"sharedStrings.xml\"/></Relationships>", "xl/worksheets/sheet1.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" mc:Ignorable=\"x14ac xr xr2 xr3\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\" xmlns:xr=\"http://schemas.microsoft.com/office/spreadsheetml/2014/revision\" xmlns:xr2=\"http://schemas.microsoft.com/office/spreadsheetml/2015/revision2\" xmlns:xr3=\"http://schemas.microsoft.com/office/spreadsheetml/2016/revision3\" xr:uid=\"{002D0933-7D34-4C88-95C9-C0A74311F7C6}\"><dimension ref=\"A1:J34\"/><sheetViews><sheetView tabSelected=\"1\" workbookViewId=\"0\"><selection activeCell=\"N12\" sqref=\"N12\"/></sheetView></sheetViews><sheetFormatPr defaultColWidth=\"9\" defaultRowHeight=\"13.8\" x14ac:dyDescent=\"0.3\"/><cols><col min=\"1\" max=\"1\" width=\"6.8984375\" style=\"1\" customWidth=\"1\"/><col min=\"2\" max=\"2\" width=\"13.59765625\" style=\"1\" bestFit=\"1\" customWidth=\"1\"/><col min=\"3\" max=\"4\" width=\"13.09765625\" style=\"1\" customWidth=\"1\"/><col min=\"5\" max=\"5\" width=\"17.69921875\" style=\"1\" bestFit=\"1\" customWidth=\"1\"/><col min=\"6\" max=\"6\" width=\"11.69921875\" style=\"1\" customWidth=\"1\"/><col min=\"7\" max=\"7\" width=\"11.09765625\" style=\"1\" bestFit=\"1\" customWidth=\"1\"/><col min=\"8\" max=\"8\" width=\"12\" style=\"1\" customWidth=\"1\"/><col min=\"9\" max=\"9\" width=\"11.296875\" style=\"1\" customWidth=\"1\"/><col min=\"10\" max=\"12\" width=\"9\" style=\"1\"/><col min=\"13\" max=\"13\" width=\"11.296875\" style=\"1\" bestFit=\"1\" customWidth=\"1\"/><col min=\"14\" max=\"16384\" width=\"9\" style=\"1\"/></cols><sheetData><row r=\"1\" spans=\"1:10\" x14ac:dyDescent=\"0.3\"><c r=\"A1\" s=\"1\" t=\"s\"><v>19</v></c><c r=\"C1\" s=\"2\" t=\"s\"><v>20</v></c><c r=\"D1\" s=\"2\"/><c r=\"E1\" s=\"2\"/><c r=\"F1\" s=\"2\"/><c r=\"G1\" s=\"2\"/><c r=\"H1\" s=\"2\"/><c r=\"I1\" s=\"2\"/></row><row r=\"3\" spans=\"1:10\" x14ac:dyDescent=\"0.3\"><c r=\"A3\" s=\"1\" t=\"s\"><v>17</v></c><c r=\"C3\" s=\"2\" t=\"s\"><v>21</v></c><c r=\"D3\" s=\"2\"/><c r=\"E3\" s=\"2\"/><c r=\"F3\" s=\"2\"/><c r=\"G3\" s=\"2\"/><c r=\"H3\" s=\"2\"/><c r=\"I3\" s=\"2\"/></row><row r=\"5\" spans=\"1:10\" x14ac:dyDescent=\"0.3\"><c r=\"A5\" s=\"1\" t=\"s\"><v>18</v></c><c r=\"C5\" s=\"21\"><v>46373</v></c><c r=\"D5\" s=\"2\"/><c r=\"E5\" s=\"2\"/><c r=\"F5\" s=\"2\"/><c r=\"G5\" s=\"2\"/><c r=\"H5\" s=\"2\"/><c r=\"I5\" s=\"2\"/></row><row r=\"7\" spans=\"1:10\" ht=\"31.5\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A7\" s=\"20\" t=\"s\"><v>0</v></c><c r=\"B7\" s=\"20\"/><c r=\"C7\" s=\"20\"/><c r=\"D7\" s=\"20\"/><c r=\"E7\" s=\"20\"/><c r=\"F7\" s=\"20\"/><c r=\"G7\" s=\"20\"/><c r=\"H7\" s=\"20\"/><c r=\"I7\" s=\"20\"/></row><row r=\"8\" spans=\"1:10\" s=\"4\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.25\"><c r=\"A8\" s=\"3\" t=\"s\"><v>1</v></c><c r=\"B8\" s=\"3\" t=\"s\"><v>2</v></c><c r=\"C8\" s=\"3\" t=\"s\"><v>3</v></c><c r=\"D8\" s=\"3\" t=\"s\"><v>4</v></c><c r=\"E8\" s=\"3\" t=\"s\"><v>22</v></c><c r=\"F8\" s=\"3\" t=\"s\"><v>5</v></c><c r=\"G8\" s=\"3\" t=\"s\"><v>6</v></c><c r=\"H8\" s=\"3\" t=\"s\"><v>6</v></c><c r=\"I8\" s=\"3\" t=\"s\"><v>7</v></c></row><row r=\"9\" spans=\"1:10\" s=\"4\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.25\"><c r=\"A9\" s=\"5\" t=\"s\"><v>8</v></c><c r=\"B9\" s=\"5\" t=\"s\"><v>9</v></c><c r=\"C9\" s=\"5\" t=\"s\"><v>10</v></c><c r=\"D9\" s=\"5\" t=\"s\"><v>11</v></c><c r=\"E9\" s=\"5\" t=\"s\"><v>23</v></c><c r=\"F9\" s=\"5\" t=\"s\"><v>12</v></c><c r=\"G9\" s=\"6\"><v>0.01</v></c><c r=\"H9\" s=\"6\"><v>0.03</v></c><c r=\"I9\" s=\"5\" t=\"s\"><v>13</v></c></row><row r=\"10\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A10\" s=\"7\"><v>1</v></c><c r=\"B10\" s=\"8\"><v>46239</v></c><c r=\"C10\" s=\"9\" t=\"s\"><v>14</v></c><c r=\"D10\" s=\"10\"><v>7795.5</v></c><c r=\"E10\" s=\"11\"><f>5200+1700</f><v>6900</v></c><c r=\"F10\" s=\"11\"><v>895.5</v></c><c r=\"G10\" s=\"11\"/><c r=\"H10\" s=\"12\"><v>0</v></c><c r=\"I10\" s=\"11\"><f>+D10-G10-H10</f><v>7795.5</v></c><c r=\"J10\" s=\"13\" t=\"s\"><v>15</v></c></row><row r=\"11\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A11\" s=\"7\"><v>2</v></c><c r=\"B11\" s=\"7\"/><c r=\"C11\" s=\"9\"/><c r=\"D11\" s=\"9\"/><c r=\"E11\" s=\"11\"/><c r=\"F11\" s=\"11\"/><c r=\"G11\" s=\"11\"/><c r=\"H11\" s=\"15\"/><c r=\"I11\" s=\"11\"/></row><row r=\"12\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A12\" s=\"7\"><v>3</v></c><c r=\"B12\" s=\"7\"/><c r=\"C12\" s=\"9\"/><c r=\"D12\" s=\"9\"/><c r=\"E12\" s=\"11\"/><c r=\"F12\" s=\"11\"/><c r=\"G12\" s=\"11\"/><c r=\"H12\" s=\"15\"/><c r=\"I12\" s=\"11\"/></row><row r=\"13\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A13\" s=\"7\"><v>4</v></c><c r=\"B13\" s=\"7\"/><c r=\"C13\" s=\"9\"/><c r=\"D13\" s=\"9\"/><c r=\"E13\" s=\"11\"/><c r=\"F13\" s=\"11\"/><c r=\"G13\" s=\"11\"/><c r=\"H13\" s=\"15\"/><c r=\"I13\" s=\"11\"/></row><row r=\"14\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A14\" s=\"7\"><v>5</v></c><c r=\"B14\" s=\"7\"/><c r=\"C14\" s=\"9\"/><c r=\"D14\" s=\"9\"/><c r=\"E14\" s=\"11\"/><c r=\"F14\" s=\"11\"/><c r=\"G14\" s=\"11\"/><c r=\"H14\" s=\"15\"/><c r=\"I14\" s=\"11\"/></row><row r=\"15\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A15\" s=\"7\"><v>6</v></c><c r=\"B15\" s=\"7\"/><c r=\"C15\" s=\"9\"/><c r=\"D15\" s=\"9\"/><c r=\"E15\" s=\"11\"/><c r=\"F15\" s=\"11\"/><c r=\"G15\" s=\"11\"/><c r=\"H15\" s=\"15\"/><c r=\"I15\" s=\"11\"/></row><row r=\"16\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A16\" s=\"7\"><v>7</v></c><c r=\"B16\" s=\"7\"/><c r=\"C16\" s=\"9\"/><c r=\"D16\" s=\"9\"/><c r=\"E16\" s=\"11\"/><c r=\"F16\" s=\"11\"/><c r=\"G16\" s=\"11\"/><c r=\"H16\" s=\"15\"/><c r=\"I16\" s=\"11\"/></row><row r=\"17\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A17\" s=\"7\"><v>8</v></c><c r=\"B17\" s=\"7\"/><c r=\"C17\" s=\"9\"/><c r=\"D17\" s=\"9\"/><c r=\"E17\" s=\"11\"/><c r=\"F17\" s=\"11\"/><c r=\"G17\" s=\"11\"/><c r=\"H17\" s=\"15\"/><c r=\"I17\" s=\"11\"/></row><row r=\"18\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A18\" s=\"7\"><v>9</v></c><c r=\"B18\" s=\"7\"/><c r=\"C18\" s=\"9\"/><c r=\"D18\" s=\"9\"/><c r=\"E18\" s=\"11\"/><c r=\"F18\" s=\"11\"/><c r=\"G18\" s=\"11\"/><c r=\"H18\" s=\"15\"/><c r=\"I18\" s=\"11\"/></row><row r=\"19\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A19\" s=\"7\"><v>10</v></c><c r=\"B19\" s=\"7\"/><c r=\"C19\" s=\"9\"/><c r=\"D19\" s=\"9\"/><c r=\"E19\" s=\"11\"/><c r=\"F19\" s=\"11\"/><c r=\"G19\" s=\"11\"/><c r=\"H19\" s=\"15\"/><c r=\"I19\" s=\"11\"/></row><row r=\"20\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A20\" s=\"7\"><v>11</v></c><c r=\"B20\" s=\"7\"/><c r=\"C20\" s=\"9\"/><c r=\"D20\" s=\"9\"/><c r=\"E20\" s=\"11\"/><c r=\"F20\" s=\"11\"/><c r=\"G20\" s=\"11\"/><c r=\"H20\" s=\"15\"/><c r=\"I20\" s=\"11\"/></row><row r=\"21\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A21\" s=\"7\"><v>12</v></c><c r=\"B21\" s=\"7\"/><c r=\"C21\" s=\"9\"/><c r=\"D21\" s=\"9\"/><c r=\"E21\" s=\"11\"/><c r=\"F21\" s=\"11\"/><c r=\"G21\" s=\"11\"/><c r=\"H21\" s=\"15\"/><c r=\"I21\" s=\"11\"/></row><row r=\"22\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A22\" s=\"7\"><v>13</v></c><c r=\"B22\" s=\"7\"/><c r=\"C22\" s=\"9\"/><c r=\"D22\" s=\"9\"/><c r=\"E22\" s=\"11\"/><c r=\"F22\" s=\"11\"/><c r=\"G22\" s=\"11\"/><c r=\"H22\" s=\"15\"/><c r=\"I22\" s=\"11\"/></row><row r=\"23\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A23\" s=\"7\"><v>14</v></c><c r=\"B23\" s=\"7\"/><c r=\"C23\" s=\"9\"/><c r=\"D23\" s=\"9\"/><c r=\"E23\" s=\"11\"/><c r=\"F23\" s=\"11\"/><c r=\"G23\" s=\"11\"/><c r=\"H23\" s=\"15\"/><c r=\"I23\" s=\"11\"/></row><row r=\"24\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A24\" s=\"7\"><v>15</v></c><c r=\"B24\" s=\"7\"/><c r=\"C24\" s=\"9\"/><c r=\"D24\" s=\"9\"/><c r=\"E24\" s=\"11\"/><c r=\"F24\" s=\"11\"/><c r=\"G24\" s=\"11\"/><c r=\"H24\" s=\"15\"/><c r=\"I24\" s=\"11\"/></row><row r=\"25\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A25\" s=\"7\"><v>16</v></c><c r=\"B25\" s=\"7\"/><c r=\"C25\" s=\"9\"/><c r=\"D25\" s=\"9\"/><c r=\"E25\" s=\"11\"/><c r=\"F25\" s=\"11\"/><c r=\"G25\" s=\"11\"/><c r=\"H25\" s=\"15\"/><c r=\"I25\" s=\"11\"/></row><row r=\"26\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A26\" s=\"7\"><v>17</v></c><c r=\"B26\" s=\"7\"/><c r=\"C26\" s=\"9\"/><c r=\"D26\" s=\"9\"/><c r=\"E26\" s=\"11\"/><c r=\"F26\" s=\"11\"/><c r=\"G26\" s=\"11\"/><c r=\"H26\" s=\"15\"/><c r=\"I26\" s=\"11\"/></row><row r=\"27\" spans=\"1:10\" s=\"14\" customFormat=\"1\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"><c r=\"A27\" s=\"7\"><v>18</v></c><c r=\"B27\" s=\"7\"/><c r=\"C27\" s=\"9\"/><c r=\"D27\" s=\"9\"/><c r=\"E27\" s=\"11\"/><c r=\"F27\" s=\"11\"/><c r=\"G27\" s=\"11\"/><c r=\"H27\" s=\"15\"/><c r=\"I27\" s=\"11\"/></row><row r=\"28\" spans=\"1:10\" ht=\"27\" customHeight=\"1\" x14ac:dyDescent=\"0.3\"/><row r=\"29\" spans=\"1:10\" ht=\"27\" customHeight=\"1\" thickBot=\"1\" x14ac:dyDescent=\"0.35\"><c r=\"A29\" s=\"19\" t=\"s\"><v>16</v></c><c r=\"B29\" s=\"19\"/><c r=\"C29\" s=\"19\"/><c r=\"D29\" s=\"16\"><f>SUM(D10:D27)</f><v>7795.5</v></c><c r=\"E29\" s=\"16\"><f>SUM(E10:E27)</f><v>6900</v></c><c r=\"F29\" s=\"16\"><f>SUM(F10:F27)</f><v>895.5</v></c><c r=\"G29\" s=\"16\"><f>SUM(G10:G27)</f><v>0</v></c><c r=\"H29\" s=\"16\"/><c r=\"I29\" s=\"16\"><f>SUM(I10:I27)</f><v>7795.5</v></c><c r=\"J29\" s=\"17\"/></row><row r=\"30\" spans=\"1:10\" ht=\"14.4\" thickTop=\"1\" x14ac:dyDescent=\"0.3\"/><row r=\"34\" spans=\"9:9\" x14ac:dyDescent=\"0.3\"><c r=\"I34\" s=\"18\"/></row></sheetData><mergeCells count=\"2\"><mergeCell ref=\"A29:C29\"/><mergeCell ref=\"A7:I7\"/></mergeCells><pageMargins left=\"0\" right=\"0\" top=\"0\" bottom=\"0\" header=\"0\" footer=\"0\"/><pageSetup paperSize=\"9\" orientation=\"portrait\" r:id=\"rId1\"/><headerFooter><oddFooter>&amp;C_x000D_&amp;1#&amp;\"Aptos\"&amp;10&amp;K000000 DSV internal</oddFooter></headerFooter></worksheet>", "xl/theme/theme1.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme 2007 - 2010\"><a:themeElements><a:clrScheme name=\"Office 2007 - 2010\"><a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1><a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1><a:dk2><a:srgbClr val=\"1F497D\"/></a:dk2><a:lt2><a:srgbClr val=\"EEECE1\"/></a:lt2><a:accent1><a:srgbClr val=\"4F81BD\"/></a:accent1><a:accent2><a:srgbClr val=\"C0504D\"/></a:accent2><a:accent3><a:srgbClr val=\"9BBB59\"/></a:accent3><a:accent4><a:srgbClr val=\"8064A2\"/></a:accent4><a:accent5><a:srgbClr val=\"4BACC6\"/></a:accent5><a:accent6><a:srgbClr val=\"F79646\"/></a:accent6><a:hlink><a:srgbClr val=\"0000FF\"/></a:hlink><a:folHlink><a:srgbClr val=\"800080\"/></a:folHlink></a:clrScheme><a:fontScheme name=\"Office 2007 - 2010\"><a:majorFont><a:latin typeface=\"Cambria\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"\uff2d\uff33 \uff30\u30b4\u30b7\u30c3\u30af\"/><a:font script=\"Hang\" typeface=\"\ub9d1\uc740 \uace0\ub515\"/><a:font script=\"Hans\" typeface=\"\u5b8b\u4f53\"/><a:font script=\"Hant\" typeface=\"\u65b0\u7d30\u660e\u9ad4\"/><a:font script=\"Arab\" typeface=\"Times New Roman\"/><a:font script=\"Hebr\" typeface=\"Times New Roman\"/><a:font script=\"Thai\" typeface=\"Tahoma\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"MoolBoran\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Times New Roman\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:majorFont><a:minorFont><a:latin typeface=\"Calibri\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"\uff2d\uff33 \uff30\u30b4\u30b7\u30c3\u30af\"/><a:font script=\"Hang\" typeface=\"\ub9d1\uc740 \uace0\ub515\"/><a:font script=\"Hans\" typeface=\"\u5b8b\u4f53\"/><a:font script=\"Hant\" typeface=\"\u65b0\u7d30\u660e\u9ad4\"/><a:font script=\"Arab\" typeface=\"Arial\"/><a:font script=\"Hebr\" typeface=\"Arial\"/><a:font script=\"Thai\" typeface=\"Tahoma\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"DaunPenh\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Arial\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:minorFont></a:fontScheme><a:fmtScheme name=\"Office 2007 - 2010\"><a:fillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"35000\"><a:schemeClr val=\"phClr\"><a:tint val=\"37000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"15000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"16200000\" scaled=\"1\"/></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:shade val=\"51000\"/><a:satMod val=\"130000\"/></a:schemeClr></a:gs><a:gs pos=\"80000\"><a:schemeClr val=\"phClr\"><a:shade val=\"93000\"/><a:satMod val=\"130000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"94000\"/><a:satMod val=\"135000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"16200000\" scaled=\"0\"/></a:gradFill></a:fillStyleLst><a:lnStyleLst><a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"><a:shade val=\"95000\"/><a:satMod val=\"105000\"/></a:schemeClr></a:solidFill><a:prstDash val=\"solid\"/></a:ln><a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln><a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"38000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw></a:effectLst><a:scene3d><a:camera prst=\"orthographicFront\"><a:rot lat=\"0\" lon=\"0\" rev=\"0\"/></a:camera><a:lightRig rig=\"threePt\" dir=\"t\"><a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/></a:lightRig></a:scene3d><a:sp3d><a:bevelT w=\"63500\" h=\"25400\"/></a:sp3d></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"40000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs><a:gs pos=\"40000\"><a:schemeClr val=\"phClr\"><a:tint val=\"45000\"/><a:shade val=\"99000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"20000\"/><a:satMod val=\"255000\"/></a:schemeClr></a:gs></a:gsLst><a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/></a:path></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"80000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"30000\"/><a:satMod val=\"200000\"/></a:schemeClr></a:gs></a:gsLst><a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/></a:path></a:gradFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>", "xl/styles.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" mc:Ignorable=\"x14ac x16r2 xr\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\" xmlns:x16r2=\"http://schemas.microsoft.com/office/spreadsheetml/2015/02/main\" xmlns:xr=\"http://schemas.microsoft.com/office/spreadsheetml/2014/revision\"><numFmts count=\"2\"><numFmt numFmtId=\"43\" formatCode=\"_-* #,##0.00_-;\\-* #,##0.00_-;_-* &quot;-&quot;??_-;_-@_-\"/><numFmt numFmtId=\"187\" formatCode=\"_(* #,##0.00_);_(* \\(#,##0.00\\);_(* &quot;-&quot;??_);_(@_)\"/></numFmts><fonts count=\"8\" x14ac:knownFonts=\"1\"><font><sz val=\"11\"/><color theme=\"1\"/><name val=\"Tahoma\"/><family val=\"2\"/><charset val=\"222\"/><scheme val=\"minor\"/></font><font><sz val=\"11\"/><color theme=\"1\"/><name val=\"Tahoma\"/><family val=\"2\"/><charset val=\"222\"/><scheme val=\"minor\"/></font><font><b/><sz val=\"12\"/><color theme=\"1\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font><font><sz val=\"10\"/><color theme=\"1\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font><font><b/><sz val=\"10\"/><color theme=\"1\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font><font><b/><sz val=\"10\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font><font><sz val=\"10\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font><font><sz val=\"10\"/><color rgb=\"FFFF0000\"/><name val=\"Aptos Display\"/><family val=\"2\"/></font></fonts><fills count=\"3\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\"/><bgColor indexed=\"64\"/></patternFill></fill></fills><borders count=\"5\"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top style=\"thin\"><color indexed=\"64\"/></top><bottom style=\"double\"><color indexed=\"64\"/></bottom><diagonal/></border><border><left style=\"thin\"><color indexed=\"64\"/></left><right style=\"thin\"><color indexed=\"64\"/></right><top/><bottom style=\"thin\"><color indexed=\"64\"/></bottom><diagonal/></border><border><left style=\"thin\"><color indexed=\"64\"/></left><right style=\"thin\"><color indexed=\"64\"/></right><top style=\"thin\"><color indexed=\"64\"/></top><bottom style=\"thin\"><color indexed=\"64\"/></bottom><diagonal/></border><border><left/><right/><top/><bottom style=\"thin\"><color indexed=\"64\"/></bottom><diagonal/></border></borders><cellStyleXfs count=\"2\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/><xf numFmtId=\"187\" fontId=\"1\" fillId=\"0\" borderId=\"0\" applyFont=\"0\" applyFill=\"0\" applyBorder=\"0\" applyAlignment=\"0\" applyProtection=\"0\"/></cellStyleXfs><cellXfs count=\"22\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" xfId=\"0\"/><xf numFmtId=\"0\" fontId=\"3\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\"/><xf numFmtId=\"0\" fontId=\"3\" fillId=\"2\" borderId=\"0\" xfId=\"0\" applyFont=\"1\" applyFill=\"1\"/><xf numFmtId=\"0\" fontId=\"5\" fillId=\"0\" borderId=\"3\" xfId=\"0\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"3\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\"/></xf><xf numFmtId=\"9\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"14\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"left\"/></xf><xf numFmtId=\"187\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"left\"/></xf><xf numFmtId=\"187\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"187\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"7\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\"/><xf numFmtId=\"0\" fontId=\"6\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\"/><xf numFmtId=\"49\" fontId=\"6\" fillId=\"0\" borderId=\"2\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"187\" fontId=\"4\" fillId=\"0\" borderId=\"1\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyBorder=\"1\"/><xf numFmtId=\"187\" fontId=\"4\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\"/><xf numFmtId=\"43\" fontId=\"3\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\"/><xf numFmtId=\"0\" fontId=\"4\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"0\" fontId=\"2\" fillId=\"0\" borderId=\"4\" xfId=\"0\" applyFont=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment horizontal=\"center\"/></xf><xf numFmtId=\"14\" fontId=\"3\" fillId=\"2\" borderId=\"0\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyFill=\"1\"/></cellXfs><cellStyles count=\"2\"><cellStyle name=\"Comma\" xfId=\"1\" builtinId=\"3\"/><cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\"/></cellStyles><dxfs count=\"0\"/><tableStyles count=\"0\" defaultTableStyle=\"TableStyleMedium2\" defaultPivotStyle=\"PivotStyleLight16\"/><extLst><ext uri=\"{EB79DEF2-80B8-43e5-95BD-54CBDDF9020C}\" xmlns:x14=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/main\"><x14:slicerStyles defaultSlicerStyle=\"SlicerStyleLight1\"/></ext><ext uri=\"{9260A510-F301-46a8-8635-F512D64BE5F5}\" xmlns:x15=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/main\"><x15:timelineStyles defaultTimelineStyle=\"TimeSlicerStyleLight1\"/></ext></extLst></styleSheet>", "xl/sharedStrings.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<sst xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" count=\"25\" uniqueCount=\"24\"><si><t>\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA)</t></si><si><t>NO.</t></si><si><t>INVOICE DATE</t></si><si><t>INVOICE NO.</t></si><si><t>AMOUNT</t></si><si><t>ADVANCE</t></si><si><t>\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22</t></si><si><t xml:space=\"preserve\">TOTAL </t></si><si><t>\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48</t></si><si><t>\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48</t></si><si><t>\u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e43\u0e1a\u0e41\u0e08\u0e49\u0e07\u0e2b\u0e19\u0e35\u0e49</t></si><si><t>\u0e22\u0e2d\u0e14\u0e40\u0e07\u0e34\u0e19</t></si><si><t>\u0e2a\u0e33\u0e23\u0e2d\u0e07\u0e08\u0e48\u0e32\u0e22</t></si><si><t>\u0e2a\u0e38\u0e17\u0e18\u0e34\u0e08\u0e48\u0e32\u0e22</t></si><si><t>69/012/093</t></si><si><t>\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07</t></si><si><t>TOTAL (\u0e22\u0e2d\u0e14\u0e23\u0e27\u0e21)</t></si><si><t xml:space=\"preserve\">Company  Name  : </t></si><si><t>\u0e22\u0e2d\u0e14\u0e2a\u0e23\u0e38\u0e1b  \u0e13  \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48</t></si><si><t>Customer Name</t></si><si><t>DSV CONTRACT LOGISTICS (THAILAND) LTD.</t></si><si><t xml:space=\"preserve\">N.J. LOGISTICS &amp; FRUITS CO., LTD. </t></si><si><t xml:space=\"preserve\"> SERVICE</t></si><si><t>\u0e04\u0e48\u0e32\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23</t></si></sst>", "xl/worksheets/_rels/sheet1.xml.rels": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/printerSettings\" Target=\"../printerSettings/printerSettings1.bin\"/></Relationships>", "xl/calcChain.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<calcChain xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><c r=\"E10\" i=\"1\" l=\"1\"/><c r=\"I10\" i=\"1\" s=\"1\"/><c r=\"D29\" i=\"1\" l=\"1\"/><c r=\"E29\" i=\"1\"/><c r=\"F29\" i=\"1\"/><c r=\"G29\" i=\"1\"/><c r=\"I29\" i=\"1\"/></calcChain>", "docProps/core.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:dcmitype=\"http://purl.org/dc/dcmitype/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"><dc:title></dc:title><dc:subject></dc:subject><dc:creator>Teerasak Saicharoen - DSV</dc:creator><cp:keywords></cp:keywords><dc:description></dc:description><cp:lastModifiedBy>jamrat phathep</cp:lastModifiedBy><cp:revision></cp:revision><dcterms:created xsi:type=\"dcterms:W3CDTF\">2026-05-15T02:06:36Z</dcterms:created><dcterms:modified xsi:type=\"dcterms:W3CDTF\">2026-12-17T06:40:36Z</dcterms:modified><cp:category></cp:category><cp:contentStatus></cp:contentStatus></cp:coreProperties>", "docProps/app.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\" xmlns:vt=\"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes\"><Application>Microsoft Excel</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><HeadingPairs><vt:vector size=\"2\" baseType=\"variant\"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>1</vt:i4></vt:variant></vt:vector></HeadingPairs><TitlesOfParts><vt:vector size=\"1\" baseType=\"lpstr\"><vt:lpstr>DSV</vt:lpstr></vt:vector></TitlesOfParts><Manager></Manager><Company>DSV</Company><LinksUpToDate>false</LinksUpToDate><SharedDoc>false</SharedDoc><HyperlinkBase></HyperlinkBase><HyperlinksChanged>false</HyperlinksChanged><AppVersion>16.0300</AppVersion></Properties>", "docProps/custom.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/custom-properties\" xmlns:vt=\"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes\"><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"2\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_Enabled\"><vt:lpwstr>true</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"3\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_SetDate\"><vt:lpwstr>2026-05-15T02:08:06Z</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"4\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_Method\"><vt:lpwstr>Standard</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"5\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_Name\"><vt:lpwstr>Internal</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"6\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_SiteId\"><vt:lpwstr>4a90c23a-3ece-4ef2-b857-522f23b8204c</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"7\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_ActionId\"><vt:lpwstr>2e845bfe-572e-4aee-8f01-c7a73ea40f8b</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"8\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_ContentBits\"><vt:lpwstr>2</vt:lpwstr></property><property fmtid=\"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}\" pid=\"9\" name=\"MSIP_Label_fc6c1fee-2f04-49ca-98cf-bcf61896c7fa_Tag\"><vt:lpwstr>10, 3, 0, 1</vt:lpwstr></property></Properties>"};
var TB1006 = {"xl/printerSettings/printerSettings1.bin": "RgBYACAAQQBwAGUAbwBzAFAAbwByAHQAIABDADIAMAA2ADAAIABQAEMATAAgADYAAAAAAAAAAAAAAAAAAAAAAAEEAAbcANgFA/+ABwEACQCaCzQIZAABAA8AWAICAAIAWAIDAAEAQQA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABAAAAAQAAAAEAAAD/////AAAAAAAAAAAAAAAAAAAAAERJTlUiAEgBhANUAv6tBfMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAAAAACAAQAAAABAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAASAEAAFNNVEoAAAAAEAA4AUYAWAAgAEEAcABlAG8AcwBQAG8AcgB0ACAAQwAyADAANgAwACAAUABDAEwAIAA2AAAASW5wdXRCaW4ARk9STVNPVVJDRQBSRVNETEwAVW5pcmVzRExMAExvY2FsZQBUaGFpAFBhcGVyU2l6ZQBBNABSZXNvbHV0aW9uAERQSTYwMABDb2xvck1vZGUAQ29sb3IAQ29sbGF0ZQBPTgBJc1NldEJ5UHJpbnRUaWNrZXQARmFsc2UARHVwbGV4AFZFUlRJQ0FMAE1lZGlhVHlwZQBOb25lAE9yaWVudGF0aW9uAFBPUlRSQUlUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFQCAABGUFhGAAABbVQCAABGUFhGAAABbeEbAAAAAAAA/38AAAAAAAAAAAAAAAABAAAAAAAAAAEBAAABAwEAAAAAAAAAAAAAAAAAAgAAAAAAAQA0CJoLAAAAAAAAAAACAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQTQAAAAAAAAAAAAAAAAAAAADAAUAAAACAAEAAAAAAAEBAgBkAAIBOS41AAAAAAAAAAAAAQMAAQAAAAEAAAABAAAAAAAAAAAAZAAAAAAAAAAABGQAAAAAAAAAAAAAAAEABC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4ALgAuAC4AAAEAAQkAAAAAAAAAAAAAAADIAAEBAJYAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAA"};
var OR1006 = ["[Content_Types].xml", "_rels/.rels", "xl/workbook.xml", "xl/_rels/workbook.xml.rels", "xl/worksheets/sheet1.xml", "xl/theme/theme1.xml", "xl/styles.xml", "xl/sharedStrings.xml", "xl/worksheets/_rels/sheet1.xml.rels", "xl/printerSettings/printerSettings1.bin", "xl/calcChain.xml", "docProps/core.xml", "docProps/app.xml", "docProps/custom.xml"];
/* \u0e02\u0e49\u0e2d\u0e04\u0e27\u0e32\u0e21\u0e04\u0e07\u0e17\u0e35\u0e48\u0e02\u0e2d\u0e07\u0e15\u0e49\u0e19\u0e09\u0e1a\u0e31\u0e1a (sharedStrings \u0e40\u0e14\u0e34\u0e21 \u00b7 \u0e15\u0e31\u0e14\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07 69/012/093 \u00b7 \u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07 \u00b7 \u0e0a\u0e37\u0e48\u0e2d\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 \u00b7 \u0e0a\u0e37\u0e48\u0e2d\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17) */
var SS1006 = ["\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA)", "NO.", "INVOICE DATE", "INVOICE NO.", "AMOUNT", "ADVANCE", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22", "TOTAL ", "\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48", "\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48", "\u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e43\u0e1a\u0e41\u0e08\u0e49\u0e07\u0e2b\u0e19\u0e35\u0e49", "\u0e22\u0e2d\u0e14\u0e40\u0e07\u0e34\u0e19", "\u0e2a\u0e33\u0e23\u0e2d\u0e07\u0e08\u0e48\u0e32\u0e22", "\u0e2a\u0e38\u0e17\u0e18\u0e34\u0e08\u0e48\u0e32\u0e22", "TOTAL (\u0e22\u0e2d\u0e14\u0e23\u0e27\u0e21)", "Company  Name  : ", "\u0e22\u0e2d\u0e14\u0e2a\u0e23\u0e38\u0e1b  \u0e13  \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48", "Customer Name", " SERVICE", "\u0e04\u0e48\u0e32\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23"];
var PR1006 = 18, PH1006 = 34;   /* \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e15\u0e48\u0e2d\u0e2b\u0e19\u0e49\u0e32 (\u0e41\u0e16\u0e27 10\u201327) \u00b7 \u0e04\u0e27\u0e32\u0e21\u0e2a\u0e39\u0e07\u0e02\u0e2d\u0e07 1 \u0e2b\u0e19\u0e49\u0e32\u0e43\u0e19\u0e0a\u0e35\u0e15 (\u0e41\u0e16\u0e27 1\u201334) */
var KN1006 = { RCP_ACC: "FINANCE \u2014 RECEIPT \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48", RCP_XLS: "FINANCE \u2014 RECEIPT \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32", ADV_ACC: "FINANCE \u2014 ADVANCE \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48", ADV_XLS: "FINANCE \u2014 ADVANCE \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32" };
function XE1006(s) { return String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function C1006(v) { let n = Number(v); return Number.isFinite(n) ? Math.round(n * 100) : 0; }   /* \u0e2a\u0e15\u0e32\u0e07\u0e04\u0e4c (\u0e08\u0e33\u0e19\u0e27\u0e19\u0e40\u0e15\u0e47\u0e21) */
function V1006(c) { let s = (c < 0 ? "-" : "") + String(Math.floor(Math.abs(c) / 100)), f = Math.abs(c) % 100; return f ? s + "." + (f < 10 ? "0" : "") + f : s; }   /* \u0e04\u0e48\u0e32\u0e43\u0e19 XML (\u0e44\u0e21\u0e48\u0e21\u0e35\u0e40\u0e28\u0e29\u0e17\u0e28\u0e19\u0e34\u0e22\u0e21\u0e25\u0e2d\u0e22) */
function D1006(s) { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); if (!m) return null; return Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(1899, 11, 30)) / 864e5); }
function TD1006() { let d = new Date(Date.now() + 7 * 36e5); return { iso: d.toISOString().slice(0, 10), dd: d.toISOString().slice(8, 10), mm: d.toISOString().slice(5, 7), yy: d.toISOString().slice(2, 4) }; }   /* \u0e27\u0e31\u0e19\u0e19\u0e35\u0e49 \u0e40\u0e27\u0e25\u0e32\u0e44\u0e17\u0e22 */
function NK1006(s) { return String(s || "").replace(/\d+/g, (d) => d.padStart(20, "0")).toUpperCase(); }
function WS1006(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
/* \u2500\u2500 CRC32 + ZIP (STORE) \u2500\u2500 */
var CT1006 = null;
function CR1006(u) { if (!CT1006) { CT1006 = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT1006[n] = c >>> 0; } } let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CT1006[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function ZP1006(files) {
  let enc = new TextEncoder(), parts = [], cen = [], off = 0;
  let w16 = (a, p, v) => { a[p] = v & 255; a[p + 1] = (v >>> 8) & 255; }, w32 = (a, p, v) => { a[p] = v & 255; a[p + 1] = (v >>> 8) & 255; a[p + 2] = (v >>> 16) & 255; a[p + 3] = (v >>> 24) & 255; };
  let dt = new Date(), tm = (dt.getHours() << 11) | (dt.getMinutes() << 5) | (dt.getSeconds() >> 1), dd = ((dt.getFullYear() - 1980) << 9) | ((dt.getMonth() + 1) << 5) | dt.getDate();
  files.forEach(([name, data]) => {
    let nm = enc.encode(name), crc = CR1006(data), h = new Uint8Array(30 + nm.length);
    w32(h, 0, 0x04034b50); w16(h, 4, 20); w16(h, 6, 0x0800); w16(h, 8, 0); w16(h, 10, tm); w16(h, 12, dd); w32(h, 14, crc); w32(h, 18, data.length); w32(h, 22, data.length); w16(h, 26, nm.length); w16(h, 28, 0); h.set(nm, 30);
    let c = new Uint8Array(46 + nm.length);
    w32(c, 0, 0x02014b50); w16(c, 4, 20); w16(c, 6, 20); w16(c, 8, 0x0800); w16(c, 10, 0); w16(c, 12, tm); w16(c, 14, dd); w32(c, 16, crc); w32(c, 20, data.length); w32(c, 24, data.length); w16(c, 28, nm.length); w16(c, 30, 0); w16(c, 32, 0); w16(c, 34, 0); w16(c, 36, 0); w32(c, 38, 0); w32(c, 42, off); c.set(nm, 46);
    parts.push(h, data); cen.push(c); off += h.length + data.length;
  });
  let cs = cen.reduce((a, c) => a + c.length, 0), e = new Uint8Array(22);
  w32(e, 0, 0x06054b50); w16(e, 8, files.length); w16(e, 10, files.length); w32(e, 12, cs); w32(e, 16, off);
  return new Blob(parts.concat(cen, [e]), { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
/* \u2500\u2500 \u0e41\u0e16\u0e27 SOA \u0e08\u0e32\u0e01 njacc_soa1007 (\u0e2a\u0e15\u0e32\u0e07\u0e04\u0e4c) \u00b7 \u0e22\u0e2d\u0e14\u0e43\u0e19 Popup \u0e41\u0e25\u0e30\u0e44\u0e1f\u0e25\u0e4c Excel \u0e43\u0e0a\u0e49\u0e0a\u0e38\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e19\u0e40\u0e2a\u0e21\u0e2d \u2500\u2500 */
function RW1007(o) {
  let e = C1006(o.e), f = C1006(o.f), g = C1006(o.w1), h = C1006(o.w3), x = C1006(o.wx);
  return { inv: WS1006(o.invoice_no), date: String(o.invoice_date || "").slice(0, 10), kind: o.kind, e: e, f: f, d: e + f, g: g, h: h, x: x, t: e + f - g - h - x, out: C1006(o.outstanding) };
}
function SM1007(rows) { let s = { n: rows.length, e: 0, f: 0, d: 0, g: 0, h: 0, t: 0 }; rows.forEach((r) => { s.e += r.e; s.f += r.f; s.d += r.d; s.g += r.g; s.h += r.h; s.t += r.t; }); return s; }
/* \u2500\u2500 \u0e0a\u0e35\u0e15\u0e15\u0e48\u0e2d\u0e40\u0e19\u0e37\u0e48\u0e2d\u0e07\u0e41\u0e1a\u0e1a\u0e15\u0e49\u0e19\u0e09\u0e1a\u0e31\u0e1a : \u2264 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 = \u0e41\u0e16\u0e27\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07 Template \u00b7 > 18 = \u0e15\u0e48\u0e2d\u0e41\u0e16\u0e27\u0e25\u0e07\u0e21\u0e32 (\u0e2a\u0e39\u0e07 27 pt \u00b7 Style \u0e41\u0e16\u0e27 10) \u2192 \u0e40\u0e27\u0e49\u0e19 1 \u0e41\u0e16\u0e27 \u2192 TOTAL \u0e04\u0e23\u0e31\u0e49\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27 \u2500\u2500 */
function SH1007(g, asof) {
  let ss = SS1006.slice(), si = new Map(ss.map((s, j) => [s, j])), cnt = 0, F = [], X = [];
  let S = (s) => { s = String(s == null ? "" : s); cnt++; if (!si.has(s)) { si.set(s, ss.length); ss.push(s); } return si.get(s); };
  let cs = (r, s, v) => `<c r="${r}" s="${s}" t="s"><v>${S(v)}</v></c>`, ce = (r, s) => `<c r="${r}" s="${s}"/>`, cn = (r, s, v) => `<c r="${r}" s="${s}"><v>${v}</v></c>`;
  let cf = (r, s, f, v) => { F.push(r); return `<c r="${r}" s="${s}"><f>${f}</f><v>${v}</v></c>`; };
  let n = g.rows.length, L = Math.max(n, 18), last = 9 + L, rb = 10 + L, rt = 11 + L, rk = 12 + L, rz = 16 + L, tot = SM1007(g.rows);
  let six = (r) => ["D", "E", "F", "G", "H", "I"].map((c) => ce(c + r, 2)).join("");
  X.push(`<row r="1" spans="1:10" x14ac:dyDescent="0.3">${cs("A1", 1, "Customer Name")}${g.cust ? cs("C1", 2, g.cust) : ce("C1", 2)}${six(1)}</row>`);
  X.push(`<row r="3" spans="1:10" x14ac:dyDescent="0.3">${cs("A3", 1, "Company  Name  : ")}${g.comp ? cs("C3", 2, g.comp) : ce("C3", 2)}${six(3)}</row>`);
  X.push(`<row r="5" spans="1:10" x14ac:dyDescent="0.3">${cs("A5", 1, "\u0e22\u0e2d\u0e14\u0e2a\u0e23\u0e38\u0e1b  \u0e13  \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48")}${cn("C5", 21, asof)}${six(5)}</row>`);
  X.push(`<row r="7" spans="1:10" ht="31.5" customHeight="1" x14ac:dyDescent="0.3">${cs("A7", 20, "\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA)")}${["B", "C", "D", "E", "F", "G", "H", "I"].map((c) => ce(c + "7", 20)).join("")}</row>`);
  X.push(`<row r="8" spans="1:10" s="4" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.25">${[["A", "NO."], ["B", "INVOICE DATE"], ["C", "INVOICE NO."], ["D", "AMOUNT"], ["E", " SERVICE"], ["F", "ADVANCE"], ["G", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22"], ["H", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22"], ["I", "TOTAL "]].map(([c, v]) => cs(c + "8", 3, v)).join("")}</row>`);
  X.push(`<row r="9" spans="1:10" s="4" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.25">${cs("A9", 5, "\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48")}${cs("B9", 5, "\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48")}${cs("C9", 5, "\u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e43\u0e1a\u0e41\u0e08\u0e49\u0e07\u0e2b\u0e19\u0e35\u0e49")}${cs("D9", 5, "\u0e22\u0e2d\u0e14\u0e40\u0e07\u0e34\u0e19")}${cs("E9", 5, "\u0e04\u0e48\u0e32\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23")}${cs("F9", 5, "\u0e2a\u0e33\u0e23\u0e2d\u0e07\u0e08\u0e48\u0e32\u0e22")}${cn("G9", 6, "0.01")}${cn("H9", 6, "0.03")}${cs("I9", 5, "\u0e2a\u0e38\u0e17\u0e18\u0e34\u0e08\u0e48\u0e32\u0e22")}</row>`);
  for (let k = 0; k < L; k++) {
    let rn = 10 + k, it = g.rows[k], row = `<row r="${rn}" spans="1:10" s="14" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.3">`;
    if (it) {
      let ds = D1006(it.date);
      row += cn("A" + rn, 7, k + 1) + (ds != null ? cn("B" + rn, 8, ds) : ce("B" + rn, 8)) + cs("C" + rn, 9, it.inv) + cf("D" + rn, 10, `E${rn}+F${rn}`, V1006(it.d)) + cn("E" + rn, 11, V1006(it.e)) + cn("F" + rn, 11, V1006(it.f))
        + (it.g ? cn("G" + rn, 11, V1006(it.g)) : ce("G" + rn, 11)) + cn("H" + rn, 12, V1006(it.h)) + cf("I" + rn, 11, `D${rn}-G${rn}-H${rn}`, V1006(it.d - it.g - it.h)) + (k === 0 ? ce("J" + rn, 13) : "");
    } else {   /* \u0e41\u0e16\u0e27\u0e27\u0e48\u0e32\u0e07\u0e02\u0e2d\u0e07 Template (\u2264 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23) \u2014 \u0e04\u0e07\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48\u0e41\u0e25\u0e30\u0e23\u0e39\u0e1b\u0e41\u0e1a\u0e1a\u0e40\u0e14\u0e34\u0e21 */
      row += cn("A" + rn, 7, k + 1) + ce("B" + rn, 7) + ce("C" + rn, 9) + ce("D" + rn, 9) + ce("E" + rn, 11) + ce("F" + rn, 11) + ce("G" + rn, 11) + ce("H" + rn, 15) + ce("I" + rn, 11) + (k === 0 ? ce("J" + rn, 13) : "");
    }
    X.push(row + "</row>");
  }
  X.push(`<row r="${rb}" spans="1:10" ht="27" customHeight="1" x14ac:dyDescent="0.3"/>`);
  let sm = (c) => `SUM(${c}10:${c}${last})`;
  X.push(`<row r="${rt}" spans="1:10" ht="27" customHeight="1" thickBot="1" x14ac:dyDescent="0.35">${cs("A" + rt, 19, "TOTAL (\u0e22\u0e2d\u0e14\u0e23\u0e27\u0e21)")}${ce("B" + rt, 19)}${ce("C" + rt, 19)}`
    + cf("D" + rt, 16, sm("D"), V1006(tot.d)) + cf("E" + rt, 16, sm("E"), V1006(tot.e)) + cf("F" + rt, 16, sm("F"), V1006(tot.f)) + cf("G" + rt, 16, sm("G"), V1006(tot.g))
    + cf("H" + rt, 16, sm("H"), V1006(tot.h)) + cf("I" + rt, 16, sm("I"), V1006(tot.t)) + ce("J" + rt, 17) + "</row>");
  X.push(`<row r="${rk}" spans="1:10" ht="14.4" thickTop="1" x14ac:dyDescent="0.3"/>`);
  X.push(`<row r="${rz}" spans="9:9" x14ac:dyDescent="0.3">${ce("I" + rz, 18)}</row>`);
  let tpl = TP1006["xl/worksheets/sheet1.xml"], a = tpl.indexOf("<sheetData>"), b = tpl.indexOf("</mergeCells>") + 13;
  let sheet = tpl.slice(0, a).replace('<dimension ref="A1:J34"/>', `<dimension ref="A1:J${rz}"/>`) + "<sheetData>" + X.join("") + `</sheetData><mergeCells count="2"><mergeCell ref="A${rt}:C${rt}"/><mergeCell ref="A7:I7"/></mergeCells>` + tpl.slice(b);
  let sst = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${cnt}" uniqueCount="${ss.length}">` + ss.map((s) => (/^\s|\s$/.test(s) ? `<si><t xml:space="preserve">${XE1006(s)}</t></si>` : `<si><t>${XE1006(s)}</t></si>`)).join("") + "</sst>";
  let chain = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<calcChain xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` + F.map((r, j) => (j === 0 ? `<c r="${r}" i="1"/>` : `<c r="${r}"/>`)).join("") + "</calcChain>";
  return { sheet: sheet, sst: sst, chain: chain, tot: tot, total_row: rt };
}
function FN1007(cust, iso) { return "\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 " + String(cust || "").replace(/[\\/?*[\]:"<>|\u0000-\u001F]/g, " ").replace(/\s+/g, " ").trim() + " " + iso.slice(8, 10) + "." + iso.slice(5, 7) + "." + iso.slice(2, 4) + ".xlsx"; }
function BK1007(g, iso) {
  let enc = new TextEncoder(), sh = SH1007(g, D1006(iso)), files = OR1006.map((n) => {
    if (n === "xl/worksheets/sheet1.xml") return [n, enc.encode(sh.sheet)];
    if (n === "xl/sharedStrings.xml") return [n, enc.encode(sh.sst)];
    if (n === "xl/calcChain.xml") return [n, enc.encode(sh.chain)];
    if (TB1006[n]) { let b = atob(TB1006[n]), u = new Uint8Array(b.length); for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); return [n, u]; }
    return [n, enc.encode(TP1006[n])];
  });
  return { blob: ZP1006(files), name: FN1007(g.cust, iso), tot: sh.tot, total_row: sh.total_row, sheet: sh };
}
/* \u2500\u2500 \u0e0a\u0e37\u0e48\u0e2d\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17\u0e1c\u0e39\u0e49\u0e2d\u0e2d\u0e01\u0e43\u0e1a\u0e41\u0e08\u0e49\u0e07\u0e2b\u0e19\u0e35\u0e49 = \u0e04\u0e48\u0e32\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e2b\u0e31\u0e27 INVOICE \u0e02\u0e2d\u0e07\u0e23\u0e30\u0e1a\u0e1a (issuerName) \u2500\u2500 */
async function IS1007() { try { let m = await import("./chunk-TKN6STDT.js"); return (m && m.a && (m.a.issuerName || m.a.issuerNameMae)) || ""; } catch (e) { return ""; } }
/* \u2500\u2500 \u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 / \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e2a\u0e23\u0e38\u0e1b\u0e22\u0e2d\u0e14 / \u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 / \u0e15\u0e23\u0e27\u0e08\u0e2a\u0e2d\u0e1a / EXPORT \u2500\u2500 */
var CU1007 = {};
function ST1007() {
  if (document.getElementById("st1007")) return;
  let s = document.createElement("style"); s.id = "st1007";
  s.textContent = ".d1007-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:9990;display:flex;align-items:flex-start;justify-content:center;padding:4vh 12px;overflow:auto}"
    + ".d1007{background:#fff;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.25);width:min(1080px,100%);display:flex;flex-direction:column;max-height:92vh}"
    + ".d1007 h3{margin:0;padding:14px 18px;border-bottom:1px solid #e2e8f0;font-size:16px;display:flex;gap:10px;align-items:center}.d1007 h3 small{font-weight:600;color:#0f766e;background:#ccfbf1;border-radius:999px;padding:2px 10px;font-size:12px}"
    + ".d1007-f{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;padding:14px 18px}.d1007-f label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#334155}"
    + ".d1007-cb{position:relative;min-width:min(460px,90vw)}.d1007-cb input,.d1007-f input[type=date]{height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:0 10px;font-size:14px;width:100%;box-sizing:border-box}"
    + ".d1007-ls{position:absolute;left:0;right:0;top:100%;margin-top:2px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;max-height:300px;overflow:auto;z-index:2;box-shadow:0 10px 24px rgba(0,0,0,.12)}"
    + ".d1007-ls div{padding:7px 10px;cursor:pointer;font-size:13px;border-bottom:1px solid #f1f5f9}.d1007-ls div.on,.d1007-ls div:hover{background:#ecfdf5}.d1007-ls small{color:#64748b;margin-left:6px}.d1007-ls .em{color:#64748b;cursor:default}"
    + ".d1007-b{height:40px;border-radius:8px;border:0;color:#fff;font-weight:700;padding:0 16px;cursor:pointer}.d1007-b:disabled{opacity:.45;cursor:not-allowed}.d1007-b.go{background:#1D4ED8}.d1007-b.xl{background:#16A34A}.d1007-b.cx{background:#64748b}"
    + ".d1007-s{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;padding:0 18px 12px}.d1007-s div{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px}.d1007-s b{display:block;font-size:11px;color:#64748b;font-weight:600}.d1007-s span{font-size:14px;font-weight:700;color:#0f172a;word-break:break-word}"
    + ".d1007-s div.c1{grid-column:span 2}.d1007-m{padding:0 18px 10px;font-size:13px}.d1007-m.err{color:#b91c1c;font-weight:700}.d1007-m.ok{color:#0f766e}"
    + ".d1007-t{overflow:auto;padding:0 18px 16px;min-height:80px}.d1007-t table{width:100%;border-collapse:collapse;font-size:12.5px}.d1007-t th{position:sticky;top:0;background:#17365D;color:#fff;padding:6px;font-weight:700}.d1007-t td{border-bottom:1px solid #e2e8f0;padding:5px 6px}.d1007-t td.r{text-align:right;font-variant-numeric:tabular-nums}.d1007-t td.c{text-align:center}"
    + "@media (max-width:760px){.d1007-s{grid-template-columns:repeat(2,minmax(0,1fr))}.d1007-s div.c1{grid-column:span 2}}";
  document.head.appendChild(s);
}
function H1007(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
function M1007(c) { return (c / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function DT1007(s) { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
function ER1007(e) {
  let m = String((e && (e.message || e.msg || e.error_description)) || e || "");
  if (/NJACC_SOA1007_DISABLED/.test(m)) return "\u0e1b\u0e34\u0e14\u0e01\u0e32\u0e23\u0e43\u0e0a\u0e49\u0e07\u0e32\u0e19 EXCEL SOA DSV \u0e2d\u0e22\u0e39\u0e48";
  if (/njacc_soa1007|PGRST202|Could not find the function/i.test(m)) return "\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49\u0e23\u0e31\u0e19 RUN-1007 \u0e1a\u0e19\u0e10\u0e32\u0e19\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 \u2014 \u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49";
  if (/FORBIDDEN/.test(m)) return "\u0e44\u0e21\u0e48\u0e21\u0e35\u0e2a\u0e34\u0e17\u0e18\u0e34\u0e4c\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 FINANCE";
  if (/NJACC_SOA1007_CUSTOMER/.test(m)) return "\u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01";
  return m || "\u0e40\u0e01\u0e34\u0e14\u0e02\u0e49\u0e2d\u0e1c\u0e34\u0e14\u0e1e\u0e25\u0e32\u0e14";
}
async function OPEN1007(opt) {
  ST1007();
  let sys = opt && opt.sys === "XLS" ? "XLS" : "ACC", rpc = opt && opt.rpc, toast = (opt && opt.toast) || (() => {});
  if (typeof rpc !== "function") throw new Error("RPC \u0e44\u0e21\u0e48\u0e1e\u0e23\u0e49\u0e2d\u0e21");
  let td = TD1006().iso, st = { key: "", name: "", res: null, busy: !1, tok: 0 }, list = CU1007[sys] || null, cached = !!list;
  let ov = document.createElement("div"); ov.className = "d1007-ov";
  ov.innerHTML = `<div class="d1007" role="dialog" aria-modal="true" aria-label="EXCEL SOA DSV">
    <h3>EXCEL SOA DSV \u2014 \u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA)<small>${sys === "XLS" ? "\u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32 (UPLOAD EXCEL)" : "\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48 (ACCOUNTING)"}</small></h3>
    <div class="d1007-f">
      <label>CUSTOMER NAME<div class="d1007-cb"><input type="text" data-q1007 placeholder="\u0e1e\u0e34\u0e21\u0e1e\u0e4c\u0e0a\u0e37\u0e48\u0e2d\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 / \u0e23\u0e2b\u0e31\u0e2a\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e04\u0e49\u0e19\u0e2b\u0e32" autocomplete="off"><div class="d1007-ls" data-l1007 hidden></div></div></label>
      <label>\u0e22\u0e2d\u0e14\u0e2a\u0e23\u0e38\u0e1b \u0e13 \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48<input type="date" data-d1007 value="${td}" max="${td}"></label>
      <button type="button" class="d1007-b go" data-go1007 disabled>\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25</button>
      <button type="button" class="d1007-b xl" data-xl1007 disabled>EXPORT EXCEL</button>
      <button type="button" class="d1007-b cx" data-cx1007>\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01</button>
    </div>
    <div class="d1007-s" data-s1007></div><div class="d1007-m" data-m1007>\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e41\u0e25\u0e30\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e2a\u0e23\u0e38\u0e1b\u0e22\u0e2d\u0e14 \u0e41\u0e25\u0e49\u0e27\u0e01\u0e14 \u201c\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u201d \u2014 \u0e23\u0e30\u0e1a\u0e1a\u0e14\u0e36\u0e07 INVOICE \u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14\u0e02\u0e2d\u0e07\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 (SERVICE + ADVANCE) \u0e04\u0e23\u0e1a\u0e17\u0e38\u0e01\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 \u0e44\u0e21\u0e48\u0e02\u0e36\u0e49\u0e19\u0e01\u0e31\u0e1a\u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07 / \u0e2b\u0e19\u0e49\u0e32 / \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e15\u0e34\u0e4a\u0e01\u0e43\u0e19\u0e15\u0e32\u0e23\u0e32\u0e07\u0e2b\u0e25\u0e31\u0e01</div>
    <div class="d1007-t" data-t1007></div></div>`;
  document.body.appendChild(ov);
  let $ = (s) => ov.querySelector(s), q = $("[data-q1007]"), ls = $("[data-l1007]"), dt = $("[data-d1007]"), go = $("[data-go1007]"), xl = $("[data-xl1007]");
  let msg = (t, k) => { let m = $("[data-m1007]"); m.className = "d1007-m" + (k ? " " + k : ""); m.textContent = t; };
  let close = () => { ov.remove(); document.removeEventListener("keydown", esc, !0); };
  let esc = (ev) => { if (ev.key === "Escape") { if (!ls.hidden) { ls.hidden = !0; ev.stopPropagation(); return; } close(); } };
  document.addEventListener("keydown", esc, !0);
  let clear = () => { st.res = null; st.tok++; xl.disabled = !0; $("[data-s1007]").innerHTML = ""; $("[data-t1007]").innerHTML = ""; };
  let sync = () => { go.disabled = !st.key || st.busy || !dt.value; xl.disabled = !st.res || !st.res.rows.length || st.busy || st.res.key !== st.key || st.res.asof !== dt.value || !!st.res.block; };
  let lab = (c) => c.name + (c.code ? "  [" + c.code + "]" : "") + (c.unmapped ? "  (\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e1c\u0e39\u0e01 CUSTOMER)" : "");
  let norm = (s) => String(s || "").toUpperCase().replace(/\s+/g, " ").trim();
  let hi = -1, shown = [];
  let draw = () => {
    if (!list) { ls.innerHTML = '<div class="em">\u0e01\u0e33\u0e25\u0e31\u0e07\u0e42\u0e2b\u0e25\u0e14\u0e23\u0e32\u0e22\u0e0a\u0e37\u0e48\u0e2d\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u2026</div>'; ls.hidden = !1; return; }
    let k = norm(q.value), out = [];
    for (let c of list) { if (!k || norm(c.name).includes(k) || norm(c.code).includes(k) || (c.alias || []).some((a) => norm(a).includes(k))) { out.push(c); if (out.length >= 200) break; } }
    shown = out; hi = out.length ? 0 : -1;
    ls.innerHTML = out.length ? out.map((c, j) => `<div data-i1007="${j}" class="${j === hi ? "on" : ""}">${H1007(c.name)}${c.code ? `<small>${H1007(c.code)}</small>` : ""}${c.unmapped ? "<small>\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e1c\u0e39\u0e01 CUSTOMER</small>" : ""}${c.alias && c.alias.length && c.alias.some((a) => norm(a) !== norm(c.name)) ? `<small>Excel : ${H1007(c.alias.join(", "))}</small>` : ""}</div>`).join("") : '<div class="em">\u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32</div>';
    ls.hidden = !1;
  };
  let pick = (c) => { if (!c) return; let ch = st.key !== c.key; st.key = c.key; st.name = c.name; q.value = lab(c); ls.hidden = !0; ch && (clear(), msg("\u0e01\u0e14 \u201c\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u201d \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e14\u0e36\u0e07 INVOICE \u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e02\u0e2d\u0e07 " + c.name)); sync(); };
  q.addEventListener("focus", draw); q.addEventListener("click", draw);
  q.addEventListener("input", () => { if (st.key) { st.key = ""; st.name = ""; clear(); msg("\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e08\u0e32\u0e01\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23"); } draw(); sync(); });
  q.addEventListener("keydown", (ev) => {
    if (ls.hidden && (ev.key === "ArrowDown" || ev.key === "Enter")) { draw(); ev.preventDefault(); return; }
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { if (!shown.length) return; hi = (hi + (ev.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length; ls.querySelectorAll("[data-i1007]").forEach((x, j) => x.classList.toggle("on", j === hi)); let o = ls.querySelector(".on"); o && o.scrollIntoView({ block: "nearest" }); ev.preventDefault(); }
    else if (ev.key === "Enter") { hi >= 0 && pick(shown[hi]); ev.preventDefault(); }
  });
  ls.addEventListener("mousedown", (ev) => { let d = ev.target.closest("[data-i1007]"); if (!d) return; ev.preventDefault(); pick(shown[+d.dataset.i1007]); });
  ov.addEventListener("mousedown", (ev) => { if (!ev.target.closest(".d1007-cb")) ls.hidden = !0; });
  dt.addEventListener("change", () => { if (dt.value > td) dt.value = td; clear(); st.key && msg("\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e2a\u0e23\u0e38\u0e1b\u0e22\u0e2d\u0e14\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 \u2014 \u0e01\u0e14 \u201c\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u201d \u0e43\u0e2b\u0e21\u0e48"); sync(); });
  $("[data-cx1007]").onclick = close;
  ov.addEventListener("click", (ev) => { if (ev.target === ov) close(); });
  go.onclick = async () => {
    if (go.disabled) return; clear(); st.busy = !0; sync(); let tk = st.tok, key = st.key, asof = dt.value; msg("\u0e01\u0e33\u0e25\u0e31\u0e07\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u2026");
    try {
      let r = await rpc("njacc_soa1007", { p: { sys: sys, key: key, as_of: asof } });
      if (tk !== st.tok) return;
      let rows = ((r && r.rows) || []).map(RW1007);
      rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : NK1006(a.inv) < NK1006(b.inv) ? -1 : NK1006(a.inv) > NK1006(b.inv) ? 1 : 0));
      let seen = new Set(), dup = rows.filter((x) => (seen.has(x.inv.toUpperCase()) ? !0 : (seen.add(x.inv.toUpperCase()), !1)));
      let bad = rows.filter((x) => Math.abs(x.t - x.out) > 1), ox = rows.filter((x) => x.x);
      let cust = WS1006((r && r.customer && r.customer.name) || st.name), sm = SM1007(rows);
      st.res = { key: key, asof: (r && r.as_of) || asof, cust: cust, rows: rows, block: dup.length || bad.length || ox.length ? 1 : 0 };
      let box = [["c1", "CUSTOMER NAME", H1007(cust)], ["", "\u0e08\u0e33\u0e19\u0e27\u0e19 INVOICE", sm.n.toLocaleString("th-TH")], ["", "SERVICE", M1007(sm.e)], ["", "ADVANCE", M1007(sm.f)], ["", "AMOUNT", M1007(sm.d)], ["", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22 1%", M1007(sm.g)], ["", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22 3%", M1007(sm.h)], ["c1", "\u0e22\u0e2d\u0e14\u0e2a\u0e38\u0e17\u0e18\u0e34 TOTAL", M1007(sm.t)]];
      $("[data-s1007]").innerHTML = box.map(([c, a, b]) => `<div class="${c}"><b>${a}</b><span>${b}</span></div>`).join("");
      if (!rows.length) msg("\u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e02\u0e2d\u0e07\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01", "err");
      else if (dup.length) msg("\u274c \u0e1e\u0e1a\u0e40\u0e25\u0e02 INVOICE \u0e0b\u0e49\u0e33 (" + dup.map((x) => x.inv).slice(0, 5).join(", ") + ") \u2014 \u0e44\u0e21\u0e48 EXPORT", "err");
      else if (bad.length) msg("\u274c \u0e22\u0e2d\u0e14\u0e2a\u0e38\u0e17\u0e18\u0e34\u0e44\u0e21\u0e48\u0e15\u0e23\u0e07\u0e01\u0e31\u0e1a\u0e22\u0e2d\u0e14\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30 (" + bad.map((x) => x.inv).slice(0, 5).join(", ") + ") \u2014 \u0e44\u0e21\u0e48 EXPORT", "err");
      else if (ox.length) msg("\u274c \u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22\u0e2d\u0e31\u0e15\u0e23\u0e32\u0e2d\u0e37\u0e48\u0e19\u0e17\u0e35\u0e48\u0e44\u0e21\u0e48\u0e43\u0e0a\u0e48 1% / 3% (" + ox.map((x) => x.inv).slice(0, 5).join(", ") + ") \u2014 \u0e41\u0e1a\u0e1a\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e23\u0e2d\u0e07\u0e23\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30 1% / 3% \u00b7 \u0e44\u0e21\u0e48 EXPORT", "err");
      else msg("\u0e22\u0e2d\u0e14\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30 \u0e13 " + DT1007(st.res.asof) + " \u00b7 " + sm.n.toLocaleString("th-TH") + " INVOICE \u00b7 \u0e15\u0e23\u0e27\u0e08\u0e2a\u0e2d\u0e1a\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e41\u0e25\u0e49\u0e27\u0e01\u0e14 EXPORT EXCEL (\u0e22\u0e2d\u0e14\u0e43\u0e19\u0e44\u0e1f\u0e25\u0e4c = \u0e22\u0e2d\u0e14\u0e43\u0e19\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49)", "ok");
      $("[data-t1007]").innerHTML = rows.length ? `<table><thead><tr><th>NO.</th><th>INVOICE DATE</th><th>INVOICE NO.</th><th>AMOUNT</th><th>SERVICE</th><th>ADVANCE</th><th>1%</th><th>3%</th><th>TOTAL</th></tr></thead><tbody>`
        + rows.map((x, j) => `<tr><td class="c">${j + 1}</td><td class="c">${DT1007(x.date)}</td><td>${H1007(x.inv)}</td><td class="r">${M1007(x.d)}</td><td class="r">${M1007(x.e)}</td><td class="r">${M1007(x.f)}</td><td class="r">${M1007(x.g)}</td><td class="r">${M1007(x.h)}</td><td class="r">${M1007(x.t)}</td></tr>`).join("") + "</tbody></table>" : "";
    } catch (e) { tk === st.tok && msg("\u0e14\u0e36\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + ER1007(e), "err"); }
    finally { if (tk === st.tok) { st.busy = !1; sync(); } }
  };
  xl.onclick = async () => {
    if (xl.disabled || !st.res) return; xl.disabled = !0;
    try {
      let comp = await IS1007(), r = st.res, f = BK1007({ cust: r.cust, comp: comp, rows: r.rows }, r.asof);
      let url = URL.createObjectURL(f.blob), a = document.createElement("a"); a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e4);
      msg("EXPORT \u0e41\u0e25\u0e49\u0e27 : " + f.name + " \u00b7 " + r.rows.length.toLocaleString("th-TH") + " INVOICE \u00b7 TOTAL " + M1007(f.tot.t), "ok");
    } catch (e) { msg("EXPORT \u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + ER1007(e), "err"); }
    finally { sync(); }
  };
  (async () => {   /* \u0e23\u0e32\u0e22\u0e0a\u0e37\u0e48\u0e2d\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e25\u0e48\u0e32\u0e2a\u0e38\u0e14\u0e17\u0e38\u0e01\u0e04\u0e23\u0e31\u0e49\u0e07\u0e17\u0e35\u0e48\u0e40\u0e1b\u0e34\u0e14 (\u0e43\u0e0a\u0e49\u0e0a\u0e38\u0e14\u0e40\u0e14\u0e34\u0e21\u0e23\u0e30\u0e2b\u0e27\u0e48\u0e32\u0e07\u0e42\u0e2b\u0e25\u0e14) */
    try { let r = await rpc("njacc_soa1007_customers", { p: { sys: sys } }); list = CU1007[sys] = (r && r.rows) || []; if (!ls.hidden) draw(); }
    catch (e) { cached || msg("\u0e42\u0e2b\u0e25\u0e14\u0e23\u0e32\u0e22\u0e0a\u0e37\u0e48\u0e2d\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + ER1007(e), "err"); }
  })();
  setTimeout(() => q.focus(), 30);
  return ov;
}

/* \u2550\u2550\u2550 V.1025 (local1025) : EXCEL SOA DSV \u2014 \u0e01\u0e14\u0e41\u0e25\u0e49\u0e27\u0e14\u0e32\u0e27\u0e19\u0e4c\u0e42\u0e2b\u0e25\u0e14\u0e17\u0e31\u0e19\u0e17\u0e35 (\u0e44\u0e21\u0e48\u0e21\u0e35 Popup) \u00b7 \u0e43\u0e0a\u0e49\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07\u0e2b\u0e19\u0e49\u0e32\u0e23\u0e32\u0e22\u0e07\u0e32\u0e19 \u00b7 \u0e04\u0e23\u0e1a\u0e17\u0e38\u0e01\u0e2b\u0e19\u0e49\u0e32
   + 2 \u0e04\u0e2d\u0e25\u0e31\u0e21\u0e19\u0e4c\u0e17\u0e49\u0e32\u0e22\u0e15\u0e32\u0e23\u0e32\u0e07 : \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 (J) \u00b7 \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 (K) \u0e02\u0e2d\u0e07\u0e41\u0e15\u0e48\u0e25\u0e30\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e15\u0e32\u0e21\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e08\u0e23\u0e34\u0e07 \u00b7 \u0e2b\u0e31\u0e27\u0e02\u0e49\u0e2d / \u0e2a\u0e39\u0e15\u0e23\u0e40\u0e14\u0e34\u0e21\u0e04\u0e07\u0e40\u0e14\u0e34\u0e21 (D = E+F \u00b7 I = D-G-H \u00b7 TOTAL = SUM)
   \u0e0a\u0e35\u0e15\u0e40\u0e14\u0e35\u0e22\u0e27\u0e15\u0e48\u0e2d\u0e40\u0e19\u0e37\u0e48\u0e2d\u0e07 : \u0e40\u0e01\u0e34\u0e19 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 = \u0e15\u0e48\u0e2d\u0e41\u0e16\u0e27\u0e25\u0e07\u0e21\u0e32 \u00b7 TOTAL \u0e04\u0e23\u0e31\u0e49\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27\u0e14\u0e49\u0e32\u0e19\u0e25\u0e48\u0e32\u0e07\u0e2a\u0e38\u0e14 \u00b7 \u0e44\u0e1f\u0e25\u0e4c\u0e40\u0e14\u0e35\u0e22\u0e27\u0e15\u0e48\u0e2d\u0e01\u0e32\u0e23\u0e01\u0e14 1 \u0e04\u0e23\u0e31\u0e49\u0e07 (\u0e44\u0e21\u0e48\u0e41\u0e22\u0e01\u0e44\u0e1f\u0e25\u0e4c\u0e15\u0e32\u0e21\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32)
   \u0e22\u0e2d\u0e14\u0e41\u0e15\u0e48\u0e25\u0e30\u0e41\u0e16\u0e27\u0e15\u0e23\u0e27\u0e08\u0e01\u0e31\u0e1a\u0e22\u0e2d\u0e14\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e08\u0e23\u0e34\u0e07\u0e02\u0e2d\u0e07\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e01\u0e48\u0e2d\u0e19\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e44\u0e1f\u0e25\u0e4c (\u0e44\u0e21\u0e48\u0e15\u0e23\u0e07 = \u0e44\u0e21\u0e48\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e44\u0e1f\u0e25\u0e4c \u0e41\u0e08\u0e49\u0e07\u0e40\u0e25\u0e02 INVOICE) \u00b7 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27 \u2550\u2550\u2550 */
/* \u2500\u2500 V.1025 : \u0e41\u0e1b\u0e25\u0e07\u0e41\u0e16\u0e27\u0e02\u0e2d\u0e07\u0e41\u0e15\u0e48\u0e25\u0e30\u0e2b\u0e19\u0e49\u0e32\u0e08\u0e2d \u2192 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 SOA (\u0e2a\u0e15\u0e32\u0e07\u0e04\u0e4c) \u2014 \u0e0a\u0e38\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e1a V.1006 (\u0e15\u0e23\u0e27\u0e08\u0e22\u0e2d\u0e14\u0e01\u0e31\u0e1a\u0e22\u0e2d\u0e14\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e08\u0e23\u0e34\u0e07) \u00b7 \u0e04\u0e37\u0e19 {row} / {skip} / {err} \u2500\u2500 */
function NM1025(kind, o, wb) {
  let inv = WS1006(o && o.invoice_no);
  if (!inv || /^DRAFT-/i.test(inv)) return { skip: "\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e21\u0e35\u0e40\u0e25\u0e02 INVOICE \u0e08\u0e23\u0e34\u0e07" };
  let cust = WS1006(kind === "ADV_XLS" ? (o.cust_name || o.customer_name) : o.customer_name), comp = WS1006(o.company_invoice);
  let svc = C1006(o.service_amount), vat = C1006(o.vat_amount), adv = C1006(o.advance_amount), wht = C1006(o.wht_amount), w1 = 0, w3 = 0, exp = null, key;
  if (kind === "RCP_ACC") {
    key = "I:" + (o.invoice_id || inv);
    exp = o.outstanding != null ? C1006(o.outstanding) : C1006(o.net_payable);
  } else if (kind === "RCP_XLS") {
    key = "X:" + (o.rx823_id || inv);
    exp = o.outstanding != null ? C1006(o.outstanding) : C1006(o.net_payable);
  } else if (kind === "ADV_ACC") {
    key = "I:" + (o.invoice_id || inv);
    let st = String(o.advance_status || "").toUpperCase(), ps = String(o.payment_status || "").toUpperCase(), is = String(o.invoice_status || "POSTED").toUpperCase();
    if (st === "PAID" || st === "SETTLED" || ps === "PAID") return { skip: inv + " : \u0e0a\u0e33\u0e23\u0e30\u0e41\u0e25\u0e49\u0e27" };
    if (is && is !== "POSTED" && is !== "ISSUED") return { skip: inv + " : \u0e2a\u0e16\u0e32\u0e19\u0e30 INVOICE " + is };
    if (String(o.operational_status || "").toUpperCase() === "CANCELED") return { skip: inv + " : \u0e22\u0e01\u0e40\u0e25\u0e34\u0e01\u0e41\u0e25\u0e49\u0e27" };
    exp = o.net_payable != null ? C1006(o.net_payable) : null;
  } else if (kind === "ADV_XLS") {
    key = "A:" + (o.id || inv);
    let why = String(o.reason || "");
    if (/\u0e43\u0e19 ACCOUNTING|\u0e2d\u0e2d\u0e01 RECEIPT ADVANCE \u0e41\u0e25\u0e49\u0e27|\u0e44\u0e21\u0e48\u0e21\u0e35\u0e22\u0e2d\u0e14 ADVANCE/.test(why)) return { skip: inv + " : " + why };
    svc = 0; vat = 0; wht = 0;
  } else return { skip: "\u0e44\u0e21\u0e48\u0e23\u0e39\u0e49\u0e08\u0e31\u0e01\u0e41\u0e2b\u0e25\u0e48\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25" };
  /* \u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22 : \u0e22\u0e2d\u0e14\u0e08\u0e23\u0e34\u0e07\u0e15\u0e32\u0e21\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23 \u0e41\u0e22\u0e01\u0e15\u0e32\u0e21\u0e2d\u0e31\u0e15\u0e23\u0e32 (\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48 = \u0e2d\u0e31\u0e15\u0e23\u0e32\u0e23\u0e32\u0e22\u0e1a\u0e23\u0e23\u0e17\u0e31\u0e14\u0e08\u0e23\u0e34\u0e07\u0e02\u0e2d\u0e07 INVOICE \u00b7 \u0e23\u0e30\u0e1a\u0e1a\u0e40\u0e01\u0e48\u0e32 = \u0e22\u0e2d\u0e14\u0e40\u0e14\u0e35\u0e22\u0e27\u0e02\u0e2d\u0e07\u0e44\u0e1f\u0e25\u0e4c \u0e40\u0e17\u0e35\u0e22\u0e1a\u0e2d\u0e31\u0e15\u0e23\u0e32\u0e01\u0e31\u0e1a\u0e04\u0e48\u0e32\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23) */
  if (wht) {
    if (kind === "RCP_ACC" || kind === "ADV_ACC") {
      let b = wb && wb.get(String(o.invoice_id || ""));
      if (!b) return { err: inv + " : \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e31\u0e15\u0e23\u0e32\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22\u0e23\u0e32\u0e22\u0e1a\u0e23\u0e23\u0e17\u0e31\u0e14\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49" };
      for (let x of b) { let r = Number(x.rate), a = C1006(x.amount); if (r === 1) w1 += a; else if (r === 3) w3 += a; else return { err: inv + " : \u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22\u0e2d\u0e31\u0e15\u0e23\u0e32 " + x.rate + "% (\u0e41\u0e1a\u0e1a\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e21\u0e35\u0e40\u0e09\u0e1e\u0e32\u0e30 1% / 3%)" }; }
      if (w1 + w3 !== wht) return { err: inv + " : \u0e22\u0e2d\u0e14\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22\u0e23\u0e32\u0e22\u0e1a\u0e23\u0e23\u0e17\u0e31\u0e14 (" + V1006(w1 + w3) + ") \u0e44\u0e21\u0e48\u0e15\u0e23\u0e07\u0e01\u0e31\u0e1a INVOICE (" + V1006(wht) + ")" };
    } else if (wht > 0 && Math.abs(wht - Math.round(svc / 100)) <= 1 && Math.abs(wht - Math.round(svc * 3 / 100)) > 1) w1 = wht;
    else w3 = wht;
  }
  let e = svc + vat, d = e + adv, t = d - w1 - w3;
  if (exp != null && Math.abs(t - exp) > 1) return { err: inv + " : TOTAL \u0e17\u0e35\u0e48\u0e04\u0e33\u0e19\u0e27\u0e13\u0e44\u0e14\u0e49 " + V1006(t) + " \u0e44\u0e21\u0e48\u0e15\u0e23\u0e07\u0e01\u0e31\u0e1a\u0e22\u0e2d\u0e14\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e08\u0e23\u0e34\u0e07 " + V1006(exp) };
  return { row: { key: key, inv: inv, date: String(o.invoice_date || o.doc_date || "").slice(0, 10), cust: cust, comp: comp, cj: [WS1006(o.customer_job_no)], dc: [WS1006(o.customs_declaration_no)], si: [WS1006(o.source_invoice_no)], hb: [WS1006(o.house_bl_no)], mb: [WS1006(o.master_bl_no)], e: e, f: adv, d: d, g: w1, h: w3, t: t } };   /* V.1028 : + \u0e40\u0e25\u0e02\u0e2d\u0e49\u0e32\u0e07\u0e2d\u0e34\u0e07\u0e02\u0e2d\u0e07 JOB (\u0e44\u0e21\u0e48\u0e21\u0e35 = \u0e27\u0e48\u0e32\u0e07) */
}
/* \u2500\u2500 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e31\u0e15\u0e23\u0e32\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48\u0e08\u0e48\u0e32\u0e22\u0e23\u0e32\u0e22\u0e1a\u0e23\u0e23\u0e17\u0e31\u0e14 (njacc_wht_invoice_options \u0e40\u0e14\u0e34\u0e21 \u00b7 \u0e2d\u0e48\u0e32\u0e19\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27) \u2500\u2500 */
async function WB1025(rpc, list) {
  let need = list.filter((o) => o && o.invoice_id && C1006(o.wht_amount)), out = new Map(), i = 0, bad = [];
  async function one() {
    for (; i < need.length;) {
      let o = need[i++], id = String(o.invoice_id), q = WS1006(o.invoice_no);
      try {
        let r = await rpc("njacc_wht_invoice_options", { p: { q: q, page: 1, size: 100 } }), hit = ((r && r.rows) || []).find((x) => String(x.id) === id);
        hit ? out.set(id, Array.isArray(hit.wht_breakdown) ? hit.wht_breakdown : []) : bad.push(q);
      } catch (e) { bad.push(q); }
    }
  }
  await Promise.all([one(), one(), one(), one(), one(), one()]);
  return out;
}
/* V.1028 : 7 \u0e04\u0e2d\u0e25\u0e31\u0e21\u0e19\u0e4c\u0e15\u0e48\u0e2d\u0e17\u0e49\u0e32\u0e22 (J\u2013P) \u0e40\u0e23\u0e35\u0e22\u0e07\u0e15\u0e32\u0e21\u0e19\u0e35\u0e49 \u2014 \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 \u00b7 CUSTOMER JOB NO. \u00b7 \u0e40\u0e25\u0e02\u0e43\u0e1a\u0e02\u0e19\u0e2a\u0e34\u0e19\u0e04\u0e49\u0e32 \u00b7 INVOICE \u0e15\u0e49\u0e19\u0e17\u0e32\u0e07 (SOURCE) \u00b7 HOUSE B/L NO. \u00b7 MASTER B/L NO. \u00b7 \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 (\u0e17\u0e49\u0e32\u0e22\u0e2a\u0e38\u0e14) \u00b7 \u0e17\u0e38\u0e01\u0e0a\u0e48\u0e2d\u0e07\u0e40\u0e1b\u0e47\u0e19 Text */
const RF1028 = ["cj", "dc", "si", "hb", "mb"];
const XC1028 = [["J", "\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17", 38, (it) => it.comp], ["K", "CUSTOMER JOB NO.", 24, (it) => it.cj.filter(Boolean).join(", ")], ["L", "\u0e40\u0e25\u0e02\u0e43\u0e1a\u0e02\u0e19\u0e2a\u0e34\u0e19\u0e04\u0e49\u0e32", 22, (it) => it.dc.filter(Boolean).join(", ")], ["M", "INVOICE \u0e15\u0e49\u0e19\u0e17\u0e32\u0e07 (SOURCE)", 28, (it) => it.si.filter(Boolean).join(", ")], ["N", "HOUSE B/L NO.", 24, (it) => it.hb.filter(Boolean).join(", ")], ["O", "MASTER B/L NO.", 24, (it) => it.mb.filter(Boolean).join(", ")], ["P", "\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32", 38, (it) => it.cust]];
function SH1025(g, asof) {
  let ss = SS1006.slice(), si = new Map(ss.map((s, j) => [s, j])), cnt = 0, F = [], X = [];
  let S = (s) => { s = String(s == null ? "" : s); cnt++; if (!si.has(s)) { si.set(s, ss.length); ss.push(s); } return si.get(s); };
  let cs = (r, s, v) => `<c r="${r}" s="${s}" t="s"><v>${S(v)}</v></c>`, ce = (r, s) => `<c r="${r}" s="${s}"/>`, cn = (r, s, v) => `<c r="${r}" s="${s}"><v>${v}</v></c>`;
  let cf = (r, s, f, v) => { F.push(r); return `<c r="${r}" s="${s}"><f>${f}</f><v>${v}</v></c>`; };
  if (TP1006["xl/worksheets/sheet1.xml"].indexOf('<col min="10" max="12" width="9" style="1"/><col min="13" max="13" width="11.296875" style="1" bestFit="1" customWidth="1"/><col min="14" max="16384" width="9" style="1"/>') < 0) throw new Error("SOA1025 : \u0e42\u0e04\u0e23\u0e07 Template \u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19");
  let n = g.rows.length, L = Math.max(n, 18), last = 9 + L, rb = 10 + L, rt = 11 + L, rk = 12 + L, rz = 16 + L, tot = SM1007(g.rows);
  let six = (r) => ["D", "E", "F", "G", "H", "I"].map((c) => ce(c + r, 2)).join("");
  X.push(`<row r="1" spans="1:16" x14ac:dyDescent="0.3">${cs("A1", 1, "Customer Name")}${g.cust ? cs("C1", 2, g.cust) : ce("C1", 2)}${six(1)}</row>`);
  X.push(`<row r="3" spans="1:16" x14ac:dyDescent="0.3">${cs("A3", 1, "Company  Name  : ")}${g.comp ? cs("C3", 2, g.comp) : ce("C3", 2)}${six(3)}</row>`);
  X.push(`<row r="5" spans="1:16" x14ac:dyDescent="0.3">${cs("A5", 1, "\u0e22\u0e2d\u0e14\u0e2a\u0e23\u0e38\u0e1b  \u0e13  \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48")}${cn("C5", 21, asof)}${six(5)}</row>`);
  X.push(`<row r="7" spans="1:16" ht="31.5" customHeight="1" x14ac:dyDescent="0.3">${cs("A7", 20, "\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e2a\u0e23\u0e38\u0e1b\u0e2d\u0e34\u0e19\u0e27\u0e2d\u0e22\u0e04\u0e49\u0e32\u0e07\u0e08\u0e48\u0e32\u0e22 (SOA)")}${["B", "C", "D", "E", "F", "G", "H", "I"].concat(XC1028.map((x) => x[0])).map((c) => ce(c + "7", 20)).join("")}</row>`);
  X.push(`<row r="8" spans="1:16" s="4" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.25">${[["A", "NO."], ["B", "INVOICE DATE"], ["C", "INVOICE NO."], ["D", "AMOUNT"], ["E", " SERVICE"], ["F", "ADVANCE"], ["G", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22"], ["H", "\u0e2b\u0e31\u0e01 \u0e13 \u0e17\u0e35\u0e48 \u0e08\u0e48\u0e32\u0e22"], ["I", "TOTAL "]].concat(XC1028.map((x) => [x[0], x[1]])).map(([c, v]) => cs(c + "8", 3, v)).join("")}</row>`);
  X.push(`<row r="9" spans="1:16" s="4" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.25">${cs("A9", 5, "\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48")}${cs("B9", 5, "\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48")}${cs("C9", 5, "\u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e43\u0e1a\u0e41\u0e08\u0e49\u0e07\u0e2b\u0e19\u0e35\u0e49")}${cs("D9", 5, "\u0e22\u0e2d\u0e14\u0e40\u0e07\u0e34\u0e19")}${cs("E9", 5, "\u0e04\u0e48\u0e32\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23")}${cs("F9", 5, "\u0e2a\u0e33\u0e23\u0e2d\u0e07\u0e08\u0e48\u0e32\u0e22")}${cn("G9", 6, "0.01")}${cn("H9", 6, "0.03")}${cs("I9", 5, "\u0e2a\u0e38\u0e17\u0e18\u0e34\u0e08\u0e48\u0e32\u0e22")}${XC1028.map((x) => ce(x[0] + "9", 5)).join("")}</row>`);
  for (let k = 0; k < L; k++) {
    let rn = 10 + k, it = g.rows[k], row = `<row r="${rn}" spans="1:16" s="14" customFormat="1" ht="27" customHeight="1" x14ac:dyDescent="0.3">`;
    if (it) {
      let ds = D1006(it.date);
      row += cn("A" + rn, 7, k + 1) + (ds != null ? cn("B" + rn, 8, ds) : ce("B" + rn, 8)) + cs("C" + rn, 9, it.inv) + cf("D" + rn, 10, `E${rn}+F${rn}`, V1006(it.d)) + cn("E" + rn, 11, V1006(it.e)) + cn("F" + rn, 11, V1006(it.f))
        + (it.g ? cn("G" + rn, 11, V1006(it.g)) : ce("G" + rn, 11)) + cn("H" + rn, 12, V1006(it.h)) + cf("I" + rn, 11, `D${rn}-G${rn}-H${rn}`, V1006(it.d - it.g - it.h)) + XC1028.map((x) => { let v = x[3](it); return v ? cs(x[0] + rn, 9, v) : ce(x[0] + rn, 9); }).join("");
    } else {   /* \u0e41\u0e16\u0e27\u0e27\u0e48\u0e32\u0e07\u0e02\u0e2d\u0e07 Template (\u2264 18 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23) \u2014 \u0e04\u0e07\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e17\u0e35\u0e48\u0e41\u0e25\u0e30\u0e23\u0e39\u0e1b\u0e41\u0e1a\u0e1a\u0e40\u0e14\u0e34\u0e21 */
      row += cn("A" + rn, 7, k + 1) + ce("B" + rn, 7) + ce("C" + rn, 9) + ce("D" + rn, 9) + ce("E" + rn, 11) + ce("F" + rn, 11) + ce("G" + rn, 11) + ce("H" + rn, 15) + ce("I" + rn, 11) + XC1028.map((x) => ce(x[0] + rn, 9)).join("");
    }
    X.push(row + "</row>");
  }
  X.push(`<row r="${rb}" spans="1:16" ht="27" customHeight="1" x14ac:dyDescent="0.3"/>`);
  let sm = (c) => `SUM(${c}10:${c}${last})`;
  X.push(`<row r="${rt}" spans="1:16" ht="27" customHeight="1" thickBot="1" x14ac:dyDescent="0.35">${cs("A" + rt, 19, "TOTAL (\u0e22\u0e2d\u0e14\u0e23\u0e27\u0e21)")}${ce("B" + rt, 19)}${ce("C" + rt, 19)}`
    + cf("D" + rt, 16, sm("D"), V1006(tot.d)) + cf("E" + rt, 16, sm("E"), V1006(tot.e)) + cf("F" + rt, 16, sm("F"), V1006(tot.f)) + cf("G" + rt, 16, sm("G"), V1006(tot.g))
    + cf("H" + rt, 16, sm("H"), V1006(tot.h)) + cf("I" + rt, 16, sm("I"), V1006(tot.t)) + XC1028.map((x) => ce(x[0] + rt, 16)).join("") + "</row>");
  X.push(`<row r="${rk}" spans="1:16" ht="14.4" thickTop="1" x14ac:dyDescent="0.3"/>`);
  X.push(`<row r="${rz}" spans="9:9" x14ac:dyDescent="0.3">${ce("I" + rz, 18)}</row>`);
  let tpl = TP1006["xl/worksheets/sheet1.xml"], a = tpl.indexOf("<sheetData>"), b = tpl.indexOf("</mergeCells>") + 13;
  let sheet = tpl.slice(0, a).replace('<dimension ref="A1:J34"/>', `<dimension ref="A1:P${rz}"/>`).replace('<col min="10" max="12" width="9" style="1"/><col min="13" max="13" width="11.296875" style="1" bestFit="1" customWidth="1"/><col min="14" max="16384" width="9" style="1"/>', XC1028.map((x, j) => `<col min="${10 + j}" max="${10 + j}" width="${x[2]}" style="1" customWidth="1"/>`).join("") + '<col min="17" max="16384" width="9" style="1"/>') + "<sheetData>" + X.join("") + `</sheetData><mergeCells count="2"><mergeCell ref="A${rt}:C${rt}"/><mergeCell ref="A7:P7"/></mergeCells>` + tpl.slice(b);
  let sst = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${cnt}" uniqueCount="${ss.length}">` + ss.map((s) => (/^\s|\s$/.test(s) ? `<si><t xml:space="preserve">${XE1006(s)}</t></si>` : `<si><t>${XE1006(s)}</t></si>`)).join("") + "</sst>";
  let chain = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n<calcChain xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` + F.map((r, j) => (j === 0 ? `<c r="${r}" i="1"/>` : `<c r="${r}"/>`)).join("") + "</calcChain>";
  return { sheet: sheet, sst: sst, chain: chain, tot: tot, total_row: rt };
}
function BK1025(g, iso) {
  let enc = new TextEncoder(), sh = SH1025(g, D1006(iso)), files = OR1006.map((n) => {
    if (n === "xl/worksheets/sheet1.xml") return [n, enc.encode(sh.sheet)];
    if (n === "xl/sharedStrings.xml") return [n, enc.encode(sh.sst)];
    if (n === "xl/calcChain.xml") return [n, enc.encode(sh.chain)];
    if (TB1006[n]) { let b = atob(TB1006[n]), u = new Uint8Array(b.length); for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j); return [n, u]; }
    return [n, enc.encode(TP1006[n])];
  });
  return { blob: ZP1006(files), name: FN1007(g.fname, iso), tot: sh.tot, total_row: sh.total_row, sheet: sh };
}
async function DSV1025(opt) {
  let kind = opt && opt.kind, list = ((opt && opt.rows) || []).slice(), seen = new Map(), skip = [], errs = [], rows = [];
  if (!KN1006[kind]) throw new Error("\u0e44\u0e21\u0e48\u0e23\u0e39\u0e49\u0e08\u0e31\u0e01\u0e41\u0e2b\u0e25\u0e48\u0e07\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25 EXCEL SOA DSV");
  let wb = (kind === "RCP_ACC" || kind === "ADV_ACC") && opt.rpc ? await WB1025(opt.rpc, list) : new Map();
  list.forEach((o) => {
    let r = NM1025(kind, o, wb);
    if (r.err) { errs.push(r.err); return; }
    if (r.skip) { skip.push(r.skip); return; }
    if (seen.has(r.row.key)) { let p = seen.get(r.row.key); RF1028.forEach((k) => r.row[k].forEach((v) => v && p[k].indexOf(v) < 0 && p[k].push(v))); return; }   /* INVOICE \u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e19\u0e2b\u0e25\u0e32\u0e22 JOB / \u0e2b\u0e25\u0e32\u0e22\u0e41\u0e16\u0e27 = \u0e19\u0e31\u0e1a\u0e22\u0e2d\u0e14\u0e04\u0e23\u0e31\u0e49\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27 \u00b7 V.1028 : \u0e23\u0e27\u0e21\u0e40\u0e25\u0e02\u0e2d\u0e49\u0e32\u0e07\u0e2d\u0e34\u0e07\u0e02\u0e2d\u0e07\u0e17\u0e38\u0e01 JOB \u0e43\u0e19\u0e43\u0e1a\u0e19\u0e31\u0e49\u0e19 (\u0e44\u0e21\u0e48\u0e0b\u0e49\u0e33) */
    seen.set(r.row.key, r.row); rows.push(r.row);
  });
  if (errs.length) throw new Error("\u274c \u0e15\u0e23\u0e27\u0e08\u0e22\u0e2d\u0e14\u0e44\u0e21\u0e48\u0e1c\u0e48\u0e32\u0e19 \u2014 \u0e44\u0e21\u0e48\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e44\u0e1f\u0e25\u0e4c : " + errs.slice(0, 5).join(" \u00b7 ") + (errs.length > 5 ? " \u00b7 \u0e41\u0e25\u0e30\u0e2d\u0e35\u0e01 " + (errs.length - 5) + " \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23" : ""));
  if (!rows.length) throw new Error("\u0e44\u0e21\u0e48\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e04\u0e49\u0e32\u0e07\u0e0a\u0e33\u0e23\u0e30\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e1b\u0e31\u0e08\u0e08\u0e38\u0e1a\u0e31\u0e19 \u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a EXCEL SOA DSV" + (skip.length ? " (" + skip.slice(0, 3).join(" \u00b7 ") + ")" : ""));
  let cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  rows.sort((a, b) => cmp(a.cust.toUpperCase(), b.cust.toUpperCase()) || cmp(a.comp.toUpperCase(), b.comp.toUpperCase()) || cmp(a.date, b.date) || cmp(NK1006(a.inv), NK1006(b.inv)));
  let cu = [...new Set(rows.map((r) => r.cust.toUpperCase()))], co = [...new Set(rows.map((r) => r.comp.toUpperCase()))];
  /* \u0e2b\u0e31\u0e27\u0e01\u0e23\u0e30\u0e14\u0e32\u0e29 : \u0e17\u0e31\u0e49\u0e07\u0e0a\u0e38\u0e14\u0e40\u0e1b\u0e47\u0e19\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 / \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17\u0e40\u0e14\u0e35\u0e22\u0e27 = \u0e0a\u0e37\u0e48\u0e2d\u0e19\u0e31\u0e49\u0e19 \u00b7 \u0e2b\u0e25\u0e32\u0e22\u0e23\u0e32\u0e22 = "\u0e17\u0e38\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 / \u0e17\u0e38\u0e01\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 \u0e15\u0e32\u0e21\u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07 (N \u0e23\u0e32\u0e22)" */
  let g = { rows: rows, cust: cu.length === 1 ? rows[0].cust : "\u0e17\u0e38\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e15\u0e32\u0e21\u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07 (" + cu.length + " \u0e23\u0e32\u0e22)", comp: co.length === 1 ? rows[0].comp : "\u0e17\u0e38\u0e01\u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17\u0e15\u0e32\u0e21\u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07 (" + co.length + " \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17)", fname: cu.length === 1 && rows[0].cust ? rows[0].cust : "\u0e17\u0e38\u0e01\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32" };
  let td = TD1006(), f = BK1025(g, td.iso);
  if (!opt.noDownload) { let url = URL.createObjectURL(f.blob), a = document.createElement("a"); a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 6e4); }
  return { name: f.name, count: rows.length, total: f.tot.t / 100, customers: cu.length, companies: co.length, skipped: skip, kind: KN1006[kind], blob: f.blob, rows: rows, tot: f.tot };
}
function MSG1025(r) {
  let s = "EXCEL SOA DSV : " + r.name + " \u00b7 " + r.count.toLocaleString("th-TH") + " \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 (\u0e17\u0e38\u0e01\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19 / \u0e15\u0e31\u0e27\u0e01\u0e23\u0e2d\u0e07\u0e1b\u0e31\u0e08\u0e08\u0e38\u0e1a\u0e31\u0e19) \u00b7 " + r.customers + " \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32 \u00b7 " + r.companies + " \u0e1a\u0e23\u0e34\u0e29\u0e31\u0e17 \u00b7 TOTAL " + r.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return r.skipped.length ? s + " \u00b7 \u0e44\u0e21\u0e48\u0e23\u0e27\u0e21 " + r.skipped.length + " \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 : " + r.skipped.slice(0, 3).join(" \u00b7 ") + (r.skipped.length > 3 ? " \u2026" : "") : s;
}
