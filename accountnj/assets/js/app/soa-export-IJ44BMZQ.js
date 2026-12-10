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
export{x as SOA_ROWS,_ as SOA_ROW_FIRST,S as SOA_ROW_LAST,R as SOA_SAMPLE_CELLS,A as buildSoaWorkbook,y as exportSoa,N as soaFileName,b as soaSheetName,BM651 as buildSoaMultiWorkbook,FN651 as soaMultiFileName,openSoaMulti,exportBillingSoa947,BD947 as buildBillingSoaData947,WB947 as buildBillingSoaWorkbook947,FN947 as billingSoaFileName947};

/* \u2550\u2550\u2550 V.665 \u00B7 EXCEL SOA (1 \u0E44\u0E1F\u0E25\u0E4C \u0E2B\u0E25\u0E32\u0E22 Sheet) : \u0E41\u0E15\u0E48\u0E25\u0E30 Sheet = \u0E1C\u0E25 EXPORT EXCEL \u0E20\u0E32\u0E22\u0E43\u0E19 JOB \u0E17\u0E38\u0E01\u0E1B\u0E23\u0E30\u0E01\u0E32\u0E23
   \u0E2A\u0E32\u0E40\u0E2B\u0E15\u0E38\u0E40\u0E2A\u0E49\u0E19\u0E02\u0E32\u0E14 : CP651 \u0E15\u0E31\u0E49\u0E07 model + mergeCells \u0E43\u0E2B\u0E21\u0E48 \u2192 ExcelJS \u0E25\u0E49\u0E32\u0E07\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E23\u0E2D\u0E07\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07 Merge (\u0E40\u0E0A\u0E48\u0E19 A11:I11 \u0E40\u0E2A\u0E49\u0E19\u0E25\u0E48\u0E32\u0E07\u0E2B\u0E31\u0E27\u0E15\u0E32\u0E23\u0E32\u0E07 \u00B7 Q4:S8 \u0E01\u0E23\u0E2D\u0E1A INVOICE \u00B7 H25:H34 \u00B7 \u0E01\u0E23\u0E2D\u0E1A REMARK)
   \u0E41\u0E01\u0E49 : \u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01 style \u0E02\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E40\u0E0B\u0E25\u0E25\u0E4C\u0E08\u0E32\u0E01 Sheet \u0E15\u0E49\u0E19\u0E09\u0E1A\u0E31\u0E1A (buildSoaWorkbook) \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E15\u0E23\u0E07\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E40\u0E14\u0E34\u0E21 \u2014 \u0E44\u0E21\u0E48\u0E40\u0E15\u0E34\u0E21 / \u0E44\u0E21\u0E48 Hardcode \u0E40\u0E2A\u0E49\u0E19\u0E40\u0E2D\u0E07 \u2550\u2550\u2550 */
function ST665(w,src){if(!w||!src)return w;src.eachRow({includeEmpty:!0},(r,rn)=>{r.eachCell({includeEmpty:!0},(c,cn)=>{let st=c.style;if(!st)return;let k=JSON.stringify(st),t=w.getRow(rn).getCell(cn);JSON.stringify(t.style||{})!==k&&(t.style=JSON.parse(k))})});return w}
