import{css762 as CS762,dd762 as DD762,sel762 as SL762,field762 as FD762,txt762 as TX762,chips762 as CH762}from"./ui-dd762.js";import{m as RPC757}from"./chunk-SGWIBJH6.js";import{a as G}from"./chunk-Y5EUV7RM.js";import{a as q}from"./chunk-6REVCVGI.js";import{k as j,v as U}from"./chunk-L5Z2NDJ3.js";import{j as M,m as RI595}from"./chunk-2B2FLIKC.js";import{a as x,b as XJ504,c as f,h as N}from"./chunk-FHYZBT2Q.js";import{SNB777}from"./chunk-FHYZBT2Q.js";import"./chunk-LAFWE2EM.js";import{e as NE697,g as IE697}from"./chunk-IOOV4VJU.js";import{a as S,b as P}from"./chunk-Q7FMECGI.js";import{e as O}from"./chunk-OPGKUGLK.js";import{a as C}from"./chunk-YM5GFE6V.js";import{a as GS504}from"./chunk-GDT6F23K.js";import{a as h}from"./chunk-OFOOXWUM.js";import"./chunk-LNP7HEMP.js";import{a as E,c as D}from"./chunk-NQOCXXA2.js";import{l as H}from"./chunk-6NADHKLT.js";import"./chunk-SGWIBJH6.js";var V=[{group:"DOCUMENT",no:"1.1",key:"open-jobs",title:"Report Service",src:"job",queue:"document",note:"\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E40\u0E14\u0E34\u0E21\u0E02\u0E2D\u0E07\u0E23\u0E30\u0E1A\u0E1A: \u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E01\u0E14 \u201C\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19\u201D (operational_status \u2260 CLOSE)"},{group:"DOCUMENT",no:"1.2",key:"do-exchange",title:"\u0E04\u0E48\u0E32\u0E41\u0E25\u0E01\u0E14\u0E35\u0E42\u0E2D",src:"do757",note:"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E08\u0E48\u0E32\u0E22\u0E02\u0E2D\u0E07 JOB ADVANCE \u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 \u0E04\u0E48\u0E32\u0E41\u0E25\u0E01 D/O + \u0E04\u0E48\u0E32\u0E21\u0E31\u0E14\u0E08\u0E33\u0E15\u0E39\u0E49 (\u0E17\u0E38\u0E01\u0E2A\u0E16\u0E32\u0E19\u0E30) \u00B7 Date = \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 JOB \u00B7 Excel \u0E15\u0E32\u0E21\u0E41\u0E1A\u0E1A\u0E1F\u0E2D\u0E23\u0E4C\u0E21 \u0E41\u0E25\u0E01\u0E14\u0E35\u0E42\u0E2D"}/* V.757 */,{group:"ACCOUNTING",no:"2.1",key:"no-invoice",title:"\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E2D\u0E2D\u0E01\u0E43\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E2B\u0E19\u0E35\u0E49",src:"job",queue:"pending_invoice",note:"\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A\u0E04\u0E34\u0E27 ACCOUNTING: \u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01 DOCUMENT \u0E41\u0E25\u0E49\u0E27 \u0E41\u0E25\u0E30 INVOICE \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01 POST"},{group:"ACCOUNTING",no:"2.2",key:"invoice-all",lock:{status:"POSTED"},title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 Invoice \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",src:"inv",note:"INVOICE \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01"},{group:"ACCOUNTING",no:"2.3",key:"billing-total",title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E22\u0E2D\u0E14\u0E2D\u0E2D\u0E01\u0E1A\u0E34\u0E25\u0E23\u0E27\u0E21",src:"rc773",note:"ข้อมูลจาก FINANCE → RECEIPT (รายการรอรับชำระ) · คอลัมน์ / ยอดเงินเดียวกับ EXPORT EXCEL ของ FINANCE → RECEIPT · อ่านอย่างเดียว"}/* V.773 */,{group:"FINANCE",no:"3.1",key:"paid",title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E41\u0E25\u0E49\u0E27",src:"inv",lock:{payment_status:"PAID"},note:"\u0E25\u0E47\u0E2D\u0E01\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30 = \u0E04\u0E23\u0E1A (PAID) \u0E15\u0E32\u0E21\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E21\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19"},{group:"FINANCE",no:"3.2",key:"outstanding",title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07",src:"inv",post:"outstanding",note:"\u0E43\u0E0A\u0E49\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C outstanding \u0E17\u0E35\u0E48 njacc_report \u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E2B\u0E49 (\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21 \u2212 \u0E22\u0E2D\u0E14\u0E15\u0E31\u0E14\u0E0A\u0E33\u0E23\u0E30\u0E17\u0E35\u0E48 POSTED) \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E27\u0E21\u0E1C\u0E25\u0E02\u0E2D\u0E07 Credit Note"},{group:"FINANCE",no:"3.3",key:"overdue",title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14",src:"inv",post:"overdue",note:"\u0E43\u0E0A\u0E49\u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C overdue \u0E17\u0E35\u0E48 njacc_report \u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E2B\u0E49 (\u0E21\u0E35\u0E1C\u0E25\u0E17\u0E32\u0E07\u0E1A\u0E31\u0E0D\u0E0A\u0E35 \xB7 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E0A\u0E33\u0E23\u0E30\u0E04\u0E23\u0E1A \xB7 \u0E40\u0E25\u0E22 Due Date)"},{group:"FINANCE",no:"3.4",key:"paid-status",title:"\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E0A\u0E33\u0E23\u0E30\u0E04\u0E23\u0E1A / \u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19",src:"inv",post:"paid-partial",note:"\u0E40\u0E25\u0E37\u0E2D\u0E01 \u201C\u0E04\u0E23\u0E1A\u201D \u0E2B\u0E23\u0E37\u0E2D \u201C\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19\u201D \u0E44\u0E14\u0E49\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E2D\u0E07\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30 \u2014 \u0E16\u0E49\u0E32\u0E44\u0E21\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E08\u0E30\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E2D\u0E07\u0E2A\u0E16\u0E32\u0E19\u0E30"}],I=["DOCUMENT","ACCOUNTING","FINANCE"],k=t=>V.find(e=>e.key===t&&RI595(e.key))||null,T=t=>V.filter(e=>e.group===t&&RI595(e.key));/* V.595 : เฉพาะรายงานย่อยที่ได้รับสิทธิ์ */var st=100,z=3e4,at=1e3,it=120,F=()=>new Date().toISOString().slice(0,10),B=t=>String(t||"").replace(/[\\/?*[\]:]/g," ").slice(0,28)||"DATA";async function W(t,e,o){let n=e.charge_type?[e.charge_type]:P.map(r=>r.key),s=e.company_group?[e.company_group]:S.map(r=>r.key),i=[],a=0;for(let r of n)for(let l of s){if(!M("export",r,l))continue;a+=1;let p=1;for(;;){let u=await H({charge:r,group:l,queue:t.queue,filters:{customer:e.customer_id||null,payment_status:e.payment_status||null,from:e.from||null,to:e.to||null},exportPage:p,exportSize:at});if(u&&u.truncated)throw new Error(`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E01\u0E34\u0E19 ${(u.hard_limit||1e5).toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u2014 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E41\u0E04\u0E1A\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48`);let m=u&&u.rows||[];if(i.push(...m),o(i.length),!u||!u.has_more)break;if(p+=1,p>it)throw new Error("\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E21\u0E32\u0E01\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B \u2014 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E41\u0E04\u0E1A\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48")}}if(!a)throw new Error("\u0E04\u0E38\u0E13\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E02\u0E2D\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17/\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01");return e.status?i.filter(r=>r.invoice_status===e.status):i}/* V.568 : ส่งออกรายงาน (njacc_report · Server จำกัด 100 แถว/หน้า) — หน้าแรกได้ total → หน้าที่เหลือดึงพร้อมกันสูงสุด 4 คำขอ (เดิมทีละหน้าต่อกัน) · ผลเรียงตามหน้าเดิม · ตัวกรอง/สิทธิ์/เพดาน/ตรวจครบ เหมือนเดิม · total เปลี่ยนระหว่างดึง = ไม่ครบ (ยกเลิก) */async function X(t,e){let Q568=n=>G({charge_type:t.charge_type||null,company_group:t.company_group||null,customer_id:t.customer_id||null,status:t.status||null,payment_status:t.payment_status||null,from:t.from||null,to:t.to||null,report_key:t.report_key||null,...(t.company_ids?{company_invoice_ids:String(t.company_ids).split(",").filter(Boolean)}:{}),page:n,size:st}),a=await Q568(1),s=a&&a.total||0,i=a&&a.kpi||{},ch=!1;if(s>z)throw new Error(`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${s.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u0E40\u0E01\u0E34\u0E19\u0E40\u0E1E\u0E14\u0E32\u0E19 ${z.toLocaleString("th-TH")} \u2014 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E41\u0E04\u0E1A\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48`);let r1=a&&a.rows||[],P=[r1],c=r1.length;e(c,s);let N=r1.length?Math.ceil(s/st):1;if(N>1){let nx=2,run=async()=>{for(;;){let p=nx++;if(p>N)return;let b=await Q568(p);(b&&b.total||0)!==s&&(ch=!0);let r=b&&b.rows||[];P[p-1]=r,c+=r.length,e(Math.min(c,s),s)}};await Promise.all(Array.from({length:Math.min(4,N-1)},run))}let o=[];for(let r of P)r&&r.length&&o.push(...r);if(ch||o.length!==s)throw new Error(`\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E04\u0E23\u0E1A (${o.length}/${s}) \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01`);return{rows:o,kpi:i||{}}}var Y=t=>t==="ISSUED"||t==="POSTED";function Q(t,e,o){switch(t.post){case"billed":return e.filter(n=>Y(n.status));case"outstanding":return e.filter(n=>Y(n.status)&&Number(n.outstanding)>.005);case"overdue":return e.filter(n=>n.overdue===!0);case"paid-partial":return o.payment_status?e:e.filter(n=>n.payment_status==="PAID"||n.payment_status==="PARTIAL");default:return e}}var b=[["invoice_date","\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 INVOICE","date"],["invoice_no","\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48 INVOICE"],["charge_type","\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17"],["company_group","\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17"],["job_no","\u0E40\u0E25\u0E02\u0E07\u0E32\u0E19"],["customer_job_no","Customer Job No."],["customer_name","\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"],["status","\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE"],["payment_status","\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30"],["subtotal","\u0E01\u0E48\u0E2D\u0E19 VAT","num"],["vat_amount","VAT","num"],["wht_amount","WHT","num"],["total_amount","\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21","num"],["received","\u0E23\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27","num"],["outstanding","\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07","num"],["due_date","Due Date","date"],["overdue","\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14","bool"]],A=["subtotal","vat_amount","wht_amount","total_amount","received","outstanding"];function $(t,e){let[o,,n]=e,s=t[o];return n==="bool"?s===!0?"\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14":"":s==null||s===""?"":n==="date"?D(s):n==="num"?Number(s):s}var ct=t=>[b.map(e=>e[1]),...t.map(e=>b.map(o=>$(e,o)))];function J(t,e,o,n){let s=e.map(()=>""),i=e.findIndex(a=>a[0]===n);return s[i>=0?i:0]="TOTAL",e.forEach((a,r)=>{o.includes(a[0])&&(s[r]=t.reduce((l,p)=>l+(Number(p[a[0]])||0),0))}),s}function K(t,e,o,n){let s=t.utils.aoa_to_sheet(e);s["!cols"]=o.map(a=>({wch:Math.max(10,Math.min(30,String(a[1]).length+6))})),s["!freeze"]={xSplit:0,ySplit:1};let i=t.utils.decode_range(s["!ref"]);for(let a=1;a<=i.e.r;a++)for(let r=0;r<=i.e.c;r++){let l=s[t.utils.encode_cell({r:a,c:r})];l&&typeof l.v=="number"&&n.includes(o[r]&&o[r][0])&&(l.t="n",l.z="#,##0.00")}return s}function lt(t,e){return[["\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23","\u0E04\u0E48\u0E32"],["\u0E08\u0E33\u0E19\u0E27\u0E19 INVOICE (\u0E21\u0E35\u0E1C\u0E25\u0E17\u0E32\u0E07\u0E1A\u0E31\u0E0D\u0E0A\u0E35)",Number(t.total_invoice||0)],["\u0E22\u0E2D\u0E14\u0E2D\u0E2D\u0E01\u0E1A\u0E34\u0E25\u0E23\u0E27\u0E21",Number(t.invoice_amount||0)],["\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30\u0E41\u0E25\u0E49\u0E27",Number(t.received||0)],["\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07\u0E23\u0E27\u0E21",Number(t.outstanding||0)],["\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14 (\u0E43\u0E1A)",Number(t.overdue||0)],["\u0E0A\u0E33\u0E23\u0E30\u0E04\u0E23\u0E1A (\u0E43\u0E1A)",Number(t.paid||0)],["\u0E0A\u0E33\u0E23\u0E30\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19 (\u0E43\u0E1A)",Number(t.partial||0)],[],["\u0E08\u0E33\u0E19\u0E27\u0E19\u0E41\u0E16\u0E27\u0E43\u0E19\u0E44\u0E1F\u0E25\u0E4C\u0E19\u0E35\u0E49",e.length]]}var ut=["service_amount","advance_amount","vat_amount","subtotal","wht_amount","net_payable"];async function Z(t,e,o){let n=o||(()=>{});if(t.src==="job")return{rows:await W(t,e,n),kpi:null,cols:f,money:ut,src:"job"};let{rows:s,kpi:i}=await X(e,n);return{rows:Q(t,s,e),kpi:i,cols:b,money:A,src:"inv"}}async function tt(t,e,o){let n=o||(()=>{});if(t.src==="job"){let u=await W(t,e,n);if(!u.length)return{rows:0};let m=await x(),v=N(u,f);v.push([],J(u,f,["service_amount","advance_amount","vat_amount","subtotal","wht_amount","net_payable"],"customer_job_no"));let w=m.utils.book_new();return m.utils.book_append_sheet(w,K(m,v,f,["service_amount","advance_amount","vat_amount","subtotal","wht_amount","net_payable"]),B(t.no.replace(".","_"))),m.writeFile(w,`REPORT_${t.no}_${t.key}_${F()}.xlsx`),{rows:u.length}}let{rows:s,kpi:i}=await X(e,n),a=Q(t,s,e);if(!a.length)return{rows:0};let r=await x(),l=ct(a);l.push([],J(a,b,A,"customer_name"));let p=r.utils.book_new();if(r.utils.book_append_sheet(p,K(r,l,b,A),B(t.no.replace(".","_"))),t.summary){let u=r.utils.aoa_to_sheet(lt(i,a));u["!cols"]=[{wch:34},{wch:20}],r.utils.book_append_sheet(p,u,"SUMMARY")}return r.writeFile(p,`REPORT_${t.no}_${t.key}_${F()}.xlsx`),{rows:a.length}}var pt=["DRAFT","ISSUED","POSTED","VOID"],y=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),dt={DOCUMENT:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h5l2 2h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',ACCOUNTING:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 12h6M9 16h4"/></svg>',FINANCE:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.8 1.8 0 0 1 0 3.6h-3a1.8 1.8 0 0 0 0 3.6h4"/></svg>'},Mt=I.map(t=>({group:t,items:T(t).map((e,o)=>({key:e.key,no:o+1,title:e.title,desc:e.note||"",ready:!0}))})),c={group:"",key:"",mastersLoaded:!1,data:null,page:1,size:20};async function Dt(t,e){let o=e&&e.key||"",n=k(o);c.group=n?n.group:"",c.key=n?n.key:"",t.innerHTML=`
    <div class="rpt2 rpt2-ws rpt504">
      <aside class="rpt2-menu r4-side" aria-label="\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19"><div class="r4-side-h"><span>\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19</span><button type="button" class="r4-colbtn">\u00AB</button></div>${I.map(mt).join("")}</aside>
      <div class="r4-main"><button type="button" class="r4-mtog" aria-expanded="false"><span class="r4-i">${R4IC.list}</span><span class="r4-mt-t"></span></button><section id="rpt2-panel" class="rpt2-panel"></section></div>
    </div>`;if(!document.getElementById("rpt501-css")){let st=document.createElement("style");st.id="rpt501-css";st.textContent=".rpt2.rpt501{max-width:none}.rpt2.rpt501.rpt2-ws{display:block}.rpt2.rpt501 .rpt2-menu{position:static;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}.rpt2.rpt501 .rpt2-sec{margin-bottom:0;min-width:0}.rpt2.rpt501 .rpt2-body{padding:8px 12px 10px}.rpt2.rpt501 .rpt2-title{white-space:normal;overflow:visible}.rpt2.rpt501 .rpt2-panel{margin-top:14px}.rpt2.rpt501 .rpt2-panel:empty::before{content:'\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01\u0E40\u0E21\u0E19\u0E39\u0E14\u0E49\u0E32\u0E19\u0E1A\u0E19'}@media (max-width:900px){.rpt2.rpt501 .rpt2-menu{grid-template-columns:1fr;gap:10px}}";document.head.appendChild(st)}let s=t.querySelector(".rpt2");R4side(s);s.addEventListener("click",i=>{let a=i.target.closest(".rpt2-h");if(a){yt(s,a.dataset.grp);return}let r=i.target.closest(".rpt2-item");r&&_t(s,r.dataset.key)}),L(s),c.key&&await et(s)}function mt(t){if(!T(t).length)return"";let e=T(t).map(o=>`
    <button type="button" class="rpt2-item" data-key="${y(o.key)}" title="${y(o.no+" "+o.title)}">
      <span class="r4-dic">${R4IC.doc}</span><span class="rpt2-no">${y(o.no)}</span>
      <span class="rpt2-title">${y(o.title)}</span>
    </button>`).join("");return`<section class="rpt2-sec rpt2-${t.toLowerCase()}" data-sec="${t}">
    <button type="button" class="rpt2-h" data-grp="${t}" aria-expanded="false">
      <span class="rpt2-ic">${dt[t]}</span>
      <span class="rpt2-h-t">${t}</span>
      <span class="rpt2-caret" aria-hidden="true"></span>
    </button>
    <div class="rpt2-body">${e}</div>
  </section>`}function yt(t,e){R4tg(e),L(t)}function L(t){t.querySelectorAll(".rpt2-sec").forEach(e=>{let o=R4op(e.dataset.sec);e.classList.toggle("open",o);let n=e.querySelector(".rpt2-h");n&&n.setAttribute("aria-expanded",o?"true":"false")}),t.querySelectorAll(".rpt2-item").forEach(e=>{e.classList.toggle("on",e.dataset.key===c.key)})}async function _t(t,e){let o=k(e);o&&(c.key=e,c.group=o.group,(c.op504||(c.op504=new Set(I))).add(o.group),R4mclose(t),L(t),await et(t))}async function et(t){let e=t.querySelector("#rpt2-panel"),o=k(c.key);if(!e||!o)return;if(!c.mastersLoaded){e.innerHTML='<div class="load-row"><div class="spin"></div><div class="mt-1">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u2026</div></div>';try{await j(),c.mastersLoaded=!0}catch(r){C(r,"\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08")}}if(o.src==="do757")return DO757(e,o);if(o.src==="rc773")return RC773(e,o);/* V.773 : 2.3 = ข้อมูล FINANCE → RECEIPT (หน้าเฉพาะ) *//* V.757 : 1.2 ค่าแลกดีโอ = หน้าเฉพาะ (รายงานเดิมไม่เปลี่ยน) */let n=o.lock||{},s=r=>Object.prototype.hasOwnProperty.call(n,r),i=r=>s(r)?" disabled":"",a=(r,l)=>n[r]===l?" selected":"";e.innerHTML=R4panel(o,n,i,a),c.data=null,c.page=1,e.querySelector("#rpt2-go").onclick=()=>gt(e,o),e.querySelector("#rpt2-xls").onclick=()=>ht(e,o),R4wire(e,o),o.key==="open-jobs"&&FJ780(e,o)/* V.780 : ตัวกรอง 1.1 */,RG762(e,o)/* V.762 */;o.key==="open-jobs"&&RJ777(e,o)/* V.777 : 1.1 Report Service */}function ot(t,e){let o={charge_type:"",company_group:"",customer_id:"",status:"",payment_status:"",from:"",to:""};return t.querySelectorAll("[data-f]").forEach(n=>{o[n.dataset.f]=n.value||""}),Object.assign(o,e.lock||{}),o.report_key=e.key,o}async function gt(t,e){let o=t.querySelector("#rpt2-go"),n=t.querySelector("#rpt2-status"),s=ot(t,e);if(s.from&&s.to&&s.from>s.to){h("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E08\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E16\u0E36\u0E07","err");return}await O("rpt2-show",async()=>{o.disabled=!0;let i=o.textContent;o.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u2026",n.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u2026";try{c.data=await R4z(e,s,(a,r)=>{n.textContent=r?`\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${a.toLocaleString("th-TH")} / ${r.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`:`\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${a.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`}),c.page=1,n.textContent="",nt(t,e)}catch(a){n.textContent="",C(a,"\u0E14\u0E36\u0E07\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08")}finally{o.disabled=!1,o.textContent=i}})}function nt503(t,e){let o=t.querySelector("#rpt2-res"),n=t.querySelector("#rpt2-th"),s=t.querySelector("#rpt2-tb"),i=t.querySelector("#rpt2-pgn");if(!o||!c.data)return;let{rows:a,cols:r,money:l,src:p}=c.data;if(o.hidden=!1,t.querySelector("#rpt2-res-t").textContent=`\u0E1E\u0E1A ${a.length.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23`,t.querySelector("#rpt2-xls").disabled=!a.length,n.innerHTML="<tr>"+r.map(d=>`<th${l.includes(d[0])?' class="r"':""}>${y(d[1])}</th>`).join("")+"</tr>",!a.length){s.innerHTML=`<tr><td colspan="${r.length}" class="center t-3">\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01</td></tr>`,i.innerHTML="";return}let u=a.length,m=Math.max(1,Math.ceil(u/c.size));c.page>m&&(c.page=m);let v=a.slice((c.page-1)*c.size,c.page*c.size),w=(d,g)=>p==="job"?N([d],[g])[1][0]:$(d,g);s.innerHTML=v.map(d=>"<tr>"+r.map(g=>{let _=w(d,g),R=l.includes(g[0]),rt=_==null||_===""?"-":R&&typeof _=="number"?E(_):String(_);return`<td${R?' class="r"':""}>${y(rt)}</td>`}).join("")+"</tr>").join(""),q(i,{page:c.page,size:c.size,total:u},d=>{c.page=d.page,c.size=d.size,nt(t,e)})}async function ht(t,e){let o=t.querySelector("#rpt2-xls"),n=t.querySelector("#rpt2-status"),s=ot(t,e);if(s.from&&s.to&&s.from>s.to){h("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14","err");return}await O("rpt2-export",async()=>{o.disabled=!0;let i=o.innerHTML;o.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E1F\u0E25\u0E4C\u2026",n.textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u2026";try{let a=await XL504(e,s,R4meta(t,e,s),(r,l)=>{n.textContent=l?`\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${r.toLocaleString("th-TH")} / ${l.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`:`\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${r.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`});a.rows?(n.textContent=`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27 ${a.rows.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`,h(`\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01 Excel ${a.rows.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`,"ok")):(n.textContent="\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01 \u2014 \u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E1F\u0E25\u0E4C",h("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01","err"))}catch(a){n.textContent="",C(a,"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08")}finally{o.disabled=!1,o.innerHTML=i}})}/* \u2550\u2550\u2550 V.504 REPORT REDESIGN : Sidebar \u0E0B\u0E49\u0E32\u0E22 \u00B7 Dashboard \u00B7 \u0E15\u0E32\u0E23\u0E32\u0E07 \u00B7 Export Excel (ExcelJS) / PDF (Preview + \u0E1E\u0E34\u0E21\u0E1E\u0E4C\u0E40\u0E1B\u0E47\u0E19 PDF) \u2550\u2550\u2550
   \u0E43\u0E0A\u0E49\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E0A\u0E38\u0E14\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A\u0E40\u0E14\u0E34\u0E21 (Z = \u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E40\u0E14\u0E34\u0E21 \u00B7 \u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07/\u0E2A\u0E39\u0E15\u0E23/\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E40\u0E14\u0E34\u0E21\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14) \u2014 \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25\u0E41\u0E25\u0E30\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E1F\u0E25\u0E4C */
var R4C = { DOCUMENT: "#2563eb", ACCOUNTING: "#16a34a", FINANCE: "#7c3aed" };
var R4IC = {
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  money: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 10"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.01"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  xls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M4 19h16"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 16.5h7"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
};
var R4CSS = [
  ".rpt2.rpt504{max-width:none;display:grid;grid-template-columns:268px minmax(0,1fr);gap:16px;align-items:start}",
  ".rpt2.rpt504.r4-col{grid-template-columns:68px minmax(0,1fr)}",
  ".rpt504 .r4-side{position:sticky;top:12px;max-height:calc(100vh - 96px);overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;gap:12px;padding:0 2px 2px 0;scrollbar-width:thin}",
  ".rpt504 .r4-side>*{flex:none}",
  ".rpt504 .r4-side-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 2px 0 4px;font-size:12px;font-weight:600;color:#64748b;letter-spacing:.04em}",
  ".rpt504 .r4-colbtn{flex:none;width:30px;height:30px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;color:#475569;cursor:pointer;font:inherit;font-size:15px;line-height:1;display:grid;place-items:center}",
  ".rpt504 .r4-colbtn:hover{background:#f1f5f9;color:#0f172a}",
  ".rpt504 .rpt2-sec{--c:" + R4C.DOCUMENT + ";--cl:#eff6ff;--cb:#dbeafe;margin:0;border:1px solid #e5eaf2;border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.04);overflow:hidden}",
  ".rpt504 .rpt2-accounting{--c:" + R4C.ACCOUNTING + ";--cl:#f0fdf4;--cb:#dcfce7}",
  ".rpt504 .rpt2-finance{--c:" + R4C.FINANCE + ";--cl:#f5f3ff;--cb:#ede9fe}",
  ".rpt504 .rpt2-sec.open{border-color:#e5eaf2}",
  ".rpt504 .rpt2-h{padding:12px 14px;gap:10px;background:#fff}",
  ".rpt504 .rpt2-sec.open .rpt2-h{background:var(--cl);border-bottom:1px solid var(--cb)}",
  ".rpt504 .rpt2-h:hover{background:var(--cl)}",
  ".rpt504 .rpt2-ic{width:30px;height:30px;border-radius:8px;background:var(--c);color:#fff;display:grid;place-items:center;padding:6px}",
  ".rpt504 .rpt2-h-t{font-size:14.5px;font-weight:700;letter-spacing:.03em;color:var(--c)}",
  ".rpt504 .rpt2-body{padding:6px 8px 8px}",
  ".rpt504 .rpt2-item{position:relative;gap:9px;padding:9px 10px 9px 12px;margin:2px 0;border:0;border-radius:8px;color:#334155;font-size:13.5px}",
  ".rpt504 .rpt2-item:hover{background:#f4f7fb;border:0}",
  ".rpt504 .rpt2-item.on{background:var(--cl);color:var(--c);font-weight:600}",
  ".rpt504 .rpt2-item.on::before{content:'';position:absolute;left:0;top:6px;bottom:6px;width:3px;border-radius:3px;background:var(--c)}",
  ".rpt504 .r4-dic{flex:none;width:17px;height:17px;color:#64748b;display:inline-flex}",
  ".rpt504 .rpt2-item.on .r4-dic{color:var(--c)}",
  ".rpt504 .r4-dic svg,.rpt504 .r4-i svg{width:100%;height:100%;display:block}",
  ".rpt504 .rpt2-item .rpt2-no{min-width:0;height:auto;padding:0;border:0;background:none;color:inherit;font-size:13px;font-weight:600}",
  ".rpt504 .rpt2-item .rpt2-title{white-space:normal;overflow:visible;line-height:1.35}",
  ".rpt504.r4-col .r4-side-h span,.rpt504.r4-col .rpt2-h-t,.rpt504.r4-col .rpt2-caret,.rpt504.r4-col .rpt2-item .rpt2-title,.rpt504.r4-col .r4-dic{display:none}",
  ".rpt504.r4-col .r4-side-h{justify-content:center;padding:0}",
  ".rpt504.r4-col .rpt2-h{justify-content:center;padding:10px 6px}",
  ".rpt504.r4-col .rpt2-body{padding:4px}",
  ".rpt504.r4-col .rpt2-item{justify-content:center;padding:8px 2px}",
  ".rpt504 .r4-main{min-width:0;display:flex;flex-direction:column;gap:14px}",
  ".rpt504 .rpt2-panel{margin:0;min-width:0;display:flex;flex-direction:column;gap:14px}",
  ".rpt504 .rpt2-panel:empty{display:block;min-height:140px;border:1px dashed #cbd5e1;border-radius:12px;background:#fff}",
  ".rpt504 .r4-mtog{display:none}",
  ".rpt504 .r4-crumb{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:13px;color:#64748b;margin:-2px 0 -4px}",
  ".rpt504 .r4-crumb a{color:#64748b;text-decoration:none}.rpt504 .r4-crumb a:hover{color:#1d4ed8}",
  ".rpt504 .r4-crumb .r4-i{width:15px;height:15px;display:inline-flex}",
  ".rpt504 .r4-crumb .sep{color:#cbd5e1}.rpt504 .r4-crumb b{color:#334155;font-weight:600}",
  ".rpt504 .r4-card{background:#fff;border:1px solid #e5eaf2;border-radius:12px;box-shadow:0 1px 3px rgba(15,23,42,.05)}",
  ".rpt504 .r4-head{display:flex;align-items:center;gap:16px;padding:16px 20px}",
  ".rpt504 .r4-hic{flex:none;width:54px;height:54px;border-radius:12px;background:var(--cl);color:var(--c);display:grid;place-items:center;padding:13px}",
  ".rpt504 .r4-hic svg{width:100%;height:100%}",
  ".rpt504 .r4-head h2{margin:0;font-size:20px;font-weight:700;color:#0f172a;line-height:1.3}",
  ".rpt504 .r4-head h2 .no{margin-right:8px}",
  ".rpt504 .r4-head p{margin:3px 0 0;font-size:13px;color:#64748b;line-height:1.5}",
  ".rpt504 .r4-filter{padding:14px 18px 16px}",
  ".rpt504 .r4-fg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 14px;align-items:end}",
  ".rpt504 .r4-f{display:flex;flex-direction:column;gap:5px;min-width:0}",
  ".rpt504 .r4-f>span{font-size:12.5px;font-weight:600;color:#334155}",
  ".rpt504 .r4-f .sel,.rpt504 .r4-f .inp{width:100%;min-width:0;height:40px;border-radius:8px;font-size:13.5px}",
  ".rpt504 .r4-f .sel:disabled,.rpt504 .r4-f .inp:disabled{background:#f1f5f9;color:#64748b;cursor:not-allowed}",
  ".rpt504 .r4-fb{display:flex;gap:12px;grid-column:span 2}",
  ".rpt504 .r4-fb .btn{flex:1 1 0;height:40px;border-radius:8px;justify-content:center;gap:8px;font-size:14px;font-weight:600}",
  ".rpt504 .r4-fb .btn-o{color:#1d4ed8;border-color:#93b4ef;background:#fff}",
  ".rpt504 .r4-fb .btn-p{background:#1d5fd6;border-color:#1d5fd6}",
  ".rpt504 .rpt2-note{margin:0;padding:0 2px}",
  ".rpt504 .rpt2-status{margin:-6px 0 -6px;padding:0 2px;min-height:0}",
  ".rpt504 .rpt2-status:empty{display:none}",
  ".rpt504 .r4-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}",
  ".rpt504 .r4-kpi[hidden]{display:none}",
  ".rpt504 .r4-k{display:flex;align-items:flex-start;gap:14px;padding:16px 18px;min-width:0}",
  ".rpt504 .r4-kic{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;padding:11px;color:var(--k);background:color-mix(in srgb,var(--k) 13%,#fff)}",
  ".rpt504 .r4-kic svg{width:100%;height:100%}",
  ".rpt504 .r4-k .lb{font-size:13px;font-weight:600;color:#334155}",
  ".rpt504 .r4-k .v{margin-top:4px;font-size:24px;font-weight:700;color:#0f172a;line-height:1.15;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}",
  ".rpt504 .r4-k .u{margin-top:2px;font-size:12px;color:#64748b}",
  ".rpt504 .rpt2-res{margin:0;border:1px solid #e5eaf2;padding:0;overflow:hidden}",
  ".rpt504 .rpt2-res[hidden]{display:none}",
  ".rpt504 .rpt2-res-h{margin:0;padding:12px 16px;border-bottom:1px solid #eef2f7}",
  ".rpt504 .r4-rt{display:flex;align-items:center;gap:10px;min-width:0;flex-wrap:wrap}",
  ".rpt504 .r4-rt .r4-i{width:24px;height:24px;color:#1d4ed8;display:inline-flex}",
  ".rpt504 .r4-rt b{font-size:16px;color:#0f172a}",
  ".rpt504 .rpt2-res-t{display:inline-block;padding:3px 10px;border-radius:999px;background:#eef2ff;color:#3730a3;font-size:12px;font-weight:600}",
  ".rpt504 .r4-act{display:flex;gap:8px;flex-wrap:wrap}",
  ".rpt504 .r4-act .btn{height:36px;border-radius:8px;gap:7px;font-weight:600;color:#0f172a;background:#fff;border-color:#cbd5e1}",
  ".rpt504 .r4-act .btn .r4-i{width:17px;height:17px;display:inline-flex}",
  ".rpt504 .r4-act #rpt2-xls .r4-i{color:#15803d}.rpt504 .r4-act #rpt2-pdf .r4-i{color:#b91c1c}",
  ".rpt504 .rpt2-tbl{max-height:calc(100vh - 250px);min-height:120px;overflow:auto;border:0;border-radius:0;margin:0}",
  ".rpt504 .rpt2-tbl .tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}",
  ".rpt504 .rpt2-tbl .tbl th{position:sticky;top:0;z-index:2;background:#eef3fa;color:#1e293b;font-weight:700;font-size:12.5px;padding:10px 12px;border-bottom:1px solid #d9e2ef;border-right:1px solid #e3e9f2;white-space:nowrap;text-align:left}",
  ".rpt504 .rpt2-tbl .tbl td{padding:6px 12px;line-height:1.35;height:auto;border-bottom:1px solid #edf1f6;border-right:1px solid #f1f4f8;white-space:nowrap;color:#1e293b;background:#fff}",
  ".rpt504 .rpt2-tbl .tbl th:last-child,.rpt504 .rpt2-tbl .tbl td:last-child{border-right:0}",
  ".rpt504 .rpt2-tbl .tbl tbody tr:hover td{background:#f3f7ff}",
  ".rpt504 .rpt2-tbl .tbl .r{text-align:right;font-variant-numeric:tabular-nums}",
  ".rpt504 .rpt2-tbl .tbl .c{text-align:center}",
  ".rpt504 .rpt2-tbl .tbl td.r4-no{color:#64748b}",
  ".rpt504 .rpt2-tbl .tbl tfoot td{position:sticky;bottom:0;z-index:1;background:#eaf1fc;font-weight:700;color:#1e3a8a;border-top:1px solid #c9d8f0;border-bottom:0}",
  ".rpt504 .r4b{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:600;line-height:1.5}",
  ".r4b.ok{background:#dcfce7;color:#166534}.r4b.warn{background:#ffedd5;color:#9a3412}.r4b.info{background:#dbeafe;color:#1e40af}.r4b.bad{background:#fee2e2;color:#991b1b}.r4b.mute{background:#f1f5f9;color:#475569}",
  ".rpt504 #rpt2-pgn{padding:8px 14px;border-top:1px solid #eef2f7}",
  ".rpt504 #rpt2-pgn:empty{display:none}",
  ".rpt504 #rpt2-pgn .pgn{margin:0;flex-wrap:wrap}",
  ".r4-pv{position:fixed;inset:0;z-index:10000;background:rgba(15,23,42,.6);display:flex;flex-direction:column}",
  ".r4-pv-bar{flex:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 16px;background:#fff;border-bottom:1px solid #e2e8f0}",
  ".r4-pv-bar b{font-size:15px;color:#0f172a;margin-right:auto}",
  ".r4-pv-bar .hint{font-size:12px;color:#64748b}",
  ".r4-pv-bar .btn{height:36px;border-radius:8px;font-weight:600}",
  ".r4-pv-f{flex:1 1 auto;width:100%;border:0;background:#e2e8f0}",
  "@media (max-width:1280px){.rpt504 .r4-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}}",
  "@media (max-width:1100px){.rpt504 .r4-fg{grid-template-columns:repeat(2,minmax(0,1fr))}}",
  "@media (max-width:900px){.rpt2.rpt504,.rpt2.rpt504.r4-col{grid-template-columns:minmax(0,1fr);gap:12px}",
  ".rpt504 .r4-side{position:static;max-height:none;overflow:visible;display:none}",
  ".rpt504.r4-mopen .r4-side{display:flex}",
  ".rpt504 .r4-colbtn{display:none}",
  ".rpt504.r4-col .r4-side-h span,.rpt504.r4-col .rpt2-h-t,.rpt504.r4-col .rpt2-caret,.rpt504.r4-col .rpt2-item .rpt2-title,.rpt504.r4-col .r4-dic{display:revert}",
  ".rpt504.r4-col .rpt2-h,.rpt504.r4-col .rpt2-item{justify-content:flex-start}",
  ".rpt504 .r4-mtog{display:flex;align-items:center;gap:8px;width:100%;height:42px;padding:0 14px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;font:inherit;font-size:14px;font-weight:600;color:#0f172a;cursor:pointer;text-align:left}",
  ".rpt504 .r4-mtog .r4-i{width:18px;height:18px;display:inline-flex;color:#1d4ed8}",
  ".rpt504 .r4-mtog span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".rpt504 .r4-head{padding:14px}.rpt504 .r4-hic{width:44px;height:44px;padding:10px}.rpt504 .r4-head h2{font-size:17px}",
  ".rpt504 .rpt2-tbl{max-height:none}}",
  "@media (max-width:520px){.rpt504 .r4-fg,.rpt504 .r4-kpi{grid-template-columns:minmax(0,1fr)}.rpt504 .r4-fb{grid-column:auto}.rpt504 .rpt2-res-h{flex-direction:column;align-items:stretch}.rpt504 .r4-act .btn{flex:1 1 0}}"
].join("");
var R4KEY = "njacc_rpt504_side";
function R4ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_e) { return null; } return null; }
function R4css() {
  if (document.getElementById("rpt504-css")) return;
  let st = document.createElement("style"); st.id = "rpt504-css"; st.textContent = R4CSS; document.head.appendChild(st);
}
/* ---- Sidebar : \u0E40\u0E1B\u0E34\u0E14/\u0E1B\u0E34\u0E14\u0E01\u0E25\u0E38\u0E48\u0E21\u0E41\u0E22\u0E01\u0E01\u0E31\u0E19 (\u0E04\u0E48\u0E32\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E40\u0E1B\u0E34\u0E14\u0E17\u0E38\u0E01\u0E01\u0E25\u0E38\u0E48\u0E21) \u00B7 \u0E22\u0E48\u0E2D Sidebar \u00B7 Mobile \u0E40\u0E1B\u0E34\u0E14\u2013\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39 ---- */
function R4op(g) { return (c.op504 || (c.op504 = new Set(I))).has(g); }
function R4tg(g) { let s = c.op504 || (c.op504 = new Set(I)); s.has(g) ? s.delete(g) : s.add(g); }
function R4side(s) {
  R4css();
  if (R4ls(R4KEY) === "1") s.classList.add("r4-col");
  let cb = s.querySelector(".r4-colbtn"), mt = s.querySelector(".r4-mtog");
  let syncCol = () => { let on = s.classList.contains("r4-col"); cb.textContent = on ? "\u00BB" : "\u00AB"; cb.title = on ? "\u0E02\u0E22\u0E32\u0E22\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19" : "\u0E22\u0E48\u0E2D\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19"; cb.setAttribute("aria-label", cb.title); };
  syncCol();
  cb.onclick = (ev) => { ev.stopPropagation(); s.classList.toggle("r4-col"); R4ls(R4KEY, s.classList.contains("r4-col") ? "1" : "0"); syncCol(); };
  mt.onclick = () => { let on = s.classList.toggle("r4-mopen"); mt.setAttribute("aria-expanded", on ? "true" : "false"); };
  R4mt(s);
}
function R4mt(s) {
  let mt = s && s.querySelector(".r4-mt-t"), o = k(c.key);
  mt && (mt.textContent = o ? "\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 \u00B7 " + o.no + " " + o.title : "\u0E40\u0E21\u0E19\u0E39\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 \u2014 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19");
}
function R4mclose(s) { s.classList.remove("r4-mopen"); let m = s.querySelector(".r4-mtog"); m && m.setAttribute("aria-expanded", "false"); R4mt(s); }
/* ---- \u0E2B\u0E19\u0E49\u0E32\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 : Breadcrumb \u2192 \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D \u2192 \u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07 \u2192 \u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E23\u0E38\u0E1B \u2192 \u0E15\u0E32\u0E23\u0E32\u0E07 ---- */
function R4panel(o, n, i, a) {
  let col = R4C[o.group] || R4C.DOCUMENT, cl = { DOCUMENT: "#eff6ff", ACCOUNTING: "#f0fdf4", FINANCE: "#f5f3ff" }[o.group] || "#eff6ff";
  let v697 = o.key === "invoice-all";
  let fld = (lb, html) => `<label class="r4-f"><span>${lb}</span>${html}</label>`;
  return `
    ${v697 ? "" : `    <nav class="r4-crumb" aria-label="breadcrumb"><a href="#/report" class="r4-i" title="Report">${R4IC.home}</a><span class="sep">\u203A</span><a href="#/report">Report</a><span class="sep">\u203A</span><span>${y(o.group)}</span><span class="sep">\u203A</span><b>${y(o.no)} ${y(o.title)}</b></nav>
    <div class="r4-card r4-head" style="--c:${col};--cl:${cl}">
      <div class="r4-hic">${R4IC.doc}</div>
      <div><h2><span class="no">${y(o.no)}</span>${y(o.title)}</h2><p class="rpt2-note">${y(o.note || "")}</p></div>
    </div>`}
    ${v697 ? ST697() : ""}<div class="r4-card r4-filter${v697 ? " r4-f697" : ""}">
      <div class="r4-fg">
        ${v697 ? fld("\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17", CB697("co")) : ""}${v697 ? "" : `${fld("\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17", `<select class="sel" data-f="company_group" title="\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17"${i("company_group")}>
          <option value="">\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17</option>
          ${S.map((r) => `<option value="${r.key}"${a("company_group", r.key)}>${y(r.label)}</option>`).join("")}
        </select>`)}`}
        ${v697 ? fld("\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", CB697("cu")) : `${fld("\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", `<select class="sel" data-f="customer_id" title="\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"${i("customer_id")}>${U(n.customer_id || "")}</select>`)}`}
        ${v697 ? fld("\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE", `<select class="sel" data-f="status" title="\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE (POSTED \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19)" disabled><option value="POSTED" selected>POSTED</option></select>`) : `${fld("\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE", `<select class="sel" data-f="status" title="\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE"${i("status")}>
          <option value="">\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
          ${pt.map((r) => `<option value="${r}"${a("status", r)}>${r}</option>`).join("")}
        </select>`)}`}
        ${v697 ? "" : `${fld("\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30", `<select class="sel" data-f="payment_status" title="\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30"${i("payment_status")}>
          <option value="">\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
          <option value="UNPAID"${a("payment_status", "UNPAID")}>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E0A\u0E33\u0E23\u0E30</option>
          <option value="PARTIAL"${a("payment_status", "PARTIAL")}>\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19</option>
          <option value="PAID"${a("payment_status", "PAID")}>\u0E04\u0E23\u0E1A</option>
        </select>`)}`}
        ${fld("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19", `<input class="inp" type="date" data-f="from" title="\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19">`)}
        ${fld("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14", `<input class="inp" type="date" data-f="to" title="\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14">`)}
        <div class="r4-fb">
          <button type="button" class="btn btn-o" id="rpt2-clear">\u27F2 \u0E25\u0E49\u0E32\u0E07\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07</button>
          <button type="button" class="btn btn-p" id="rpt2-go">\u0E41\u0E2A\u0E14\u0E07\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19</button>
        </div>
      </div>
    </div>
    <p class="rpt2-status" id="rpt2-status"></p>
    <div class="r4-kpi" id="rpt2-kpi" hidden${v697 ? " data-off697" : ""}></div>
    <div class="r4-card rpt2-res" id="rpt2-res" hidden>
      <div class="rpt2-res-h">
        <div class="r4-rt"><span class="r4-i">${R4IC.list}</span><b>${y(R4rt(o))}</b><span class="rpt2-res-t" id="rpt2-res-t"></span></div>
        <div class="r4-act">
          <button type="button" class="btn btn-o btn-sm" id="rpt2-xls"><span class="r4-i">${R4IC.xls}</span>\u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14 (Excel)</button>
          <button type="button" class="btn btn-o btn-sm" id="rpt2-pdf"><span class="r4-i">${R4IC.pdf}</span>EXPORT PDF</button>${v697 ? `<button type="button" class="btn btn-sm xn697" id="rpt2-xn" disabled title="EXPORT NAME (\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A ACCOUNTING)">\u{1F4E4} EXPORT NAME</button>` : ""}
        </div>
      </div>
      <div class="tbl-wrap rpt2-tbl"><table class="tbl">
        <thead id="rpt2-th"></thead><tbody id="rpt2-tb"></tbody><tfoot id="rpt2-tf"></tfoot></table></div>
      <div id="rpt2-pgn"></div>
    </div>`;
}
/* \u2550\u2550\u2550 V.697 REPORT \u2192 ACCOUNTING \u2192 2.2 รายงาน Invoice ทั้งหมด : ซ่อน Breadcrumb / หัวข้อ / การ์ดสรุป / สถานะชำระ \u00B7 สถานะ INVOICE = POSTED (lock + RUN-697)
   บริษัท = Company Invoice ของ JOB \u00B7 ลูกค้า = Customer ID จริง \u2014 รายชื่อจาก INVOICE POSTED ในขอบเขตสิทธิ์ (njacc_report เดิม) \u00B7 สัมพันธ์กัน \u00B7 EXPORT NAME = รูปแบบเดียวกับ ACCOUNTING (V.506) \u2550\u2550\u2550 */
function ST697() { try { if (document.getElementById("st697-css")) return ""; let s = document.createElement("style"); s.id = "st697-css";
  s.textContent = "[data-off697]{display:none!important}.r4-f697 .cbx{width:100%}.r4-f697 .cbx-inp{width:100%;min-width:0;padding-right:26px}.r4-f697 .cbx-inp::placeholder{color:var(--text-1,#1e293b);opacity:1}.r4-f697 select[data-f=status]:disabled{opacity:1;color:var(--text-1,#1e293b);background-color:#f8fafc;cursor:default}@media (min-width:761px){.rpt2.rpt504 .r4-filter.r4-f697 .r4-fg{grid-template-columns:minmax(130px,1.3fr) minmax(150px,1.5fr) minmax(110px,.8fr) minmax(124px,.8fr) minmax(124px,.8fr) auto}.rpt2.rpt504 .r4-filter.r4-f697 .r4-f .cbx-inp{height:38px;font-size:13px;padding-left:9px}}.rpt504 .r4-act .btn.xn697{background:#9333ea;border-color:#7e22ce;color:#fff}.rpt504 .r4-act .btn.xn697:hover:not(:disabled){background:#7e22ce;border-color:#6b21a8}.rpt504 .r4-act .btn.xn697:active{background:#6b21a8}.rpt504 .r4-act .btn.xn697:disabled{opacity:.6;cursor:not-allowed}"; document.head.appendChild(s); } catch (e) {} return ""; }
var OP697 = null;
function CB697(w) { return w === "co" ? `<div class="co697">${NE697("rpt2-co697", [], "", "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17")}<input type="hidden" data-f="company_ids" value="" data-lb697=""></div>` : `<div class="cu697">${NE697("rpt2-cu697", [], "", "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14")}<input type="hidden" data-f="customer_id" value="" data-lb697=""></div>`; }
async function LO697() {
  if (OP697) return OP697;
  let d = await X({ report_key: "invoice-all", status: "POSTED" }, () => {}), rows = (d && d.rows) || [], cu = new Map(), co = new Map(), pair = [];
  rows.forEach((r) => {
    if (r.status !== "POSTED") return;
    let cid = r.customer_id ? String(r.customer_id) : "", nm = String(r.company_invoice || "").replace(/\s+/g, " ").trim(), key = nm.toUpperCase();
    cid && !cu.has(cid) && cu.set(cid, { id: cid, name: String(r.customer_name || "").trim() + (r.customer_code ? " (" + String(r.customer_code).trim() + ")" : "") });
    if (r.company_invoice_id && nm) { let m = co.get(key) || { name: nm, ids: [] }; m.ids.includes(String(r.company_invoice_id)) || m.ids.push(String(r.company_invoice_id)); co.set(key, m); }
    pair.push([cid, r.company_invoice_id ? String(r.company_invoice_id) : ""]);
  });
  let srt = (a, b) => a.name.localeCompare(b.name, "th");
  return (OP697 = { cu: [...cu.values()].sort(srt), co: [...co.values()].sort(srt).map((m) => ({ id: m.ids.sort().join(","), name: m.name })), pair });
}
function MI697(t, o) {
  let cuI = t.querySelector("#rpt2-cu697"), coI = t.querySelector("#rpt2-co697"), cuH = t.querySelector('[data-f="customer_id"]'), coH = t.querySelector('[data-f="company_ids"]');
  if (!cuI || !coI || !cuH || !coH) return;
  let all = (lb) => [{ id: "", name: lb }];
  let okCo = (coId, cu) => !cu || OP697.pair.some((p) => p[0] === cu && coId.split(",").includes(p[1]));
  let okCu = (cuId, co) => !co || OP697.pair.some((p) => p[0] === cuId && co.split(",").includes(p[1]));
  let coList = () => all("\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17").concat(OP697 ? OP697.co.filter((c) => okCo(c.id, cuH.value)) : []);
  let cuList = () => all("\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14").concat(OP697 ? OP697.cu.filter((c) => okCu(c.id, coH.value)) : []);
  let set = (h, inp, id, lb, allLb) => { h.value = id || ""; h.dataset.lb697 = id ? lb : ""; id || ((inp.value = ""), (inp.dataset.id = "")); inp.placeholder = allLb; };
  let pick = (h, inp, list, allLb, other) => (id) => {
    let v = String(id || ""), txt = inp.value.trim();
    if (!v && txt && txt !== allLb) return;
    txt === allLb && (inp.value = "");
    let it = list().find((x) => x.id === v);
    set(h, inp, v, it ? it.name : "", allLb);
    other();
  };
  let fixCo = () => { if (coH.value && OP697 && !okCo(coH.value, cuH.value)) set(coH, coI, "", "", "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17"); };
  let fixCu = () => { if (cuH.value && OP697 && !okCu(cuH.value, coH.value)) set(cuH, cuI, "", "", "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14"); };
  IE697(t, "rpt2-co697", { getItems: coList, openOnClick: !0, clickShowsAll: !0, fixedList: !0, matchWidth: !0, onChange: pick(coH, coI, coList, "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17", fixCu) });
  IE697(t, "rpt2-cu697", { getItems: cuList, openOnClick: !0, clickShowsAll: !0, fixedList: !0, matchWidth: !0, onChange: pick(cuH, cuI, cuList, "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", fixCo) });
  t.__m697 = { coList, cuList, coH, cuH, coI, cuI, pCo: pick(coH, coI, coList, "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17", fixCu), pCu: pick(cuH, cuI, cuList, "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", fixCo) };   /* V.762 : ให้ Dropdown กลางเลือกผ่าน pick เดิม */
  /* V.1053 : ไม่ดึงรายชื่อบริษัท / ลูกค้าตอนเปิดหน้า — ดึงเมื่อผู้ใช้เปิด Dropdown (CB762 onOpen) */
  let cl = t.querySelector("#rpt2-clear");
  cl && cl.addEventListener("click", () => { set(coH, coI, "", "", "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17"); set(cuH, cuI, "", "", "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14"); coI.value = ""; cuI.value = ""; });
  let xn = t.querySelector("#rpt2-xn");
  xn && (xn.onclick = () => XN697(xn));
}
/* EXPORT NAME : โคลนรูปแบบไฟล์จาก ACCOUNTING V.506 (XN506) ทุกค่า — ชื่อไฟล์ / Sheet / คอลัมน์ / ฟอนต์ / สี / เส้น / ความกว้าง / การเรียง · ข้อมูล = แถวรายงาน 2.2 ที่แสดงอยู่ (POSTED ตามตัวกรอง) · ไม่แก้ XN506 เดิม */
var XV697 = (v) => { let s = v == null ? "" : String(v).trim(); return s; };
function XD697(r, code) {
  let inv = XV697(r.invoice_no);
  (!inv || /^DRAFT-/i.test(inv)) && (inv = "NO INVOICE");
  let na = (v) => XV697(v) || "N/A";
  return [inv, na(r.customs_declaration_no), na(r.customer_job_no), na(code)].join(",");
}
async function XN697(btn) {
  let rows = c.data && Array.isArray(c.data.rows) ? c.data.rows : null;
  if (!rows || !rows.length) return;
  btn && (btn.disabled = !0);
  try {
    try { await j(); } catch (_e) {}
    let cos = (GS504.masters && GS504.masters.companies) || [], cm = new Map(cos.map((x) => [x.id, x.code]));
    let seen = new Set(), out = [];
    for (let r of rows) {
      let key = r && r.id;
      if (!r || r.status !== "POSTED" || seen.has(key)) continue;
      seen.add(key);
      out.push([XV697(r.job_no), XD697(r, r.company_invoice_id ? cm.get(r.company_invoice_id) : "")]);
    }
    out.sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: !0 }));
    let X5 = await XJ504(), wb = new X5.Workbook(), ws = wb.addWorksheet("Page1", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: !0, fitToWidth: 1, fitToHeight: 0, printTitlesRow: "1:1" } });
    ws.getColumn(1).width = 21.11; ws.getColumn(2).width = Math.max(60, Math.min(160, Math.max(...out.map((x) => x[1].length), 20) + 6));
    let bd = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } };
    let put = (rn, vals, hd) => {
      let row = ws.getRow(rn); row.height = hd ? 16 : 13.75;
      vals.forEach((v, i) => {
        let cc = row.getCell(i + 1);
        cc.value = v; cc.numFmt = "@";
        cc.font = { name: "Tahoma", size: hd ? 8 : 7, bold: !!hd, color: { argb: "FF000000" } };
        cc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: hd ? "FFFFFFC0" : "FFFFFFFF" } };
        cc.alignment = { horizontal: "left", vertical: "middle", wrapText: !0 };
        cc.border = bd;
      });
    };
    put(1, ["JOB NJ", "Detail"], 1);
    out.forEach((x, i) => put(i + 2, x, 0));
    let buf = await wb.xlsx.writeBuffer();
    if (!buf || !buf.byteLength) throw new Error("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E1F\u0E25\u0E4C Excel \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 (\u0E44\u0E1F\u0E25\u0E4C\u0E27\u0E48\u0E32\u0E07)");
    let d = new Date(), p2 = (x) => String(x).padStart(2, "0");
    let name = `ACCOUNTING_EXPORT_NAME_${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}.xlsx`;
    let u = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), a = document.createElement("a");
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8e3);
    h(`EXPORT NAME ${out.length.toLocaleString("th-TH")} JOB`, "ok");
  } catch (e) { C(e, "EXPORT NAME \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"); }
  finally { btn && (btn.disabled = !1); }
}
function R4rt(o) { let r = String(o.title || "").replace(/^\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\s*/, ""); return /^\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23/.test(r) ? r : "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 " + r; }
function R4wire(t, o) {
  o && o.key === "invoice-all" && MI697(t, o);
  let cl = t.querySelector("#rpt2-clear");
  cl && (cl.onclick = () => {
    t.querySelectorAll("[data-f]").forEach((el) => { if (el.disabled) return; el.tagName === "SELECT" ? (el.selectedIndex = 0) : (el.value = ""); });
    let st = t.querySelector("#rpt2-status"); st && (st.textContent = "\u0E25\u0E49\u0E32\u0E07\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27 \u2014 \u0E01\u0E14 \u201C\u0E41\u0E2A\u0E14\u0E07\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u201D \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E2B\u0E21\u0E48");
  });
  let pd = t.querySelector("#rpt2-pdf");
  pd && (pd.onclick = () => R4pdf(t, o));
}
/* ---- \u0E04\u0E48\u0E32\u0E43\u0E19\u0E40\u0E0B\u0E25\u0E25\u0E4C (\u0E43\u0E0A\u0E49\u0E23\u0E48\u0E27\u0E21 : \u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D / PDF) \u2014 \u0E04\u0E48\u0E32\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A Excel \u0E40\u0E14\u0E34\u0E21 ---- */
var R4ST = new Set(["status", "payment_status", "overdue", "operational_status", "_remaining", "invoice_status"]);
function R4sc(key, v) {
  let s = String(v == null ? "" : v);
  if (!s || s === "-") return "";
  if (key === "payment_status") return { PAID: "ok", UNPAID: "warn", PARTIAL: "info", VOID: "bad" }[s] || "mute";
  if (key === "status" || key === "invoice_status") return { POSTED: "ok", ISSUED: "info", DRAFT: "mute", VOID: "bad" }[s] || "mute";
  if (key === "overdue") return "bad";
  if (key === "operational_status") return { CLOSE: "ok", PROCESSING: "info", OPEN: "mute", CANCELED: "bad" }[s] || "mute";
  if (key === "_remaining") return s === "\u0E0A\u0E33\u0E23\u0E30\u0E41\u0E25\u0E49\u0E27" ? "ok" : s === "VOID" || s.indexOf("\u0E40\u0E01\u0E34\u0E19") === 0 ? "bad" : s === "\u0E04\u0E23\u0E1A\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49" ? "warn" : s.indexOf("\u0E40\u0E2B\u0E25\u0E37\u0E2D") === 0 ? "warn" : "mute";
  return "";
}
function R4dv(d, g, p, idx) { return p === "job" ? (g[2] === "seq" ? idx + 1 : N([d], [g])[1][0]) : $(d, g); }
function R4al(g, l) { return l.includes(g[0]) || g[2] === "num" ? "r" : g[2] === "date" || g[2] === "seq" || R4ST.has(g[0]) ? "c" : ""; }
function R4txt(v, g, l) { return v == null || v === "" ? "-" : (l.includes(g[0]) || g[2] === "num") && typeof v == "number" ? E(v) : String(v); }
function R4cell(d, g, l, p, idx) {
  let v = R4dv(d, g, p, idx), tx = R4txt(v, g, l), cls = R4al(g, l), sc = R4ST.has(g[0]) ? R4sc(g[0], tx) : "";
  return `<td${cls ? ` class="${cls}"` : ""}>${sc ? `<span class="r4b ${sc}">${y(tx)}</span>` : y(tx)}</td>`;
}
function R4lbl(p) { return p === "job" ? "customer_job_no" : "customer_name"; }
function R4sum(a, key) { return a.reduce((t, x) => t + (Number(x[key]) || 0), 0); }
function R4tot(a, r, l, p) {
  let lk = R4lbl(p), li = r.findIndex((g) => g[0] === lk);
  return r.map((g, ix) => l.includes(g[0]) ? { v: R4sum(a, g[0]), m: 1 } : { v: ix === (li >= 0 ? li : 0) ? "TOTAL" : "", m: 0 });
}
/* ---- \u0E01\u0E32\u0E23\u0E4C\u0E14\u0E2A\u0E23\u0E38\u0E1B : \u0E04\u0E33\u0E19\u0E27\u0E13\u0E08\u0E32\u0E01\u0E41\u0E16\u0E27\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E23\u0E34\u0E07\u0E0A\u0E38\u0E14\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A\u0E15\u0E32\u0E23\u0E32\u0E07 / Excel / PDF ---- */
function R4kd(o, d) {
  let a = d.rows, n = a.length, nf = (x) => Number(x || 0).toLocaleString("th-TH");
  let cus = new Set(a.map((x) => String(x.customer_name || "").trim()).filter(Boolean)).size;
  let K = (lb, v, u, col, ic) => ({ lb, v, u, col, ic });
  let cnt = (f) => a.filter(f).length;
  if (d.src === "job") return [
    K("\u0E08\u0E33\u0E19\u0E27\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", nf(n), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "#2563eb", "doc"),
    K("\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32\u0E23\u0E27\u0E21 (Total Amount)", E(R4sum(a, "net_payable")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"),
    K("\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", nf(cus), "\u0E23\u0E32\u0E22", "#ea580c", "users"),
    K("Service charge \u0E23\u0E27\u0E21", E(R4sum(a, "service_amount")), "\u0E1A\u0E32\u0E17", "#7c3aed", "clock")];
  let waiting = cnt((x) => x.status !== "VOID" && (x.payment_status === "UNPAID" || x.payment_status === "PARTIAL"));
  let first = K("\u0E08\u0E33\u0E19\u0E27\u0E19 Invoice \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", nf(n), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "#2563eb", "doc"), cu = K("\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", nf(cus), "\u0E23\u0E32\u0E22", "#ea580c", "users");
  switch (o.key) {
    case "paid": return [first, K("\u0E22\u0E2D\u0E14\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30", E(R4sum(a, "received")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), cu, K("\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32\u0E23\u0E27\u0E21 Invoice", E(R4sum(a, "total_amount")), "\u0E1A\u0E32\u0E17", "#7c3aed", "doc")];
    case "outstanding": return [first, K("\u0E22\u0E2D\u0E14\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07", E(R4sum(a, "outstanding")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), cu, K("\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14", nf(cnt((x) => x.overdue === !0)), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "#7c3aed", "alert")];
    case "overdue": return [first, K("\u0E22\u0E2D\u0E14\u0E04\u0E07\u0E04\u0E49\u0E32\u0E07", E(R4sum(a, "outstanding")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), cu, K("\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32\u0E23\u0E27\u0E21 Invoice", E(R4sum(a, "total_amount")), "\u0E1A\u0E32\u0E17", "#7c3aed", "doc")];
    case "paid-status": return [first, K("\u0E22\u0E2D\u0E14\u0E23\u0E31\u0E1A\u0E0A\u0E33\u0E23\u0E30", E(R4sum(a, "received")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), K("\u0E0A\u0E33\u0E23\u0E30\u0E04\u0E23\u0E1A (PAID)", nf(cnt((x) => x.payment_status === "PAID")), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "#ea580c", "check"), K("\u0E0A\u0E33\u0E23\u0E30\u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19 (PARTIAL)", nf(cnt((x) => x.payment_status === "PARTIAL")), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", "#7c3aed", "clock")];
    case "billing-total": return [first, K("\u0E22\u0E2D\u0E14\u0E2D\u0E2D\u0E01\u0E1A\u0E34\u0E25\u0E23\u0E27\u0E21", E(R4sum(a, "total_amount")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), cu, K("\u0E23\u0E2D\u0E0A\u0E33\u0E23\u0E30", nf(waiting), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u00B7 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E0A\u0E33\u0E23\u0E30 / \u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19", "#7c3aed", "clock")];
    default: return [first, K("\u0E21\u0E39\u0E25\u0E04\u0E48\u0E32\u0E23\u0E27\u0E21", E(R4sum(a, "total_amount")), "\u0E1A\u0E32\u0E17", "#16a34a", "money"), cu, K("\u0E23\u0E2D\u0E0A\u0E33\u0E23\u0E30", nf(waiting), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 \u00B7 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E0A\u0E33\u0E23\u0E30 / \u0E1A\u0E32\u0E07\u0E2A\u0E48\u0E27\u0E19", "#7c3aed", "clock")];
  }
}
function R4kpi(t, o) {
  let el = t.querySelector("#rpt2-kpi");
  if (!el || !c.data) return;
  el.innerHTML = R4kd(o, c.data).map((x) => `<div class="r4-card r4-k" style="--k:${x.col}"><div class="r4-kic">${R4IC[x.ic]}</div><div style="min-width:0"><div class="lb">${y(x.lb)}</div><div class="v">${y(x.v)}</div><div class="u">${y(x.u)}</div></div></div>`).join("");
  el.hidden = !1;
}
/* ---- \u0E15\u0E32\u0E23\u0E32\u0E07 (\u0E41\u0E17\u0E19 nt \u0E40\u0E14\u0E34\u0E21) : No. \u0E15\u0E48\u0E2D\u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07 \u00B7 \u0E0A\u0E34\u0E14\u0E02\u0E27\u0E32\u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E07\u0E34\u0E19 \u00B7 \u0E2A\u0E35\u0E2A\u0E16\u0E32\u0E19\u0E30 \u00B7 TOTAL \u0E17\u0E31\u0E49\u0E07\u0E0A\u0E38\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \u00B7 Pagination \u0E40\u0E14\u0E34\u0E21 ---- */
function nt(t, e) {
  let o = t.querySelector("#rpt2-res"), n = t.querySelector("#rpt2-th"), s = t.querySelector("#rpt2-tb"), i = t.querySelector("#rpt2-pgn"), tf = t.querySelector("#rpt2-tf");
  if (!o || !c.data) return;
  let { rows: a, cols: r, money: l, src: p } = c.data;
  o.hidden = !1;
  R4kpi(t, e);
  t.querySelector("#rpt2-res-t").textContent = `\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 ${a.length.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23`;
  t.querySelector("#rpt2-xls").disabled = !a.length;
  let pb = t.querySelector("#rpt2-pdf"); pb && (pb.disabled = !a.length);
  let xb697 = t.querySelector("#rpt2-xn"); xb697 && (xb697.disabled = !a.length);
  n.innerHTML = '<tr><th class="c">No.</th>' + r.map((d) => `<th${R4al(d, l) ? ` class="${R4al(d, l)}"` : ""}>${y(d[1])}</th>`).join("") + "</tr>";
  if (!a.length) { s.innerHTML = `<tr><td colspan="${r.length + 1}" class="center t-3">\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01</td></tr>`; i.innerHTML = ""; tf && (tf.innerHTML = ""); return; }
  let u = a.length, m = Math.max(1, Math.ceil(u / c.size));
  c.page > m && (c.page = m);
  let b0 = (c.page - 1) * c.size, v = a.slice(b0, b0 + c.size);
  s.innerHTML = v.map((d, ix) => `<tr><td class="c r4-no">${(b0 + ix + 1).toLocaleString("th-TH")}</td>` + r.map((g) => R4cell(d, g, l, p, b0 + ix)).join("") + "</tr>").join("");
  tf && (tf.innerHTML = "<tr><td></td>" + R4tot(a, r, l, p).map((x, ix) => `<td${x.m ? ' class="r"' : ""}>${x.m ? E(x.v) : y(x.v)}</td>`).join("") + "</tr>");
  q(i, { page: c.page, size: c.size, total: u }, (d) => { c.page = d.page; c.size = d.size; nt(t, e); });
}
async function R4z(e, s, cb) { let d = await Z(e, s, cb); c.snap504 = JSON.stringify(s); return d; }
/* ---- \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01 (\u0E2B\u0E31\u0E27 Excel / PDF) ---- */
function R4meta(t, e, s) {
  let tx = (k) => { let el = t.querySelector(`[data-f="${k}"]`); if (el && el.dataset && el.dataset.lb697 != null) return el.dataset.lb697; return el && el.selectedIndex >= 0 && el.options[el.selectedIndex] ? el.options[el.selectedIndex].text.trim() : ""; };
  let pr = (GS504 && GS504.profile) || null, now = new Date(), p2 = (x) => String(x).padStart(2, "0");
  return {
    range: s.from || s.to ? `${s.from ? D(s.from) : "\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38"} \u2013 ${s.to ? D(s.to) : "\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38"}` : "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
    company: s.company_group ? tx("company_group") : s.company_ids ? tx("company_ids") : "\u0E17\u0E38\u0E01\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17",
    customer: s.customer_id ? tx("customer_id") : "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
    status: s.status || "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
    pay: s.payment_status ? `${tx("payment_status")} (${s.payment_status})` : "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14",
    mem: s.created_by ? tx("created_by") : "ทั้งหมด", mode: s.data_type ? tx("data_type") : "ทั้งหมด", cat: s.job_category ? tx("job_category") : "ทั้งหมด", doc: s.doc_state ? tx("doc_state") : "ทั้งหมด",   /* V.780 : ตัวกรอง 1.1 (หัว PDF) */
    at: `${p2(now.getDate())}/${p2(now.getMonth() + 1)}/${now.getFullYear()} ${p2(now.getHours())}:${p2(now.getMinutes())} \u0E19.`,
    by: pr && pr.full_name ? pr.full_name + (pr.role ? ` (${pr.role})` : "") : ""
  };
}
/* ---- EXPORT EXCEL (ExcelJS) : \u0E0A\u0E38\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D (Z \u0E40\u0E14\u0E34\u0E21) \u00B7 \u0E04\u0E2D\u0E25\u0E31\u0E21\u0E19\u0E4C\u0E40\u0E14\u0E34\u0E21 \u00B7 \u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E40\u0E1B\u0E47\u0E19 Number \u00B7 \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E47\u0E19 Date ---- */
function R4date(v) {
  let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v == null ? "" : v));
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
}
function R4xv(d, g, p, idx) {
  let [k0, , ty] = g, raw = d[k0];
  if (ty === "date") { if (raw == null || raw === "") return null; let dt = R4date(raw); return dt || D(raw); }
  if (ty === "num") { if (raw == null || raw === "") return null; let x = Number(raw); return isNaN(x) ? null : x; }
  if (ty === "seq") return idx + 1;
  if (p === "job") { let v = N([d], [g])[1][0]; return v === "" ? null : v; }
  let v = $(d, g); return v === "" ? null : v;
}
var R4FILL = { ok: ["FFDCFCE7", "FF166534"], warn: ["FFFFEDD5", "FF9A3412"], info: ["FFDBEAFE", "FF1E40AF"], bad: ["FFFEE2E2", "FF991B1B"], mute: ["FFF1F5F9", "FF475569"] };
function R4sheet(X, wb, o, d, meta) {
  let { rows: a, cols: r, money: l, src: p } = d, nC = r.length;
  let ws = wb.addWorksheet(B(o.no.replace(".", "_")), { views: [{ state: "frozen", xSplit: 0, ySplit: 7, showGridLines: !1 }], pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: !0, fitToWidth: 1, fitToHeight: 0 } });
  let bd = (cl) => ({ top: { style: "thin", color: { argb: cl } }, left: { style: "thin", color: { argb: cl } }, bottom: { style: "thin", color: { argb: cl } }, right: { style: "thin", color: { argb: cl } } });
  let fill = (cl) => ({ type: "pattern", pattern: "solid", fgColor: { argb: cl } });
  let FN = "Tahoma";
  let band = (rn, text, font, fl, h) => {
    ws.mergeCells(rn, 1, rn, nC);
    let cell = ws.getCell(rn, 1); cell.value = text; cell.font = Object.assign({ name: FN }, font); cell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    fl && (cell.fill = fill(fl)); h && (ws.getRow(rn).height = h);
  };
  band(1, "NJL Logistic", { size: 16, bold: !0, color: { argb: "FF1E3A8A" } }, null, 26);
  band(2, `${o.no}  ${o.title}`, { size: 14, bold: !0, color: { argb: "FFFFFFFF" } }, "FF1E3A8A", 26);
  band(3, `\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48: ${meta.range}`, { size: 10, color: { argb: "FF334155" } }, "FFEFF6FF", 18);
  band(4, `\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17: ${meta.company}     \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32: ${meta.customer}     \u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE: ${meta.status}     \u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30: ${meta.pay}`, { size: 10, color: { argb: "FF334155" } }, "FFEFF6FF", 18);
  band(5, `\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 EXPORT: ${meta.at}${meta.by ? "     \u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E17\u0E33: " + meta.by : ""}     \u0E08\u0E33\u0E19\u0E27\u0E19: ${a.length.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23`, { size: 10, color: { argb: "FF334155" } }, "FFEFF6FF", 18);
  let H = 7, hr = ws.getRow(H);
  r.forEach((g, ix) => { let cell = hr.getCell(ix + 1); cell.value = g[1]; cell.font = { name: FN, bold: !0, size: 10, color: { argb: "FF1E3A8A" } }; cell.fill = fill("FFDBEAFE"); cell.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; cell.border = bd("FF9DB7E0"); });
  hr.height = 30;
  let wid = r.map((g) => Math.max(8, String(g[1]).length + 2));
  a.forEach((row, ri) => {
    let xr = ws.getRow(H + 1 + ri), zebra = ri % 2 ? "FFF5F9FF" : "FFFFFFFF";
    r.forEach((g, ix) => {
      let cell = xr.getCell(ix + 1), v = R4xv(row, g, p, ri), isM = l.includes(g[0]) || g[2] === "num";
      cell.value = v;
      cell.font = { name: FN, size: 10, color: { argb: "FF1E293B" } };
      cell.border = bd("FFD6E0EE");
      cell.fill = fill(zebra);
      if (isM && typeof v == "number") { cell.numFmt = "#,##0.00"; cell.alignment = { horizontal: "right", vertical: "middle" }; }
      else if (v instanceof Date) { cell.numFmt = "dd/mm/yyyy"; cell.alignment = { horizontal: "center", vertical: "middle" }; }
      else if (g[2] === "seq") cell.alignment = { horizontal: "center", vertical: "middle" };
      else if (R4ST.has(g[0])) {
        cell.alignment = { horizontal: "center", vertical: "middle" };
        let sc = R4sc(g[0], v); sc && (cell.fill = fill(R4FILL[sc][0]), cell.font = { name: FN, size: 10, bold: !0, color: { argb: R4FILL[sc][1] } });
      } else cell.alignment = { vertical: "middle", wrapText: !1 };
      if (ri < 800) { let len = v == null ? 1 : v instanceof Date ? 10 : typeof v == "number" ? E(v).length : String(v).length; wid[ix] = Math.max(wid[ix], len + 2); }
    });
  });
  let tr = ws.getRow(H + 1 + a.length);
  R4tot(a, r, l, p).forEach((x, ix) => {
    let cell = tr.getCell(ix + 1);
    cell.value = x.m ? x.v : x.v || null;
    cell.font = { name: FN, size: 10.5, bold: !0, color: { argb: "FFFFFFFF" } };
    cell.fill = fill("FF1E3A8A");
    cell.border = bd("FF1E3A8A");
    cell.alignment = x.m ? { horizontal: "right", vertical: "middle" } : { horizontal: "left", vertical: "middle" };
    x.m && (cell.numFmt = "#,##0.00");
  });
  tr.height = 22;
  for (let ix = 0; ix < nC; ix++) ws.getColumn(ix + 1).width = Math.min(48, Math.max(10, wid[ix] || 10));
  ws.autoFilter = { from: { row: H, column: 1 }, to: { row: H + Math.max(a.length, 1), column: nC } };
  return ws;
}
function R4sum2(X, wb, o, d, meta) {
  let ws = wb.addWorksheet("SUMMARY", { views: [{ showGridLines: !1 }] });
  let fill = (cl) => ({ type: "pattern", pattern: "solid", fgColor: { argb: cl } });
  let bd = { top: { style: "thin", color: { argb: "FFD6E0EE" } }, left: { style: "thin", color: { argb: "FFD6E0EE" } }, bottom: { style: "thin", color: { argb: "FFD6E0EE" } }, right: { style: "thin", color: { argb: "FFD6E0EE" } } };
  ws.mergeCells(1, 1, 1, 2); ws.getCell(1, 1).value = `${o.no}  ${o.title} \u2014 SUMMARY`; ws.getCell(1, 1).font = { name: "Tahoma", size: 13, bold: !0, color: { argb: "FFFFFFFF" } }; ws.getCell(1, 1).fill = fill("FF1E3A8A"); ws.getRow(1).height = 24;
  ws.mergeCells(2, 1, 2, 2); ws.getCell(2, 1).value = `\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 EXPORT: ${meta.at}`; ws.getCell(2, 1).font = { name: "Tahoma", size: 10, color: { argb: "FF334155" } };
  lt(d.kpi || {}, d.rows).forEach((row, ri) => {
    let rn = 4 + ri;
    row.forEach((v, ci) => {
      let cell = ws.getCell(rn, ci + 1); cell.value = v; cell.font = { name: "Tahoma", size: 10, bold: ri === 0, color: { argb: ri === 0 ? "FF1E3A8A" : "FF1E293B" } };
      if (!row.length) return;
      cell.border = bd;
      ri === 0 && (cell.fill = fill("FFDBEAFE"));
      ci === 1 && typeof v == "number" && (cell.numFmt = ri >= 2 && ri <= 4 ? "#,##0.00" : "#,##0", cell.alignment = { horizontal: "right" });
    });
  });
  ws.getColumn(1).width = 36; ws.getColumn(2).width = 22;
}
function R4dl(blob, name) {
  let u = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8e3);
}
async function XL504(o, s, meta, cb) {
  let d = await Z(o, s, cb || (() => {}));
  if (!d.rows.length) return { rows: 0 };
  let X = await XJ504(), wb = new X.Workbook();
  wb.creator = "NJL Logistic"; wb.created = new Date();
  R4sheet(X, wb, o, d, meta);
  o.summary && d.src === "inv" && R4sum2(X, wb, o, d, meta);
  let buf = await wb.xlsx.writeBuffer();
  if (!buf || !buf.byteLength) throw new Error("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E1F\u0E25\u0E4C Excel \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 (\u0E44\u0E1F\u0E25\u0E4C\u0E27\u0E48\u0E32\u0E07) \u2014 \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E01\u0E32\u0E23\u0E2A\u0E48\u0E07\u0E2D\u0E2D\u0E01");
  R4dl(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `REPORT_${o.no}_${o.key}_${F()}.xlsx`);
  return { rows: d.rows.length };
}
/* ---- EXPORT PDF : \u0E40\u0E2D\u0E01\u0E2A\u0E32\u0E23 HTML (\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E08\u0E23\u0E34\u0E07 \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E20\u0E32\u0E1E\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D) \u2192 Preview \u0E40\u0E15\u0E47\u0E21\u0E08\u0E2D \u2192 \u0E1E\u0E34\u0E21\u0E1E\u0E4C / \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19 PDF ---- */
var R4WR = new Set(["customer_name", "note", "contact", "cs_name", "company_invoice", "case_no", "i_billing_apl"]);
function R4pdfHtml(o, d, meta, name) {
  let { rows: a, cols: r, money: l, src: p } = d, col = R4C[o.group] || "#1e3a8a";
  let logo = new URL("assets/img/nj-logo.png", location.href).href, font = "https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap";
  let kp = R4kd(o, d).map((x) => `<div class="k" style="--c:${x.col}"><div class="l">${y(x.lb)}</div><div class="v">${y(x.v)}</div><div class="u">${y(x.u)}</div></div>`).join("");
  let th = '<tr><th>No.</th>' + r.map((g) => `<th>${y(g[1])}</th>`).join("") + "</tr>";
  let body = a.map((row, ix) => `<tr><td class="c">${ix + 1}</td>` + r.map((g) => {
    let v = R4dv(row, g, p, ix), tx = R4txt(v, g, l), al = R4al(g, l), sc = R4ST.has(g[0]) ? R4sc(g[0], tx) : "";
    return `<td class="${al === "r" ? "n" : al === "c" ? "c" : R4WR.has(g[0]) ? "w" : "t"}">${sc ? `<span class="b ${sc}">${y(tx)}</span>` : y(tx)}</td>`;
  }).join("") + "</tr>").join("");
  let tot = '<tr class="tot"><td></td>' + R4tot(a, r, l, p).map((x) => `<td class="${x.m ? "n" : "t"}">${x.m ? E(x.v) : y(x.v)}</td>`).join("") + "</tr>";
  let foot = `NJL Logistic \u00B7 ${o.no} ${o.title}`.replace(/["\\<>]/g, "");
  let fl = [["\u0E0A\u0E48\u0E27\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48", meta.range], ["\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17", meta.company], ["\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", meta.customer], ["\u0E2A\u0E16\u0E32\u0E19\u0E30 INVOICE", meta.status], ["\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E0A\u0E33\u0E23\u0E30", meta.pay], ["\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2D\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19", meta.at], ["\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E17\u0E33", meta.by || "-"], ["\u0E08\u0E33\u0E19\u0E27\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", a.length.toLocaleString("th-TH") + " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"]];
  o.key === "open-jobs" && (fl = [["วันที่ (ช่วง)", meta.range], ["บริษัท", meta.company], ["ลูกค้า", meta.customer], ["สมาชิก", meta.mem], ["โหมด", meta.mode], ["ประเภท", meta.cat], ["สถานะ INVOICE", meta.doc], fl[5], fl[6], fl[7]]);   /* V.780 : ตัวกรอง 1.1 */
  return `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${y(name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${font}">
<style>
@page{size:A4 landscape;margin:9mm 8mm 12mm 8mm;@bottom-left{content:"${foot}";font:7.5pt Prompt,Tahoma,sans-serif;color:#64748b}@bottom-right{content:"Page " counter(page) " / " counter(pages);font:7.5pt Prompt,Tahoma,sans-serif;color:#64748b}}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;padding:0}
body{font-family:Prompt,"Sarabun",Tahoma,sans-serif;color:#0f172a;font-size:8pt;background:#cbd5e1}
.sheet{width:297mm;min-height:210mm;margin:14px auto;background:#fff;padding:9mm 8mm 12mm;box-shadow:0 4px 18px rgba(15,23,42,.25)}
@media print{body{background:#fff}.sheet{width:auto;min-height:0;margin:0;padding:0;box-shadow:none}}
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:6px;border-bottom:2px solid #1e3a8a}
.br{display:flex;align-items:center;gap:8px}.br img{height:30px;width:auto}.br b{font-size:15pt;color:#1e3a8a;font-weight:700;letter-spacing:.01em}.br small{display:block;font-size:7pt;color:#64748b;font-weight:400;letter-spacing:.08em}
.hd .rt{text-align:right;font-size:7.5pt;color:#475569;line-height:1.5}
.tb{margin:8px 0 6px;padding:7px 12px;border:1px solid #bfdbfe;border-radius:6px;background:#eff6ff;text-align:center}
.tb h1{margin:0;font-size:13.5pt;color:#1e3a8a;font-weight:700}.tb h1 span{color:${col};margin-right:6px}.tb p{margin:2px 0 0;font-size:7.5pt;color:#475569}
.fl{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #d6e0ee;border-radius:6px;overflow:hidden;margin-bottom:6px}
.fl div{padding:3px 8px;border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;font-size:7.5pt;color:#0f172a;min-width:0;overflow-wrap:anywhere}
.fl div:nth-child(4n){border-right:0}.fl div:nth-last-child(-n+4){border-bottom:0}
.fl i{font-style:normal;color:#64748b;margin-right:4px}
.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:7px}
.k{border:1px solid #e2e8f0;border-left:3px solid var(--c);border-radius:5px;padding:4px 8px}
.k .l{font-size:7pt;color:#475569}.k .v{font-size:11.5pt;font-weight:700;color:var(--c);line-height:1.25}.k .u{font-size:6.5pt;color:#64748b}
.tw{width:100%}
table{width:100%;border-collapse:collapse;font-size:7pt;line-height:1.3}
thead{display:table-header-group}tfoot{display:table-footer-group}
tr{break-inside:avoid;page-break-inside:avoid}
th{background:#e8eef7;color:#1e3a8a;font-weight:600;border:1px solid #c3cfe2;padding:4px 4px;text-align:center;vertical-align:middle}
td{border:1px solid #d9e1ec;padding:3px 4px;vertical-align:top}
td.t{white-space:nowrap}td.w{white-space:normal;overflow-wrap:break-word;max-width:55mm}td.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}td.c{text-align:center;white-space:nowrap}
tbody tr:nth-child(even) td{background:#f7faff}
.b{display:inline-block;padding:0 5px;border-radius:7px;font-size:6.6pt;font-weight:600;white-space:nowrap}
.b.ok{background:#dcfce7;color:#166534}.b.warn{background:#ffedd5;color:#9a3412}.b.info{background:#dbeafe;color:#1e40af}.b.bad{background:#fee2e2;color:#991b1b}.b.mute{background:#f1f5f9;color:#475569}
tr.tot td{background:#1e3a8a!important;color:#fff;font-weight:700;border-color:#1e3a8a;font-size:7.5pt}
.nt{margin-top:6px;font-size:7pt;color:#64748b}
</style></head><body><div class="sheet">
<div class="hd"><div class="br"><img src="${logo}" alt=""><b>NJL Logistic<small>LOGISTICS SOLUTIONS</small></b></div><div class="rt">\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A BILLING NJ<br>\u0E2D\u0E2D\u0E01\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 ${y(meta.at)}</div></div>
<div class="tb"><h1><span>${y(o.no)}</span>${y(o.title)}</h1><p>${y(o.note || "")}</p></div>
<div class="fl">${fl.map(([k2, v2]) => `<div><i>${y(k2)}</i>${y(v2)}</div>`).join("")}</div>
<div class="kp">${kp}</div>
<div class="tw"><table class="dt"><thead>${th}</thead><tbody>${body}${tot}</tbody></table></div>
<p class="nt">\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38: \u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E19\u0E35\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E08\u0E32\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E19\u0E23\u0E30\u0E1A\u0E1A \u0E15\u0E32\u0E21\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01 \u00B7 \u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21\u0E04\u0E33\u0E19\u0E27\u0E13\u0E08\u0E32\u0E01\u0E17\u0E38\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E43\u0E19\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19 (\u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2B\u0E19\u0E49\u0E32\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07)</p>
</div></body></html>`;
}
function R4fit(doc) {
  let w = doc.querySelector(".tw"), tb = doc.querySelector("table.dt");
  if (!w || !tb) return 1;
  tb.style.zoom = "";
  let W0 = w.getBoundingClientRect().width, z = Math.min(1, W0 / Math.max(1, tb.scrollWidth));
  if (z >= 0.999) return 1;
  z = Math.max(0.4, Math.floor(z * 100) / 100);
  for (let n = 0; n < 60; n++) { tb.style.zoom = String(z); if (tb.getBoundingClientRect().width <= W0 + 0.5 || z <= 0.4) break; z = Math.round((z - 0.01) * 100) / 100; }
  return z;
}
function R4preview(html, name, o) {
  let old = document.querySelector(".r4-pv"); old && old.remove();
  R4css();
  let url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  let el = document.createElement("div");
  el.className = "r4-pv"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = `<div class="r4-pv-bar"><b>\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 PDF \u2014 ${y(o.no)} ${y(o.title)}</b><span class="hint">\u0E01\u0E14 \u201C\u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14 PDF\u201D \u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1B\u0E25\u0E32\u0E22\u0E17\u0E32\u0E07 \u201C\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E1B\u0E47\u0E19 PDF / Save as PDF\u201D</span><button type="button" class="btn btn-p" data-pv-dl disabled>\u2B07 \u0E14\u0E32\u0E27\u0E19\u0E4C\u0E42\u0E2B\u0E25\u0E14 PDF</button><button type="button" class="btn btn-o" data-pv-x>\u2715 \u0E1B\u0E34\u0E14</button></div><iframe class="r4-pv-f" title="\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 PDF"></iframe>`;
  document.body.appendChild(el);
  let f = el.querySelector("iframe"), dl = el.querySelector("[data-pv-dl]");
  let close = () => { document.removeEventListener("keydown", esc); el.remove(); setTimeout(() => URL.revokeObjectURL(url), 1e3); };
  let esc = (ev) => { ev.key === "Escape" && close(); };
  document.addEventListener("keydown", esc);
  el.querySelector("[data-pv-x]").onclick = close;
  f.onload = async () => {
    let doc = f.contentDocument;
    try { doc && doc.fonts && (await Promise.race([doc.fonts.ready, new Promise((ok) => setTimeout(ok, 4e3))])); } catch (_e) {}
    doc && R4fit(doc);
    dl.disabled = !1;
  };
  dl.onclick = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (er) { C(er, "\u0E40\u0E1B\u0E34\u0E14\u0E2B\u0E19\u0E49\u0E32\u0E1E\u0E34\u0E21\u0E1E\u0E4C PDF \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"); } };
  f.src = url;
  return el;
}
async function R4pdf(t, e) {
  let o = t.querySelector("#rpt2-pdf"), n = t.querySelector("#rpt2-status"), s = ot(t, e);
  if (s.from && s.to && s.from > s.to) { h("\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14", "err"); return; }
  await O("rpt2-pdf", async () => {
    o.disabled = !0;
    let i = o.innerHTML;
    o.textContent = "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07 PDF\u2026"; n.textContent = "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 PDF\u2026";
    try {
      let d = c.data && c.snap504 === JSON.stringify(s) ? c.data : await (e.key === "open-jobs" ? WJ780 : Z)(e, s, (a, r) => { n.textContent = r ? `\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${a.toLocaleString("th-TH")} / ${r.toLocaleString("th-TH")} \u0E41\u0E16\u0E27` : `\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E36\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 ${a.toLocaleString("th-TH")} \u0E41\u0E16\u0E27`; });
      if (!d.rows.length) { n.textContent = "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01 \u2014 \u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07 PDF"; h("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E32\u0E21\u0E40\u0E07\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E02\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01", "err"); return; }
      let name = `REPORT_${e.no}_${e.key}_${F()}`;
      R4preview(R4pdfHtml(e, d, R4meta(t, e, s), name), name, e);
      n.textContent = `\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07 PDF ${d.rows.length.toLocaleString("th-TH")} \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23`;
    } catch (a) { n.textContent = ""; C(a, "\u0E2A\u0E23\u0E49\u0E32\u0E07 PDF \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"); }
    finally { o.disabled = !1; o.innerHTML = i; }
  });
}

/* ═══ V.758 · REPORT → DOCUMENT → 1.2 ค่าแลกดีโอ (แทน V.757 · แหล่งข้อมูล / สิทธิ์ / RPC เดิม) ═══════════════════════════════
   ข้อมูล : njacc_report_do757 (อ่านอย่างเดียว) = รายการจ่ายของ JOB ADVANCE ประเภท "ค่าแลก D/O" / "ค่ามัดจำตู้" · 1 รายการจ่าย = 1 แถว · ยอด = ยอดจ่ายจริง (real_pay)
            RUN-758 เพิ่มเฉพาะ company_invoice_id / customer_id ในผลลัพธ์ (ใช้สร้างตัวเลือกจากข้อมูลจริง)
   หน้าจอ : ตาราง 14 คอลัมน์ตามต้นแบบ · หัวน้ำเงิน · แถวสลับขาว / ฟ้าอ่อน · ยอดรวมจ่ายสุทธิด้านล่าง
   ตัวกรอง : ค้นหาทั่วไป (ทุก 14 คอลัมน์) · Company Invoice / ลูกค้า = จากชุดข้อมูลรายงานจริงเท่านั้น (ไม่ใช่ Master) · ทำงานร่วมกันแบบ AND
            ประเภท / วันที่ JOB = ส่งให้ Server เหมือนเดิม
   Excel  : ตามไฟล์ต้นแบบ "ค่าแลกดีโอ_ออกแบบใหม่" (Sheet รายงานค่าแลกดีโอ · Table DOReportItems · สี / ฟอนต์ / ความกว้าง / ความสูงตามต้นแบบ · SUM ครอบทุกแถว)
            คอลัมน์ J–N = ช่องว่างให้กรอกเอง (ไม่มีข้อมูลจริงในระบบ · ไม่ใช้ค่าตัวอย่างจากไฟล์ต้นแบบ) */
var DT757 = ["ค่าแลก D/O", "ค่ามัดจำตู้"];
var DS757 = { all: null, rows: [], sum: 0, page: 1, size: 20, t: null };
var DH757 = ["item", "Job No.", "Date", "Company Invoice", "Customer Name", "เอเยนต์/ชื่อบัญชี", "House B/L No.", "ประเภท", "ยอดจ่ายสุทธิ",
  "หมายเหตุ", "วันที่รับ/ส่ง เอกสาร", "ใบเสร็จตัวจริง CS (Date)", "สถานที่", "รายละเอียด"];
var DW757 = [8, 24, 14, 34, 36, 35, 25, 18, 20, 18, 24, 24, 20, 22];   /* ความกว้างคอลัมน์ต้นแบบ (Excel) — หน้าจอใช้สัดส่วนเดียวกัน */
var DTOT758 = "ยอดรวมจ่ายสุทธิทั้งหมด";   /* ยอดรวมจ่ายสุทธิทั้งหมด */
var DJ757 = (r) => r.job_no || r.open_no || "";
var DN758 = (s) => String(s == null ? "" : s).normalize("NFC").toLowerCase();
function DC758() {
  if (document.getElementById("d758-css")) return;
  let st = document.createElement("style"); st.id = "d758-css";
  st.textContent = ".d758-wrap{overflow:auto;max-height:70vh;border:1px solid #d7e3f7;border-radius:10px}"
    + ".d758-tbl{border-collapse:separate;border-spacing:0;table-layout:fixed;width:max-content;min-width:100%;font-size:13px;color:#26374B}"
    + ".d758-tbl th{position:sticky;top:0;z-index:1;background:#175CD3;color:#fff;font-weight:700;font-size:12.5px;text-align:center;vertical-align:middle;white-space:normal;word-break:break-word;padding:10px 8px;border:1px solid #527ECC;line-height:1.3}"
    + ".d758-tbl td{padding:8px;vertical-align:middle;white-space:normal;word-break:break-word;line-height:1.35;background:#FFFFFF;border-bottom:1px solid #eef3fb}"
    + ".d758-tbl tbody tr:nth-child(even) td{background:#F4F8FD}"
    + ".d758-tbl td.d758-ty{background:#EDF4FF}.d758-tbl tbody tr:nth-child(even) td.d758-ty{background:#E4EFFE}"
    + ".d758-tbl td.c{text-align:center}.d758-tbl td.d758-m{text-align:right;color:#067647;font-weight:700;white-space:nowrap}"
    + ".d758-tbl tfoot td{position:sticky;bottom:0;background:#102A4C;color:#fff;font-weight:700;font-size:14px;padding:10px 8px}"
    + ".d758-tbl tfoot td.d758-m{color:#fff;text-align:right}"
    + ".d758-q{min-width:240px}";
  document.head.appendChild(st);
}
function DQ757(t) {
  let g = (k) => { let el = t.querySelector(`[data-d757="${k}"]`); return el ? String(el.value || "").trim() : ""; };
  return { q: g("q"), company_invoice_id: g("company_invoice_id"), customer_id: g("customer_id"), payment_type: g("payment_type"), from: g("from"), to: g("to") };
}
function DE757(err) {
  let m = String((err && err.message) || ""), T = {
    NJACC_REPORT_FORBIDDEN: "คุณไม่มีสิทธิ์เปิดรายงาน 1.2 ค่าแลกดีโอ",
    NJACC_MODULE_FORBIDDEN: "คุณไม่มีสิทธิ์ใช้งาน REPORT",
    NJACC_REPORT_TOO_MANY: "ข้อมูลเกิน 20,000 รายการ — กรุณาแคบช่วงวันที่",
    NJACC_REPORT_BAD_TYPE: "ประเภทไม่ถูกต้อง",
    njacc_report_do757: "ระบบฐานข้อมูลยังไม่พร้อมสำหรับรายงานนี้ (RUN-757)"
  };
  for (let k in T) if (m.includes(k)) return new Error(T[k]);
  return err;
}
/* Server : เฉพาะ ประเภท / ช่วงวันที่ JOB (ชุดข้อมูลรายงาน) · บริษัท / ลูกค้า / ค้นหา = กรองจากชุดข้อมูลนี้ (DF758) */
async function DL757(q) {   /* V.778 : ส่งเงื่อนไข Company Invoice / ลูกค้า ไป Server ด้วย (พารามิเตอร์เดิมของ njacc_report_do757) · ค้นหาทั่วไป = DF758 เดิม */
  let r;
  try { r = await RPC757("njacc_report_do757", { p: { company_group: null, company_invoice_id: q.company_invoice_id || null, customer_id: q.customer_id || null, payment_type: q.payment_type || null, from: q.from || null, to: q.to || null } }); }
  catch (e) { throw DE757(e); }
  return r && Array.isArray(r.rows) ? r.rows : [];
}
function DV757(q) {
  if (q.from && q.to && q.from > q.to) { h("วันที่เริ่มต้นต้องไม่เกินวันที่สิ้นสุด", "err"); return !1; }
  return !0;
}
/* ตัวเลือก Company Invoice / ลูกค้า จากชุดข้อมูลจริง (อ้างอิงด้วย ID · ตัดค่าว่าง · ไม่ซ้ำ) */
function DO758(rows, key, name) {
  let m = new Map();
  rows.forEach((r) => { let id = r[key], nm = String(r[name] || "").trim(); id && nm && !m.has(id) && m.set(id, nm); });
  return [...m.entries()].sort((a, b) => a[1].localeCompare(b[1], "th"));
}
async function DP758(e) {   /* V.778 : ตัวเลือก Company Invoice / ลูกค้า จากข้อมูลหลัก (njacc_masters เดิม) — เปิดหน้าไม่ต้องดึงรายการรายงาน */
  let cs = e.querySelector('[data-d757="company_invoice_id"]'), us = e.querySelector('[data-d757="customer_id"]'), m = null;
  if (!cs || !us) return;
  try { m = await j(); } catch (x) { m = null; }
  if (!cs.isConnected) return;
  let opt = (a) => (Array.isArray(a) ? a : []).filter((r) => r && r.id && String(r.name || "").trim()).map((r) => [String(r.id), String(r.name).trim()]).sort((a, b) => a[1].localeCompare(b[1], "th"));
  let put = (sel, a, f0) => { let v = sel.value; sel.innerHTML = f0 + a.map(([id, nm]) => `<option value="${y(id)}">${y(nm)}</option>`).join(""); sel.value = a.some(([id]) => id === v) ? v : ""; };
  put(cs, opt(m && m.companies), '<option value="">ทั้งหมด</option>'); put(us, opt(m && m.customers), '<option value="">— เลือกลูกค้า —</option>');
}
/* ค่าที่แสดงของแต่ละคอลัมน์ (ใช้ร่วม : หน้าจอ / ค้นหา) */
function DX758(r, i) {
  return [String(i + 1), DJ757(r), r.date ? D(r.date) : "", r.company_invoice || "", r.customer_name || "", r.account_name || "", r.house_bl_no || "", r.payment_type || "", r.real_pay == null ? "" : E(Number(r.real_pay)), "", "", "", "", ""];
}
function DF758(all, q) {
  let a = all.filter((r) => (!q.company_invoice_id || r.company_invoice_id === q.company_invoice_id) && (!q.customer_id || r.customer_id === q.customer_id));
  let s = DN758(q.q).trim();
  if (!s) return a;
  return a.filter((r, i) => { let v = DX758(r, i); v.push(r.date || "", r.real_pay == null ? "" : String(r.real_pay), r.open_no || ""); return DN758(v.join("\u0001")).includes(s); });
}
function DA758(e) {
  let q = DQ757(e), a = DF758(DS757.all || [], q);
  DS757.rows = a; DS757.sum = Math.round(a.reduce((s, r) => s + (Number(r.real_pay) || 0), 0) * 100) / 100;
  DR757(e);
}
async function DLD758(e, ev) {   /* V.778 : แสดงรายงาน = เงื่อนไข ≥ 1 ช่อง · ล้างผลเก่าก่อนดึง · ผลที่ค้าง (ล้าง / เปลี่ยนตัวกรอง / เปลี่ยนเมนู) = ทิ้ง */
  if (ev && ev.isTrusted === !1) { (D778.on || D778.busy) && HD778(e); return; }   /* คลิกอัตโนมัติจาก Dropdown / ป้ายเงื่อนไข = เปลี่ยนตัวกรอง → ต้องกดแสดงรายงานเอง */
  let b = e.querySelector("#d757-go"), st = e.querySelector("#d757-status"), q = DQ757(e);
  if (!DV757(q)) { st.textContent = "วันที่เริ่มต้นต้องไม่เกินวันที่สิ้นสุด"; return; }
  if (!Object.values(q).some(Boolean)) { st.textContent = NC778; h(NC778, "err"); return; }
  HD778(e); let s0 = D778.seq, live = () => s0 === D778.seq && e.isConnected && e.querySelector("#d757-go") === b;
  D778.busy = !0; b.disabled = !0; b.textContent = "กำลังดึงข้อมูล…"; st.textContent = "กำลังดึงข้อมูล…";
  try { let all = await DL757(q); if (!live()) return; DS757.all = all; DS757.page = 1; D778.on = !0; st.textContent = ""; DA758(e); }
  catch (a) { if (!live()) return; st.textContent = ""; C(a, "ดึงรายงานไม่สำเร็จ"); }
  finally { live() && ((D778.busy = !1), (b.disabled = !1), (b.textContent = "แสดงรายงาน")); }
}
function DO757(e, o) {   /* V.778 : กรอบสีขาวเดียว (ช่องค้นหา → 1.2 ค่าแลกดีโอ + จำนวน | EXPORT EXCEL → ตาราง) · ไม่มี Breadcrumb / กล่องหัว · เปิดหน้า = ไม่ดึงข้อมูล */
  DC758(); CS778(); CS793();
  let fld = (lb, html) => `<label class="r4-f"><span>${lb}</span>${html}</label>`;
  e.innerHTML = `
    <div class="r4-card r4-filter d778">
      <div class="d779-t" title="${y(o.no + " " + o.title)}"><span class="r4-i">${R4IC.list}</span><b>${y(o.no + " " + o.title)}</b></div>
      <div class="r4-fg">
      ${fld("ค้นหาทั่วไป", `<input class="inp d758-q" type="search" data-d757="q" placeholder="ค้นหาข้อมูลทุกหัวข้อ..." title="ค้นหาข้อมูลทุกหัวข้อ" autocomplete="off">`)}
      ${fld("Company Invoice", `<select class="sel" data-d757="company_invoice_id" title="Company Invoice"><option value="">ทั้งหมด</option></select>`)}
      ${fld("ลูกค้า", `<select class="sel" data-d757="customer_id" title="ลูกค้า"><option value="">— เลือกลูกค้า —</option></select>`)}
      ${fld("ประเภท", `<select class="sel" data-d757="payment_type" title="ประเภท"><option value="">ค่าแลก D/O + ค่ามัดจำตู้</option>${DT757.map((x) => `<option value="${y(x)}">${y(x)}</option>`).join("")}</select>`)}
      ${fld("วันที่ JOB เริ่มต้น", `<input class="inp" type="date" data-d757="from" title="วันที่ JOB เริ่มต้น">`)}
      ${fld("วันที่ JOB สิ้นสุด", `<input class="inp" type="date" data-d757="to" title="วันที่ JOB สิ้นสุด">`)}
      <div class="r4-fb">
        <button type="button" class="btn btn-o" id="d757-clear">⟲ ล้างตัวกรอง</button>
        <button type="button" class="btn btn-p" id="d757-go">แสดงรายงาน</button>
      </div>
      </div>
      <p class="rpt2-status d778-st" id="d757-status"></p>
      <div class="rpt2-res-h d778-h">
        <div class="r4-rt"><span class="rpt2-res-t" id="d757-res-t" hidden></span></div>
        <div class="r4-act"><button type="button" class="btn btn-o btn-sm" id="d757-xls" disabled><span class="r4-i">${R4IC.xls}</span>EXPORT EXCEL</button><span class="d794-g"><label class="d794-dt" title="วันที่ตั้งเบิก — ใช้ในไฟล์ Excel เบิก"><span>วันที่ตั้งเบิก</span><input class="inp" type="date" id="d794-date" value="${TD794()}" required></label><button type="button" class="btn btn-sm d793-xls" id="d793-xls" disabled title="Excel เบิก — 1 แถวต่อ Job No. · วันที่ตั้งเบิก + ยอดรวมเก็บลูกค้า (DOCUMENT — ADVANCE)"><span class="r4-i">${R4IC.xls}</span>Excel เบิก</button></span></div>
      </div>
      <div id="d757-res" hidden>
        <div class="d758-wrap"><table class="d758-tbl">
          <colgroup>${DW757.map((w) => `<col style="width:${Math.round(w * 8 + 12)}px">`).join("")}</colgroup>
          <thead><tr>${DH757.map((x) => `<th>${y(x)}</th>`).join("")}</tr></thead>
          <tbody id="d757-tb"></tbody><tfoot id="d757-tf"></tfoot></table></div>
        <div id="d757-pgn"></div>
      </div>
    </div>`;
  let go = e.querySelector("#d757-go"), fg = e.querySelector(".d778 .r4-fg");
  go.onclick = (ev) => DLD758(e, ev);
  e.querySelector("#d757-xls").onclick = () => DXB757(e);
  e.querySelector("#d793-xls").onclick = () => XB793(e);
  e.querySelector("#d757-clear").onclick = () => {   /* ล้าง = ช่องค่าเริ่มต้น · ซ่อนตาราง / จำนวน · ปิด Export · ไม่ดึงข้อมูล */
    e.querySelectorAll("[data-d757]").forEach((el) => { el.tagName === "SELECT" ? (el.selectedIndex = 0) : (el.value = ""); });
    HD778(e);
  };
  let chg = (ev) => { ev.target && ev.target.matches && ev.target.matches("[data-d757]") && (D778.on || D778.busy) && HD778(e); };   /* แก้ตัวกรองหลังค้นหา = ซ่อนผล + ปิด Export จนกดแสดงรายงานใหม่ */
  fg.addEventListener("input", chg); fg.addEventListener("change", chg);
  RG762(e, o);   /* V.762 : Component กลาง (ui-dd762.js) */
  HD778(e);   /* เข้าเมนู / Refresh = เริ่มใหม่ ไม่ใช้ผลเดิม */
  DP758(e);
}
/* ═══ V.762 · REPORT (ทุกหน้าที่มีตัวกรองแบบเลือก · รวม 1.2 ค่าแลกดีโอ) : Component กลาง (ui-dd762.js) — Dropdown ค้นหาได้ · × · ป้ายสรุป
   <select data-f> / <select data-d757> เดิมเป็นแหล่งค่า · 2.2 บริษัท / ลูกค้า = รายการเดิม OP697 (ข้อมูลรายงานจริง) · เงื่อนไข / ค่าเริ่มต้น / ปุ่มล้าง / Export เดิม
   ช่องที่ทำงานเมื่อกด "แสดงรายงาน" : เลือกค่า = รอกดเหมือนเดิม · × / ป้าย = ล้างแล้วแสดงรายงานใหม่ · 1.2 บริษัท / ลูกค้า / ค้นหา = กรองทันทีเหมือนเดิม ═══ */
function CB762(t, host, label, after) {
  let m = t.__m697; if (!m) return null;
  let co = host.classList.contains("co697"), list = co ? m.coList : m.cuList, H = co ? m.coH : m.cuH, I = co ? m.coI : m.cuI, pk = co ? m.pCo : m.pCu;
  let a = DD762({ label, all: () => (list()[0] || {}).name || "ทั้งหมด", items: () => list().filter((x) => x.id).map((x) => ({ v: x.id, t: x.name })),
    get: () => H.value, set: (v) => { I.value = ""; I.dataset && (I.dataset.id = ""); pk(v); }, loading: () => !OP697, onOpen: () => { OP697 || LO697().then(() => { try { a.sync(); a.w.classList.contains("open") && (a.close(), a.open()); } catch (_) {} }, (x) => C(x, "โหลดรายชื่อบริษัท / ลูกค้าไม่สำเร็จ")); }/* V.1053 */, txt: (v) => H.dataset.lb697 || v, after });
  host.parentNode.insertBefore(a.w, host); host.classList.add("u762-native");
  return a;
}
function RG762(e, o) {
  try {
    let fg = e.querySelector(".r4-filter .r4-fg"); if (!fg || fg.__rg762) return; fg.__rg762 = 1; CS762();
    let is12 = o && o.src === "do757", go = e.querySelector(is12 ? "#d757-go" : "#rpt2-go"), clr = e.querySelector(is12 ? "#d757-clear" : "#rpt2-clear"), F = [], ch = null;
    let syncAll = () => F.forEach((f) => f && f.sync && f.sync());
    let apply = () => { go && !go.disabled && go.click(); };
    let wipe = (keep) => { try { let msg = "ล้างเงื่อนไขแล้ว — กด “แสดงรายงาน” เพื่อดึงข้อมูล"; if (is12) { HD778(e); return; } if (o && o.key === "open-jobs") { HJ777(e, keep === !0 ? "" : msg); return; } c.data = null; let rs = e.querySelector("#rpt2-res"), kp = e.querySelector("#rpt2-kpi"), st = e.querySelector("#rpt2-status"); rs && (rs.hidden = !0); kp && (kp.hidden = !0); ["#rpt2-xls", "#rpt2-pdf", "#rpt2-xn"].forEach((k) => { let x = e.querySelector(k); x && (x.disabled = !0); }); keep === !0 || (st && (st.textContent = msg)); } catch (_) {} };   /* V.1053 : ล้างเงื่อนไข = ล้างผลลัพธ์ ไม่ดึงข้อมูลใหม่ */
    let after = (why) => { syncAll(); why === "clear" && wipe(); };
    fg.classList.add("u762-bar");
    fg.querySelectorAll(":scope > label.r4-f").forEach((lb) => {
      let s = lb.querySelector(":scope > span"), t = s ? s.textContent.trim() : "", ctl = lb.querySelector(":scope > select, :scope > input:not([type=hidden]), :scope > .co697, :scope > .cu697");
      lb.classList.add("u762-f"); s && (s.classList.add("u762-l"), (s.title = t));
      if (!ctl) return;
      if (ctl.tagName === "SELECT") { let live = is12 && ctl.dataset.d757 !== "payment_type"; F.push(SL762(ctl, { label: t, all: is12 ? "ทั้งหมด" : "", after: live ? () => syncAll() : after })); }
      else if (ctl.matches(".co697,.cu697")) F.push(CB762(e, ctl, t, after));
      else { let d = ctl.type === "date"; lb.classList.add(d ? "u762-d" : "u762-w"); F.push(TX762(ctl, t, d)); }
    });
    ch = CH762(fg, () => F, wipe);
    let rf = () => { syncAll(); ch.refresh(); };
    go && go.addEventListener("click", rf); clr && clr.addEventListener("click", () => setTimeout(() => { rf(); is12 || wipe(!0); }, 0));
    is12 && (fg.addEventListener("change", rf), fg.addEventListener("input", rf));
  } catch (x) { try { console.warn("RG762", x); } catch (_) {} }
}
function DR757(e) {
  let res = e.querySelector("#d757-res"), tb = e.querySelector("#d757-tb"), tf = e.querySelector("#d757-tf"), pg = e.querySelector("#d757-pgn"), ct = e.querySelector("#d757-res-t"), a = DS757.rows || [];
  if (!res) return;
  if (!D778.on) { res.hidden = !0; ct.hidden = !0; ct.textContent = ""; e.querySelector("#d757-xls").disabled = !0; XS793(e, !0); tb.innerHTML = ""; tf.innerHTML = ""; pg.innerHTML = ""; return; }   /* V.778 : ยังไม่ค้นหา = ไม่มีตาราง / จำนวน / Export */
  res.hidden = !1; ct.hidden = !1;
  ct.textContent = ` ทั้งหมด ${a.length.toLocaleString("th-TH")} รายการ`;
  e.querySelector("#d757-xls").disabled = !a.length; XS793(e, !a.length);
  if (!a.length) { tb.innerHTML = `<tr><td colspan="14" class="c">${NF778}</td></tr>`; tf.innerHTML = ""; pg.innerHTML = ""; return; }
  let n = Math.max(1, Math.ceil(a.length / DS757.size));
  DS757.page > n && (DS757.page = n);
  let p0 = (DS757.page - 1) * DS757.size;
  tb.innerHTML = a.slice(p0, p0 + DS757.size).map((r, i) => {
    let v = DX758(r, p0 + i);
    return "<tr>" + v.map((x, k) => `<td class="${k === 0 || k === 2 ? "c" : k === 7 ? "d758-ty" : k === 8 ? "d758-m" : ""}">${y(x)}</td>`).join("") + "</tr>";
  }).join("");
  tf.innerHTML = `<tr><td colspan="8">${y(DTOT758)}</td><td class="d758-m">${y(E(DS757.sum))}</td><td colspan="5"></td></tr>`;
  q(pg, { page: DS757.page, size: DS757.size, total: a.length }, (d) => { DS757.page = d.page; DS757.size = d.size; DR757(e); });
}
async function DXB757(e) {   /* V.778 : Export = แถวทั้งหมดของผลค้นหาที่แสดงอยู่ (ทุกหน้า) */
  let b = e.querySelector("#d757-xls"), st = e.querySelector("#d757-status");
  if (!D778.on || !(DS757.rows && DS757.rows.length)) { h("กรุณากดแสดงรายงานก่อน EXPORT EXCEL", "err"); return; }
  await O("d757-export", async () => {
    let t0 = b.innerHTML, rows = DS757.rows.slice(); b.disabled = !0; b.textContent = "กำลังสร้างไฟล์…";
    try {
      let buf = await DX757(rows), dt = new Date(), p2 = (x) => String(x).padStart(2, "0");
      R4dl(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `แลกดีโอ_${dt.getFullYear()}${p2(dt.getMonth() + 1)}${p2(dt.getDate())}.xlsx`);
      h(`ส่งออก Excel ${rows.length.toLocaleString("th-TH")} แถว`, "ok");
    } catch (a) { st.textContent = ""; C(a, "สร้างรายงานไม่สำเร็จ"); }
    finally { b.innerHTML = t0; b.disabled = !(D778.on && DS757.rows && DS757.rows.length); }
  });
}
/* Excel ตามไฟล์ต้นแบบ "ค่าแลกดีโอ_ออกแบบใหม่" (ค่ารูปแบบอ่านจาก styles.xml / sheet1.xml / table1.xml ของต้นฉบับ) */
async function DX757(rows) {   /* V.778 : รูปแบบ Excel ใหม่ — Arial 8 · หัวตารางบรรทัดเดียว (น้ำเงินเข้ม / ตัวขาว) · แถวสลับขาว / ฟ้าอ่อน · All Borders (ใน thin เทาเข้ม · นอก medium) · คอลัมน์ / ข้อมูล / ยอดรวม เดิม */
  let X = await XJ504(), wb = new X.Workbook(), n = rows.length, last = n + 1;
  let ws = wb.addWorksheet("รายงานค่าแลกดีโอ", { views: [{ state: "frozen", xSplit: 0, ySplit: 1, topLeftCell: "A2", activeCell: "A2" }],
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: !1, horizontalCentered: !0, margins: { left: 0.3, right: 0.3, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 }, printTitlesRow: "1:1" } });
  wb.creator = "NJL Logistic"; wb.created = new Date();
  let AF = "Arial", fD = { name: AF, size: 8, color: { argb: "FF1F2937" } }, fH = { name: AF, size: 8, bold: !0, color: { argb: "FFFFFFFF" } };
  let fill = (c) => ({ type: "pattern", pattern: "solid", fgColor: { argb: c } }), NAVY = "FF1F3864", ALT = "FFDDEBF7";
  let IN = { style: "thin", color: { argb: "FF808080" } }, OUT = { style: "medium", color: { argb: "FF404040" } };
  let bd = (r, c, r0, r1) => ({ top: r === r0 ? OUT : IN, bottom: r === r1 ? OUT : IN, left: c === 1 ? OUT : IN, right: c === 14 ? OUT : IN });
  let AL = ["center", "center", "center", "left", "left", "left", "center", "center", "right", "left", "center", "center", "left", "left"];
  let vals = rows.map((r, i) => { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(r.date || "")), pay = r.real_pay == null || r.real_pay === "" ? null : Number(r.real_pay);
    return [i + 1, DJ757(r) || null, m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null, r.company_invoice || null, r.customer_name || null, r.account_name || null, r.house_bl_no || null, r.payment_type || null, pay == null || isNaN(pay) ? null : pay, null, null, null, null, null]; });
  let cw = (s) => { let w = 0; for (let ch of String(s)) w += /[ัิ-ฺ็-๎]/.test(ch) ? 0 : /[฀-๿]/.test(ch) ? 0.9 : 1; return w; };
  let tx = (x, k) => (x == null ? "" : k === 2 ? "00/00/0000" : k === 8 ? Number(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(x));
  let W = DH757.map((x) => Math.max(6, Math.ceil(cw(x) * 0.95) + 3));   /* หัวข้อบรรทัดเดียวเต็มข้อความ */
  vals.forEach((v) => v.forEach((x, k) => { let t = tx(x, k); t && (W[k] = Math.max(W[k], Math.min(50, Math.ceil(cw(t) * 0.85) + 3))); }));
  W.forEach((w, i) => { let col = ws.getColumn(i + 1); col.width = w; col.font = fD; });
  ws.addTable({ name: "DOReportItems", displayName: "DOReportItems", ref: "A1", headerRow: !0, totalsRow: !1, style: { theme: "TableStyleMedium2", showRowStripes: !0, showColumnStripes: !1, showFirstColumn: !1, showLastColumn: !1 },
    columns: DH757.map((x) => ({ name: x, filterButton: !0 })), rows: vals });
  let hr = ws.getRow(1); hr.height = 25;
  for (let c = 1; c <= 14; c++) { let x = hr.getCell(c); x.font = fH; x.fill = fill(NAVY); x.border = bd(1, c, 1, last); x.alignment = { horizontal: "center", vertical: "middle", wrapText: !1 }; }
  for (let i = 0; i < n; i++) {
    let R = i + 2, rw = ws.getRow(R), lines = 1;
    for (let c = 1; c <= 14; c++) {
      let x = rw.getCell(c), t = tx(vals[i][c - 1], c - 1), wrap = AL[c - 1] === "left";
      x.font = fD; x.fill = fill(i % 2 ? ALT : "FFFFFFFF"); x.border = bd(R, c, 1, last);
      x.alignment = { horizontal: AL[c - 1], vertical: "middle", wrapText: wrap };
      c === 3 && (x.numFmt = "dd/mm/yyyy"); c === 9 && (x.numFmt = "#,##0.00");
      if (wrap && t) { let L = Math.ceil((cw(t) * 0.85) / Math.max(1, W[c - 1] - 2)); L > lines && (lines = L); }
    }
    rw.height = Math.max(15, lines * 11 + 4);
  }
  let tr = ws.getRow(last + 2), tot = Math.round(rows.reduce((s, r) => s + (Number(r.real_pay) || 0), 0) * 100) / 100;
  tr.height = 20;
  for (let c = 1; c <= 14; c++) { let x = tr.getCell(c); x.font = fH; x.fill = fill(NAVY); x.border = bd(last + 2, c, last + 2, last + 2); x.alignment = { horizontal: c === 9 ? "right" : "left", vertical: "middle", wrapText: !1 }; }
  tr.getCell(1).value = DTOT758;
  tr.getCell(9).value = { formula: `SUM(I2:I${last})`, result: tot }; tr.getCell(9).numFmt = "#,##0.00";
  ws.mergeCells(`A${last + 2}:H${last + 2}`);
  let buf = await wb.xlsx.writeBuffer();
  if (!buf || !buf.byteLength) throw new Error("สร้างไฟล์ Excel ไม่สำเร็จ (ไฟล์ว่าง)");
  return buf;
}

export{Mt as REPORT_CARDS,Dt as render};

/* ═══ V.773 · REPORT → 2.3 รายงานยอดออกบิลรวม : ข้อมูล FINANCE → RECEIPT (รอรับชำระ) · อ่านอย่างเดียว (RUN-773 njacc_report_rc773)
   หัวข้อ / ลำดับคอลัมน์ / รูปแบบค่า = EXPORT EXCEL ของ FINANCE → RECEIPT (FINANCE_RECEIPT_YYYYMMDD.xlsx · XR734 / XW734) · 1 แถว / INVOICE
   หน้าจอ + Excel ใช้ตัวกำหนดคอลัมน์ชุดเดียวกัน (C773) → ค่าเหมือนกันทุกช่อง · Excel = ทุกแถวที่ตรงเงื่อนไข (ไม่ขึ้นกับหน้าที่เปิด)
   ตัวกรอง : ค้นหาทั่วไป (Invoice No. / ลูกค้า / JOB / Customer Job No. — เงื่อนไขเดียวกับ FINANCE) · Billing Note No. (เต็ม / บางส่วน) · บริษัท Invoice · ลูกค้า — ใช้ร่วมกันได้ · ล้างช่อง = ตามตัวกรองที่เหลือ
   สิทธิ์ : เมนู / URL = RI595("billing-total") เดิม · API ตรวจซ้ำ (REPORT + สิทธิ์ 2.3 + njacc_can + ขอบเขต REPORT) · ไม่ต้องมี FINANCE / ACCOUNTING / DOCUMENT ═══ */
var RS773 = { all: null, rows: [], page: 1, size: 20, t: null, seq: 0, on: !1 };   /* V.776 : seq = ทิ้งผลค้นหาเก่า · on = ค้นหาแล้ว */
var KP773 = new Set(["นาย", "นาง", "นางสาว", "น.ส.", "น.ส", "mr", "mr.", "mrs", "mrs.", "ms", "ms.", "miss"]);
function KN773(t) { let e = String(t == null ? "" : t).trim().split(/\s+/).filter(Boolean); for (; e.length > 1 && KP773.has(e[0].toLowerCase()); ) e.shift(); return e[0] || "-"; }   /* = KN522 ของ FINANCE → RECEIPT */
var C773 = [["เลขที่งาน", (o) => o.job_no], ["Date", (o) => o.date, "date"], ["Invoice No.", (o) => o.invoice_no || "ยังไม่ออก INV"], ["ลูกค้า", (o) => o.customer_name], ["บริษัท Invoice", (o) => o.company_invoice],
  ["Customer Job No.", (o) => o.customer_job_no], ["เลขใบขนสินค้า", (o) => o.customs_declaration_no], ["Invoice ต้นทาง (Source)", (o) => o.source_invoice_no], ["House B/L No.", (o) => o.house_bl_no], ["Master B/L No.", (o) => o.master_bl_no],
  ["Service charge", (o) => o.service_amount, "num"], ["Advance", (o) => o.advance_amount, "num"], ["VAT 7%", (o) => o.vat_amount, "num"], ["Amount", (o) => o.subtotal, "num"], ["WHT 3%", (o) => o.wht_amount, "num"],
  ["Total Amount", (o) => (o.net_payable != null ? o.net_payable : Number(o.total_amount) - Number(o.wht_amount)), "num"], ["ชื่อ USER", (o) => (o.created_by_nickname && String(o.created_by_nickname).trim()) || KN773(o.created_by_name)], ["Billing Note no.", (o) => o.billing_note_no]];
var W773 = [16, 12, 17, 34, 34, 18, 18, 22, 18, 20, 14, 14, 12, 14, 12, 15, 12, 18];
/* ค่าเซลล์ (กติกาเดียวกับ XW734) : num = ตัวเลข 2 ตำแหน่ง / "-" · date = dd/mm/yyyy / "-" · ข้อความ = ตัดช่องว่างซ้ำ / "-" */
function V773(c, r) {
  let v = c[1](r), t = c[2];
  if (t === "num") { let n = Number(v); return v == null || v === "" || !Number.isFinite(n) ? { k: "-", v: "-" } : { k: "num", v: Math.round(n * 100) / 100 }; }
  if (t === "date") { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? { k: "date", v: m[3] + "/" + m[2] + "/" + m[1], d: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) } : { k: "-", v: "-" }; }
  let s = v == null ? "" : String(v).replace(/\s+/g, " ").trim(); return s ? { k: "txt", v: s } : { k: "-", v: "-" };
}
var F773 = (n) => Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
var N773 = (s) => String(s == null ? "" : s).normalize("NFC").toLowerCase();
function Q773(e) { let g = (k) => { let el = e.querySelector(`[data-r773="${k}"]`); return el ? String(el.value || "").trim() : ""; }; return { q: g("q"), billing_no: g("billing_no"), company_invoice_id: g("company_invoice_id"), customer_id: g("customer_id"), from: g("from"), to: g("to") }; }
function E773(err) {
  let m = String((err && err.message) || ""), T = { NJACC_REPORT_FORBIDDEN: "คุณไม่มีสิทธิ์เปิดรายงาน 2.3 รายงานยอดออกบิลรวม", NJACC_MODULE_FORBIDDEN: "คุณไม่มีสิทธิ์ใช้งาน REPORT", NJACC_FORBIDDEN: "คุณไม่มีสิทธิ์ดูข้อมูล SERVICE ของกลุ่มนี้",
    NJACC_REPORT_TOO_MANY: "ข้อมูลเกิน 20,000 รายการ", njacc_report_rc773: "ระบบฐานข้อมูลยังไม่พร้อมสำหรับรายงานนี้ (RUN-773)" };
  for (let k in T) if (m.includes(k)) return new Error(T[k]);
  return err;
}
async function L773(f) {   /* V.776 : ดึงเฉพาะตามเงื่อนไขที่ค้นหา (ตัวกรองเดิมของ njacc_report_rc773 · RUN-773 / RUN-775) */
  let p = { company_group: "NJ" };
  f.q && (p.q = f.q); f.billing_no && (p.billing_no = f.billing_no); f.company_invoice_id && (p.company_invoice_id = f.company_invoice_id);
  f.customer_id && (p.customer_id = f.customer_id); f.from && (p.date_from = f.from); f.to && (p.date_to = f.to);
  let r; try { r = await RPC757("njacc_report_rc773", { p }); } catch (x) { throw E773(x); } return r && Array.isArray(r.rows) ? r.rows : [];
}
/* ตัวกรองจากชุดข้อมูลรายงาน (เงื่อนไขเดียวกับ Server njacc_report_rc773) */
function FL773(all, f) {
  let q = N773(f.q), bn = N773(f.billing_no);
  return all.filter((r) => (!f.company_invoice_id || r.company_invoice_id === f.company_invoice_id) && (!f.customer_id || r.customer_id === f.customer_id)
    && (!q || [r.invoice_no, r.customer_name, r.job_no, r.customer_job_no].some((x) => N773(x).includes(q)))
    && (!bn || String(r.billing_note_no || "").split(",").some((x) => N773(x.trim()).includes(bn)))
    && (!f.from && !f.to || (Array.isArray(r.billing_note_dates) ? r.billing_note_dates : []).some((d) => (d = String(d || "").slice(0, 10)) && (!f.from || d >= f.from) && (!f.to || d <= f.to))));   /* V.775 : วันที่ใบวางบิล (รวมวันเริ่ม / วันสิ้นสุด) */
}
async function OP773(e) {   /* V.776 : ตัวเลือก บริษัท Invoice / ลูกค้า จากข้อมูลหลัก (njacc_masters เดิม · โหลดไว้แล้วก่อนเปิดรายงาน) — ไม่ต้องดึงรายการรายงาน */
  let cs = e.querySelector('[data-r773="company_invoice_id"]'), us = e.querySelector('[data-r773="customer_id"]'), m = null;
  if (!cs || !us) return;
  try { m = await j(); } catch (x) { m = null; }
  if (!cs.isConnected) return;
  let opt = (a) => (Array.isArray(a) ? a : []).filter((r) => r && r.id && String(r.name || "").trim()).map((r) => [String(r.id), String(r.name).trim()]).sort((a, b) => a[1].localeCompare(b[1], "th"));
  let put = (sel, a) => { let v = sel.value; sel.innerHTML = '<option value="">ทั้งหมด</option>' + a.map(([id, nm]) => `<option value="${y(id)}">${y(nm)}</option>`).join(""); sel.value = a.some(([id]) => id === v) ? v : ""; };
  put(cs, opt(m && m.companies)); put(us, opt(m && m.customers));
  e.__u773 && e.__u773();
}
function R773(e) {
  let res = e.querySelector("#rc773-res"), tb = e.querySelector("#rc773-tb"), pg = e.querySelector("#rc773-pgn"), ct = e.querySelector("#rc773-res-t"), xb = e.querySelector("#rc773-xls"), a = RS773.rows || [];
  if (!res) return;
  if (!RS773.on) { res.hidden = !0; ct.hidden = !0; ct.textContent = ""; xb.disabled = !0; tb.innerHTML = ""; pg.innerHTML = ""; return; }   /* V.776 : ยังไม่ค้นหา = ไม่มีตาราง / จำนวน / Export */
  res.hidden = !1; ct.hidden = !1; ct.textContent = ` ทั้งหมด ${a.length.toLocaleString("th-TH")} รายการ`; xb.disabled = !a.length;
  if (!a.length) { tb.innerHTML = `<tr><td colspan="${C773.length}" class="c">ไม่พบข้อมูลตามเงื่อนไขที่ค้นหา</td></tr>`; pg.innerHTML = ""; return; }
  let n = Math.max(1, Math.ceil(a.length / RS773.size)); RS773.page > n && (RS773.page = n);
  let p0 = (RS773.page - 1) * RS773.size;
  tb.innerHTML = a.slice(p0, p0 + RS773.size).map((r) => "<tr>" + C773.map((c) => { let x = V773(c, r); return x.k === "num" ? `<td class="d758-m">${F773(x.v)}</td>` : `<td class="${x.k === "txt" ? "" : "c"}">${y(x.v)}</td>`; }).join("") + "</tr>").join("");
  /* V.775 : ไม่แสดงแถบยอดรวมใต้ตาราง */
  q(pg, { page: RS773.page, size: RS773.size, total: a.length }, (d) => { RS773.page = d.page; RS773.size = d.size; R773(e); });
}
async function LD773(e) {   /* V.776 : แสดงรายงาน = ต้องมีเงื่อนไขอย่างน้อย 1 ช่อง · ล้างผลเก่าก่อนดึง · ผลที่กลับมาช้า (ล้าง / เปลี่ยนเมนู / ค้นหาใหม่) = ทิ้ง */
  let b = e.querySelector("#rc773-go"), st = e.querySelector("#rc773-status"), f = Q773(e);
  if (BD775(f)) { st.textContent = BM775; h(BM775, "err"); return; }
  if (!Object.values(f).some(Boolean)) { st.textContent = NC776; h(NC776, "err"); return; }
  let s = ++RS773.seq; RS773.on = !1; RS773.rows = []; RS773.page = 1; R773(e);
  b.disabled = !0; b.textContent = "กำลังดึงข้อมูล…"; st.textContent = "กำลังดึงข้อมูล…";
  let live = () => s === RS773.seq && e.isConnected && e.querySelector("#rc773-go") === b;
  try { let rows = FL773(await L773(f), f); if (!live()) return; RS773.rows = rows; RS773.on = !0; st.textContent = ""; R773(e); }
  catch (x) { if (!live()) return; st.textContent = ""; C(x, "ดึงรายงานไม่สำเร็จ"); }
  finally { live() && ((b.disabled = !1), (b.textContent = "แสดงรายงาน")); }
}
async function X773(rows) {   /* = XW734 (FINANCE → RECEIPT) : Sheet RECEIPT · หัวตารางสีเดียวกัน · ค่าว่าง = "-" · ตัวเลข #,##0.00 · วันที่ dd/mm/yyyy */
  let EX = await XJ504(), wb = new EX.Workbook(), ws = wb.addWorksheet("RECEIPT", { views: [{ state: "frozen", ySplit: 1 }] });
  let TH = { style: "thin", color: { argb: "FF808080" } }, BD = { top: TH, left: TH, bottom: TH, right: TH }, W = C773.map((c) => Math.max(10, String(c[0]).length + 4)), hr = ws.getRow(1);   /* V.775 : All Borders สีเทาเข้ม */
  C773.forEach((c, j) => { let x = hr.getCell(j + 1); x.value = c[0]; x.font = { bold: !0, color: { argb: "FFFFFFFF" } }; x.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF17365D" } }; x.border = BD; x.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; });
  hr.height = 30;
  rows.forEach((r, i) => { let row = ws.getRow(i + 2); C773.forEach((c, j) => { let x = row.getCell(j + 1), v = V773(c, r), L;
    if (c[2] === "num") { if (v.k === "num") { x.value = v.v; x.numFmt = "#,##0.00"; x.alignment = { horizontal: "right", vertical: "middle" }; } else { x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; } L = Math.max(15, (v.k === "num" ? F773(v.v).length : 1) + 4); }
    else if (c[2] === "date") { if (v.k === "date") { x.value = v.d; x.numFmt = "dd/mm/yyyy"; } else x.value = "-"; x.alignment = { horizontal: "center", vertical: "middle" }; L = 13; }
    else { x.value = v.v; L = String(x.value).length + 3; x.alignment = { vertical: "middle", horizontal: v.k === "txt" ? "left" : "center", wrapText: L > 60 }; }   /* V.775 : ข้อความยาวเกินคอลัมน์ = ตัดบรรทัด (ไม่ถูกตัด) */
    x.border = BD; W[j] = Math.min(60, Math.max(W[j], L)); }); });
  W.forEach((w, j) => { ws.getColumn(j + 1).width = w; });
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, rows.length + 1), column: C773.length } };
  return wb.xlsx.writeBuffer();
}
async function XB773(e) {   /* V.776 : Export = แถวทั้งหมดของผลค้นหาที่แสดงอยู่ (ทุกหน้า) · รูปแบบ / คอลัมน์ X773 เดิม */
  let b = e.querySelector("#rc773-xls"), st = e.querySelector("#rc773-status");
  if (!RS773.on || !(RS773.rows && RS773.rows.length)) { h("กรุณากดแสดงรายงานก่อน EXPORT EXCEL", "err"); return; }
  await O("rc773-export", async () => {
    let t0 = b.innerHTML, rows = RS773.rows.slice(); b.disabled = !0; b.textContent = "กำลังสร้างไฟล์…";
    try {
      let buf = await X773(rows);
      R4dl(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `REPORT_2.3_billing-total_${F()}.xlsx`);   /* ชื่อไฟล์รูปแบบเดิมของรายงาน 2.3 */
      h(`ส่งออก Excel ${rows.length.toLocaleString("th-TH")} รายการ`, "ok");
    } catch (x) { st.textContent = ""; C(x, "สร้างรายงานไม่สำเร็จ"); }
    finally { b.innerHTML = t0; b.disabled = !(RS773.on && RS773.rows && RS773.rows.length); }
  });
}
function RG773(e) {   /* Component กลาง (ui-dd762.js) แบบเดียวกับ 1.2 : หัวข้อเหนือช่องเสมอ · Dropdown ค้นหาได้ · × · ป้ายสรุป · กรองทันที */
  try {
    let fg = e.querySelector(".r4-filter .r4-fg"); if (!fg || fg.__rg773) return; fg.__rg773 = 1; CS762();
    let F = [], syncAll = () => F.forEach((f) => f && f.sync && f.sync());
    fg.classList.add("u762-bar");
    fg.querySelectorAll(":scope > label.r4-f").forEach((lb) => {
      let s = lb.querySelector(":scope > span"), t = s ? s.textContent.trim() : "", ctl = lb.querySelector(":scope > select, :scope > input");
      lb.classList.add("u762-f"); s && (s.classList.add("u762-l"), (s.title = t));
      if (!ctl) return;
      if (ctl.tagName === "SELECT") F.push(SL762(ctl, { label: t, all: "ทั้งหมด", after: () => syncAll() }));
      else { let d = ctl.type === "date"; lb.classList.add(d ? "u762-d" : "u762-w"); F.push(TX762(ctl, t, d)); }
    });
    let ch = CH762(fg, () => F, () => {}), rf = () => { syncAll(); ch.refresh(); };
    fg.addEventListener("change", (ev) => { ev.target && ev.target.tagName === "INPUT" || rf(); }); fg.addEventListener("input", rf); e.__u773 = rf;   /* ช่องพิมพ์ = refresh จาก input เท่านั้น (change ตอนออกจากช่องจะสร้างป้ายใหม่ทับปุ่ม × ที่กำลังกด) */
  } catch (x) { try { console.warn("RG773", x); } catch (_) {} }
}
function RC773(e, o) {   /* V.776 : กรอบสีขาวเดียว = แถวค้นหา → หัวรายงาน + จำนวน | EXPORT EXCEL → ตาราง · ไม่มี Breadcrumb · เปิดหน้า = ไม่ดึงข้อมูล */
  DC758(); CS775(); CS776();
  let fld = (lb, html) => `<label class="r4-f"><span>${lb}</span>${html}</label>`;
  e.innerHTML = `
    <div class="r4-card r4-filter rc776" id="rc776">
      <div class="r4-fg">
      ${fld("ค้นหาทั่วไป", `<input class="inp d758-q" type="search" data-r773="q" placeholder="Invoice No. / ลูกค้า / JOB / Customer Job No." title="ค้นหา Invoice No. / ลูกค้า / JOB / Customer Job No." autocomplete="off">`)}
      ${fld("Billing Note No.", `<input class="inp" type="search" data-r773="billing_no" placeholder="พิมพ์เลข Billing Note No. (เต็มหรือบางส่วน)" title="Billing Note No." autocomplete="off">`)}
      ${fld("บริษัท Invoice", `<select class="sel" data-r773="company_invoice_id" title="บริษัท Invoice"><option value="">ทั้งหมด</option></select>`)}
      ${fld("ลูกค้า", `<select class="sel" data-r773="customer_id" title="ลูกค้า"><option value="">ทั้งหมด</option></select>`)}
      ${fld("วันที่เริ่มต้น", `<input class="inp" type="date" data-r773="from" title="วันที่ใบวางบิล (Billing Note Date) เริ่มต้น">`)}
      ${fld("วันที่สิ้นสุด", `<input class="inp" type="date" data-r773="to" title="วันที่ใบวางบิล (Billing Note Date) สิ้นสุด">`)}
      <div class="r4-fb">
        <button type="button" class="btn btn-o" id="rc773-clear">⟲ ล้างตัวกรอง</button>
        <button type="button" class="btn btn-p" id="rc773-go">แสดงรายงาน</button>
      </div>
      </div>
      <p class="rpt2-status rc776-st" id="rc773-status"></p>
      <div class="rpt2-res-h rc776-h">
        <div class="r4-rt"><span class="r4-i">${R4IC.list}</span><b>${y(o.no + " " + o.title)}</b><span class="rpt2-res-t" id="rc773-res-t" hidden></span></div>
        <div class="r4-act"><button type="button" class="btn btn-o btn-sm" id="rc773-xls" disabled><span class="r4-i">${R4IC.xls}</span>EXPORT EXCEL</button></div>
      </div>
      <div id="rc773-res" hidden>
        <div class="d758-wrap"><table class="d758-tbl rc775-tbl">
          <colgroup>${W773.map((w) => `<col style="width:${Math.round(w * 8 + 12)}px">`).join("")}</colgroup>
          <thead><tr>${C773.map((c) => `<th>${y(c[0])}</th>`).join("")}</tr></thead>
          <tbody id="rc773-tb"></tbody></table></div>
        <div id="rc773-pgn"></div>
      </div>
    </div>`;
  RS773.seq++; RS773.on = !1; RS773.rows = []; RS773.page = 1;   /* เข้าเมนู / Refresh = เริ่มใหม่ ไม่ใช้ผลเดิม */
  e.querySelector("#rc773-go").onclick = () => LD773(e);
  e.querySelector("#rc773-xls").onclick = () => XB773(e);
  e.querySelector("#rc773-clear").onclick = () => {   /* ล้าง = ช่องค่าเริ่มต้น · ซ่อนตาราง / จำนวน · ปิด Export · ไม่ดึงข้อมูล · ทิ้งผลที่กำลังโหลด */
    e.querySelectorAll("[data-r773]").forEach((el) => { el.tagName === "SELECT" ? (el.selectedIndex = 0) : (el.value = ""); });
    RS773.seq++; RS773.on = !1; RS773.rows = []; RS773.page = 1; R773(e);
    let b = e.querySelector("#rc773-go"); b.disabled = !1; b.textContent = "แสดงรายงาน"; e.querySelector("#rc773-status").textContent = "";
    e.__u773 && e.__u773();
  };
  RG773(e);
  R773(e);
  OP773(e);
}

/* ═══ V.775 · REPORT → 2.3 : ซ่อนกล่องส่วนหัว · ตัวกรองวันที่ใบวางบิล (Billing Note Date · RUN-775 billing_note_dates) · ไม่แสดงแถบยอดรวม · เส้นขอบครบทุกช่อง (จอ + Excel)
   วันที่เริ่มต้น / สิ้นสุด : รวมวันทั้งสองฝั่ง · ว่าง = ไม่จำกัด · เริ่ม > สิ้นสุด = แจ้งเตือน ไม่ค้นหา / ไม่ส่งออก · ใช้ร่วมกับตัวกรองเดิมทั้งหมด · Excel = แถวชุดเดียวกับจอ (ทุกหน้า) ═══ */
var BM775 = "วันที่เริ่มต้นต้องไม่มากกว่าวันที่สิ้นสุด";
function BD775(f) { return !!(f && f.from && f.to && f.from > f.to); }
function CS775() {
  try {
    if (document.getElementById("rc775-css")) return;
    let st = document.createElement("style"); st.id = "rc775-css"; let T = ".d758-tbl.rc775-tbl", C = "#94A3B8";
    st.textContent = T + " th," + T + " td{border:0!important;border-right:1px solid " + C + "!important;border-bottom:1px solid " + C + "!important}"
      + T + " tr>th:first-child," + T + " tr>td:first-child{border-left:1px solid " + C + "!important}" + T + " thead th{border-top:1px solid " + C + "!important}";
    document.head.appendChild(st);
  } catch (x) {}
}

/* ═══ V.776 · REPORT → 2.3 : Layout กรอบเดียว (ค้นหา → หัวรายงาน | EXPORT → ตาราง) · ไม่มี Breadcrumb · เปิดหน้า / ล้าง / เข้าเมนูใหม่ = ไม่มีข้อมูล ต้องกดแสดงรายงาน (เงื่อนไข ≥ 1 ช่อง)
   ข้อมูล / คอลัมน์ / ยอดเงิน / Excel / สิทธิ์ เดิม · รายงานอื่นไม่ผ่านโค้ดนี้ ═══ */
var NC776 = "กรุณากำหนดเงื่อนไขค้นหาอย่างน้อย 1 ช่อง";
function CS776() {
  try {
    if (document.getElementById("rc776-css")) return;
    let st = document.createElement("style"); st.id = "rc776-css"; let T = ".r4-card.r4-filter.rc776";
    st.textContent = T + " .rc776-st{margin:8px 0 0;font-size:13px;color:#b45309}" + T + " .rc776-st:empty{display:none}"
      + T + " .rc776-h{margin:12px 0 8px;padding:12px 0 0!important;border-top:1px solid #e5eaf2}"
      + T + " .rc776-h .r4-act{margin-left:auto}" + T + " #rc773-res-t[hidden]{display:none!important}"   /* V.777 : จำนวนที่ซ่อนอยู่ไม่แสดงเป็นป้ายว่าง */
      + T + " .d758-wrap{border:0;border-radius:0}"
      + T + " #rc773-pgn:not(:empty){margin-top:8px}";
    document.head.appendChild(st);
  } catch (x) {}
}

/* ═══ V.777 · REPORT → DOCUMENT → 1.1 Report Service (ชื่อเดิม รายการยังไม่ปิดงาน) : เงื่อนไข / ตัวกรอง / ข้อมูล (W → njacc_export_charges · สิทธิ์ export เดิม) ไม่เปลี่ยน
   หน้าจอ : กรอบสีขาวเดียว (หัวข้อ → ช่องค้นหา → จำนวน | EXPORT → ตาราง) · ไม่มี Breadcrumb · ไม่มีกล่อง KPI (กรอบซ้อน)
   เปิดหน้า / ล้างตัวกรอง / เข้าเมนูใหม่ / Refresh = ไม่ดึงข้อมูล · แสดงรายงาน = ต้องมีเงื่อนไข ≥ 1 ช่อง · แก้ตัวกรองหลังค้นหา = ซ่อนผล + ปิด Export จนกดใหม่ · ผลที่ค้างโหลด = ทิ้ง
   EXPORT EXCEL = ฟังก์ชันเดียวกับ DOCUMENT → SERVICE (SNB777 · chunk-FHYZBT2Q) จากแถวผลค้นหาปัจจุบันทั้งหมด (ทุกหน้า · ลำดับเดียวกับตาราง) ═══ */
var RJ777S = { seq: 0, on: !1 };
var NC777 = "กรุณากำหนดเงื่อนไขค้นหาอย่างน้อย 1 ช่อง", NF777 = "ไม่พบข้อมูลตามเงื่อนไขที่ค้นหา";
function CS777() {
  try {
    if (document.getElementById("rj777-css")) return;
    let st = document.createElement("style"); st.id = "rj777-css"; let T = ".r4-card.rj777";
    st.textContent = T + "{padding:14px 18px 16px}"
      + T + " .rj777-h{padding:0 0 10px;margin:0;border:0;box-shadow:none;background:none}" + T + " .rj777-h p.rpt2-note{display:none!important}"   /* V.779 : ไม่แสดงคำอธิบายใต้ชื่อ 1.1 */
      + T + " .rj777-f{padding:0;margin:0;border:0;box-shadow:none;background:none;overflow:visible}"
      + T + " #rpt2-status{margin:8px 0 0;font-size:13px;color:#b45309}" + T + " #rpt2-status:empty{display:none}"
      + T + " .rj777-rh{margin:12px 0 8px;padding:12px 0 0;border-top:1px solid #e5eaf2}"
      + T + " .rj777-rh .r4-rt>.r4-i," + T + " .rj777-rh .r4-rt>b{display:none}"
      + T + " .rj777-rh .r4-act{margin-left:auto}" + T + " #rpt2-res-t[hidden]{display:none!important}"
      + T + " .rj777-r{padding:0;margin:0;border:0;box-shadow:none;background:none}"
      + T + " .rj777-r .tbl-wrap{border:0;border-radius:0;box-shadow:none}"
      + T + " #rpt2-pgn:not(:empty){margin-top:8px}"
      + "#rpt2-kpi.rj777-kpi{display:none!important}";
    document.head.appendChild(st);
  } catch (x) {}
}
function HJ777(e, msg) {   /* ซ่อนผล + ปิด Export · ทิ้งคำขอที่ค้าง */
  RJ777S.seq++; RJ777S.on = !1; c.data = null;
  let rs = e.querySelector("#rpt2-res"), ct = e.querySelector("#rpt2-res-t"), go = e.querySelector("#rpt2-go"), st = e.querySelector("#rpt2-status");
  rs && (rs.hidden = !0); ct && ((ct.textContent = ""), (ct.hidden = !0));
  ["#rpt2-xls", "#rpt2-pdf"].forEach((k) => { let b = e.querySelector(k); b && (b.disabled = !0); });
  let tb = e.querySelector("#rpt2-tb"), tf = e.querySelector("#rpt2-tf"), pg = e.querySelector("#rpt2-pgn"); tb && (tb.innerHTML = ""); tf && (tf.innerHTML = ""); pg && (pg.innerHTML = "");
  go && ((go.disabled = !1), (go.textContent = "แสดงรายงาน"));
  st && (st.textContent = msg || "");
}
async function LJ777(e, o, ev) {
  if (ev && ev.isTrusted === !1) { RJ777S.on && HJ777(e); return; }   /* คลิกอัตโนมัติจาก Dropdown / ป้ายเงื่อนไข = เปลี่ยนตัวกรอง → ต้องกดแสดงรายงานเอง */
  let go = e.querySelector("#rpt2-go"), st = e.querySelector("#rpt2-status"), s = ot(e, o);
  if (s.from && s.to && s.from > s.to) { st.textContent = "วันที่เริ่มต้นต้องไม่มากกว่าวันที่สิ้นสุด"; h("วันที่เริ่มต้นต้องไม่มากกว่าวันที่สิ้นสุด", "err"); return; }
  if (!K780.some((k) => s[k])) { st.textContent = NC777; h(NC777, "err"); return; }   /* V.780 : ตัวกรองใหม่ · "ทั้งหมด" ไม่นับ */
  HJ777(e); let q0 = RJ777S.seq, live = () => q0 === RJ777S.seq && e.isConnected && e.querySelector("#rpt2-go") === go;
  go.disabled = !0; go.textContent = "กำลังดึงข้อมูล…"; st.textContent = "กำลังดึงข้อมูล…";
  try {
    let d = await WJ780(o, s, (a, r) => { if (!live()) throw new Error("__stale777");   /* ล้าง / เปลี่ยนตัวกรอง / ออกจากเมนู = หยุดดึงหน้าที่เหลือ */
      st.textContent = r ? `กำลังดึงข้อมูล ${a.toLocaleString("th-TH")} / ${r.toLocaleString("th-TH")} แถว` : `กำลังดึงข้อมูล ${a.toLocaleString("th-TH")} แถว`; });
    if (!live()) return;
    c.data = d; c.page = 1; RJ777S.on = !0; st.textContent = ""; nt(e, o); FJ777(e);
  } catch (x) { if (!live()) return; st.textContent = ""; C(x, "ดึงรายงานไม่สำเร็จ"); }
  finally { live() && ((go.disabled = !1), (go.textContent = "แสดงรายงาน")); }
}
function FJ777(e) {   /* หลัง nt : จำนวน / ข้อความไม่พบข้อมูล */
  let ct = e.querySelector("#rpt2-res-t"), a = (c.data && c.data.rows) || [];
  ct && (ct.hidden = !RJ777S.on);
  if (RJ777S.on && !a.length) { let tb = e.querySelector("#rpt2-tb"), n = e.querySelectorAll("#rpt2-th th").length || 1; tb && (tb.innerHTML = `<tr><td colspan="${n}" class="center t-3">${NF777}</td></tr>`); }
}
async function XJ777(e, o) {   /* EXPORT EXCEL = SERVICE (DOCUMENT) เดิม จากผลค้นหาปัจจุบัน */
  let b = e.querySelector("#rpt2-xls"), rows = RJ777S.on && c.data && Array.isArray(c.data.rows) ? c.data.rows.slice() : [];
  if (!rows.length) { h("กรุณากดแสดงรายงานก่อน EXPORT EXCEL", "err"); return; }
  await O("rj777-export", async () => {
    let t0 = b.innerHTML; b.disabled = !0; b.textContent = "กำลังสร้างไฟล์…";
    try {
      let s = ot(e, o), gs = [...new Set(rows.map((r) => String((r && r.company_group) || "").trim()).filter(Boolean))], G = s.company_group || (gs.length === 1 ? gs[0] : "ALL");
      let buf = await SNB777(rows, G);
      if (!buf || !buf.byteLength) throw new Error("สร้างไฟล์ Excel ไม่สำเร็จ (ไฟล์ว่าง) — ยกเลิกการส่งออก");
      R4dl(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `REPORT_${o.no}_${o.key}_${F()}.xlsx`);
      h(`ส่งออก Excel ${rows.length.toLocaleString("th-TH")} แถว`, "ok");
    } catch (x) { C(x, "สร้างรายงานไม่สำเร็จ"); }
    finally { b.innerHTML = t0; b.disabled = !(RJ777S.on && c.data && c.data.rows && c.data.rows.length); }
  });
}
function RJ777(e, o) {
  try {
    CS777(); RJ777S.seq++; RJ777S.on = !1;
    let cr = e.querySelector(".r4-crumb"), hd = e.querySelector(".r4-card.r4-head"), fc = e.querySelector(".r4-card.r4-filter"), st = e.querySelector("#rpt2-status"), kp = e.querySelector("#rpt2-kpi"), rs = e.querySelector("#rpt2-res"), rh = rs && rs.querySelector(".rpt2-res-h");
    if (!hd || !fc || !rs || !rh) return;
    cr && cr.remove();
    let card = document.createElement("div"); card.className = "r4-card rj777"; card.style.cssText = hd.style.cssText; hd.parentNode.insertBefore(card, hd);
    hd.classList.remove("r4-card"); hd.classList.add("rj777-h"); card.appendChild(hd);
    let fw = document.createElement("div"); fw.className = "r4-filter rj777-f"; while (fc.firstChild) fw.appendChild(fc.firstChild); card.appendChild(fw); fc.remove();
    st && card.appendChild(st);
    rh.classList.add("rj777-rh"); card.appendChild(rh);
    rs.classList.remove("r4-card"); rs.classList.add("rj777-r"); card.appendChild(rs);
    kp && kp.classList.add("rj777-kpi");
    let xb = e.querySelector("#rpt2-xls"); xb && ((xb.innerHTML = `<span class="r4-i">${R4IC.xls}</span>EXPORT EXCEL`), xb.parentNode.appendChild(xb));   /* EXPORT EXCEL ขวาสุด */
    let go = e.querySelector("#rpt2-go"), cl = e.querySelector("#rpt2-clear");
    go.onclick = (ev) => LJ777(e, o, ev);
    xb && (xb.onclick = () => XJ777(e, o));
    cl && (cl.onclick = () => { e.querySelectorAll("[data-f]").forEach((el) => { if (el.disabled) return; el.tagName === "SELECT" ? (el.selectedIndex = 0) : (el.value = ""); }); HJ777(e); e.__f780 && e.__f780(); });
    fw.addEventListener("change", (ev) => { ev.target && ev.target.matches && ev.target.matches("[data-f]") && (RJ777S.on || go.disabled) && HJ777(e); });
    fw.addEventListener("input", (ev) => { ev.target && ev.target.matches && ev.target.matches("[data-f]") && (RJ777S.on || go.disabled) && HJ777(e); });
    HJ777(e);
  } catch (x) { try { console.warn("RJ777", x); } catch (_) {} }
}

/* ═══ V.778 · REPORT → DOCUMENT → 1.2 ค่าแลกดีโอ : กรอบเดียว · ไม่มี Breadcrumb / กล่องหัว · ค้นหาก่อนแสดง (เงื่อนไข ≥ 1 ช่อง) · แก้ตัวกรอง = ซ่อนผล · ล้าง / เข้าเมนูใหม่ / Refresh = ไม่มีข้อมูล
   ข้อมูล (njacc_report_do757 · ADVANCE ค่าแลก D/O + ค่ามัดจำตู้ ทุกสถานะ · Date = วันที่ JOB) / การค้นหา DF758 / ยอดรวม / คอลัมน์ เดิม · Excel = รูปแบบใหม่ (DX757) ═══ */
var D778 = { seq: 0, on: !1, busy: !1 };
var NC778 = "กรุณากำหนดเงื่อนไขค้นหาอย่างน้อย 1 ช่อง", NF778 = "ไม่พบข้อมูลตามเงื่อนไขที่ค้นหา";
function HD778(e, msg) {   /* ซ่อนผล + ปิด Export · ทิ้งคำขอที่ค้าง */
  D778.seq++; D778.on = !1; D778.busy = !1; DS757.all = null; DS757.rows = []; DS757.sum = 0; DS757.page = 1;
  let b = e.querySelector("#d757-go"), st = e.querySelector("#d757-status");
  b && ((b.disabled = !1), (b.textContent = "แสดงรายงาน")); st && (st.textContent = msg || "");
  DR757(e);
}
function CS778() {
  try {
    if (document.getElementById("d778-css")) return;
    let st = document.createElement("style"); st.id = "d778-css"; let T = ".r4-card.r4-filter.d778";
    st.textContent = T + " .d778-st{margin:8px 0 0;font-size:13px;color:#b45309}" + T + " .d778-st:empty{display:none}"
      + T + " .d778-h{margin:12px 0 8px;padding:12px 0 0!important;border-top:1px solid #e5eaf2}"
      + T + " .d778-h .r4-act{margin-left:auto}" + T + " #d757-res-t[hidden]{display:none!important}"
      + T + " .d758-wrap{border:0;border-radius:0}" + T + " #d757-pgn:not(:empty){margin-top:8px}"
      + T + " .r4-fg>.d779-t{flex:0 0 auto;display:flex;align-items:center;gap:8px;height:40px;padding-right:6px;white-space:nowrap}"
      + T + " .d779-t .r4-i{width:22px;height:22px;color:#1d4ed8;display:inline-flex}" + T + " .d779-t b{font-size:16px;color:#0f172a;font-weight:700}"
      + T + " .d778-h{min-height:36px}";   /* V.779 : ชื่อ 1.2 ต้นแถวค้นหา */
    document.head.appendChild(st);
  } catch (x) {}
}

/* ═══ V.780 · REPORT → DOCUMENT → 1.1 Report Service : ตัวกรองใหม่ — บริษัท (Company Invoice) · ลูกค้า · สมาชิก (ตามแผนก) · โหมด (data_type) · ประเภท (job_category) · สถานะ INVOICE (ทั้งหมด / POST / ไม่ POST = document_status ของ JOB · แถบ รอ POST / POST แล้ว เดิมของ DOCUMENT) · วันที่
   ตัวเลือกทุกช่อง = ค่าจาก JOB จริงในขอบเขตรายงาน 1.1 (RUN-780 njacc_report_sv780_options · ชุดเดียวกับข้อมูลรายงาน · สิทธิ์เดิม) · ไม่มี "สถานะชำระ"
   ค้นหา = njacc_export_charges เดิม (queue document · สิทธิ์ export เดิม) + ตัวกรองที่ระบบรองรับอยู่แล้ว (company_ids / customer_ids / created_by / data_type / job_category / doc_state / from / to) — AND ทุกช่อง ═══ */
var K780 = ["company_ids", "customer_id", "created_by", "data_type", "job_category", "doc_state", "from", "to"];
function CAT780(v) {   /* = CAT512 (DOCUMENT → SERVICE "ประเภท") : แสดงชื่อเดียวกับหน้า DOCUMENT · ค่าที่ค้นหา = ค่าในฐานข้อมูลเดิม */
  let m = { "HALF (คีย์ลูกค้า)": "HALF (คีย์โปรแกรมลูกค้า)", "HALF (คีย์NJ)": "HALF (คีย์โปรแกรมNJ)", "FULL (คีย์ลูกค้า+ปล่อย)": "FULL (คีย์โปรแกรมลูกค้า+ปล่อย)", "FULL (คีย์NJ+ปล่อย)": "FULL (คีย์โปรแกรมNJ+ปล่อย)", "COUNTER (คีย์)": "COUNTER (คีย์โปรแกรม)", "COUNTER (คีย์+ปล่อย)": "COUNTER (คีย์โปรแกรม+ปล่อย)" };
  return v && Object.prototype.hasOwnProperty.call(m, v) ? m[v] : v;
}
function FJ780(e, o) {
  try {
    let fg = e.querySelector(".r4-filter .r4-fg"), fb = fg && fg.querySelector(":scope > .r4-fb"); if (!fg || !fb) return;
    let fld = (lb, html) => `<label class="r4-f"><span>${lb}</span>${html}</label>`;
    [...fg.querySelectorAll(":scope > label.r4-f")].forEach((x) => x.remove());
    fb.insertAdjacentHTML("beforebegin",
      fld("บริษัท", `<select class="sel" data-f="company_ids" title="บริษัท"><option value="">ทุกบริษัท</option></select>`)
      + fld("ลูกค้า", `<select class="sel" data-f="customer_id" title="ลูกค้า"><option value="">ลูกค้าทั้งหมด</option></select>`)
      + fld("สมาชิก", `<select class="sel" data-f="created_by" title="สมาชิก"><option value="">สมาชิกทั้งหมด</option></select>`)
      + fld("โหมด", `<select class="sel" data-f="data_type" title="โหมด"><option value="">ทั้งหมด</option></select>`)
      + fld("ประเภท", `<select class="sel" data-f="job_category" title="ประเภท"><option value="">ทุกประเภท</option></select>`)
      + fld("สถานะ INVOICE", `<select class="sel" data-f="doc_state" title="สถานะ INVOICE"><option value="">ทั้งหมด</option><option value="posted">POST</option><option value="wait">ไม่ POST</option></select>`)
      + fld("วันที่เริ่มต้น", `<input class="inp" type="date" data-f="from" title="วันที่เริ่มต้น">`)
      + fld("วันที่สิ้นสุด", `<input class="inp" type="date" data-f="to" title="วันที่สิ้นสุด">`));
    let go1053 = () => { fg.removeEventListener("pointerdown", go1053, !0); fg.removeEventListener("focusin", go1053, !0); OJ780(e).then(() => { try { fg.querySelectorAll("select").forEach((s) => { let a = s.__u762; a && (a.sync(), a.w.classList.contains("open") && (a.close(), a.open())); }); } catch (_) {} }, () => {}); };   /* V.1053 : ตัวเลือกตัวกรอง 1.1 ดึงเมื่อผู้ใช้เริ่มใช้แถวค้นหา (ไม่ดึงตอนเปิดหน้า) */
    fg.addEventListener("pointerdown", go1053, !0); fg.addEventListener("focusin", go1053, !0);
  } catch (x) { try { console.warn("FJ780", x); } catch (_) {} }
}
async function OJ780(e) {   /* ตัวเลือกจาก JOB จริงในขอบเขตรายงาน 1.1 (ไม่ดึงรายการรายงาน) */
  let Q = (k) => e.querySelector(`select[data-f="${k}"]`), co = Q("company_ids"), cu = Q("customer_id"), me = Q("created_by"), md = Q("data_type"), jc = Q("job_category"), r;
  if (!co || !cu || !me || !md || !jc) return;
  try { r = await RPC757("njacc_report_sv780_options", { p: {} }); }
  catch (x) {
    if (!co.isConnected) return;
    let m = String((x && x.message) || ""), st = e.querySelector("#rpt2-status"), t = /njacc_report_sv780_options/.test(m) ? "ระบบฐานข้อมูลยังไม่พร้อมสำหรับตัวกรองรายงานนี้ (RUN-780)" : /NJACC_REPORT_FORBIDDEN/.test(m) ? "คุณไม่มีสิทธิ์เปิดรายงาน 1.1" : "โหลดตัวเลือกตัวกรองไม่สำเร็จ";
    st && (st.textContent = t); h(t, "err"); return;
  }
  if (!co.isConnected || !r) return;
  let sp = (x) => String(x == null ? "" : x).replace(/\s+/g, " ").trim(), th = (a, b) => a.localeCompare(b, "th");
  let merge = (L) => { let mp = new Map(); (Array.isArray(L) ? L : []).forEach((x) => { let n = sp(x && x.name); if (!x || !x.id || !n) return; let k = n.toUpperCase(); mp.has(k) ? mp.get(k).ids.push(String(x.id)) : mp.set(k, { n, ids: [String(x.id)], cos: [] }); (x.company_ids || []).forEach((c) => mp.get(k).cos.push(String(c))); }); return [...mp.values()].sort((a, b) => th(a.n, b.n)); };   /* ชื่อซ้ำ = รายการเดียว */
  let opt = (v, t, ti) => `<option value="${y(v)}"${ti ? ` title="${y(ti)}"` : ""}>${y(t)}</option>`;
  let put = (sel, f0, html) => { let v = sel.value; sel.innerHTML = f0 + html; sel.value = [...sel.options].some((op) => op.value === v) ? v : ""; };
  let CO = merge(r.companies), CU = merge(r.customers);
  put(co, '<option value="">ทุกบริษัท</option>', CO.map((x) => opt(x.ids.join(","), x.n)).join(""));
  let fillCu = () => { let ids = String(co.value || "").split(",").filter(Boolean), L = ids.length ? CU.filter((x) => x.cos.some((c) => ids.includes(c))) : CU;
    put(cu, '<option value="">ลูกค้าทั้งหมด</option>', L.map((x) => opt(x.ids.join(","), x.n)).join("")); };   /* เลือกบริษัท = ลูกค้าที่มี JOB กับบริษัทนั้น */
  fillCu(); e.__f780 = fillCu; co.addEventListener("change", fillCu);
  let G = new Map(); (Array.isArray(r.members) ? r.members : []).forEach((x) => { if (!x || !x.id || !sp(x.name)) return; let d = sp(x.department_name) || "ไม่ระบุแผนก"; G.has(d) || G.set(d, new Map()); G.get(d).has(String(x.id)) || G.get(d).set(String(x.id), x); });
  put(me, '<option value="">สมาชิกทั้งหมด</option>', [...G.keys()].sort((a, b) => (a === "ไม่ระบุแผนก") - (b === "ไม่ระบุแผนก") || th(a, b)).map((d) => `<optgroup label="${y(d)}">` + [...G.get(d).values()].sort((a, b) => th(sp(a.name), sp(b.name))).map((x) => opt(x.id, sp(x.name) + (sp(x.nickname) ? ` (${sp(x.nickname)})` : ""), sp(x.nickname))).join("") + "</optgroup>").join(""));
  let uniq = (L) => [...new Set((Array.isArray(L) ? L : []).map(sp).filter(Boolean))];
  put(md, '<option value="">ทั้งหมด</option>', uniq(r.modes).sort(th).map((x) => opt(x, x)).join(""));
  put(jc, '<option value="">ทุกประเภท</option>', uniq(r.categories).map((x) => [x, CAT780(x) || x]).sort((a, b) => th(a[1], b[1])).map(([v, t]) => opt(v, t)).join(""));
}
async function WJ780(o, s, cb) {   /* = W เดิม (SERVICE / ADVANCE × กลุ่มบริษัท ที่มีสิทธิ์ export · queue document · ทีละหน้า) + ตัวกรอง 1.1 ใหม่ */
  let sp = (v) => String(v || "").split(",").filter(Boolean), F0 = { from: s.from || null, to: s.to || null };
  sp(s.company_ids).length && (F0.company_ids = sp(s.company_ids)); sp(s.customer_id).length && (F0.customer_ids = sp(s.customer_id));
  s.created_by && (F0.created_by = s.created_by); s.data_type && (F0.data_type = s.data_type); s.job_category && (F0.job_category = s.job_category); s.doc_state && (F0.doc_state = s.doc_state);
  let rows = [], n = 0;
  for (let ch of P.map((x) => x.key)) for (let g of S.map((x) => x.key)) {
    if (!M("export", ch, g)) continue; n += 1;
    for (let pg = 1; ; pg++) {
      let u = await H({ charge: ch, group: g, queue: o.queue, filters: F0, exportPage: pg, exportSize: 1000 });
      if (u && u.truncated) throw new Error(`ข้อมูลเกิน ${(u.hard_limit || 1e5).toLocaleString("th-TH")} รายการ — กรุณาแคบช่วงวันที่`);
      rows.push(...((u && u.rows) || [])); cb(rows.length);
      if (!u || !u.has_more) break;
      if (pg >= 200) throw new Error("ข้อมูลมากเกินไป — กรุณาแคบตัวกรองหรือช่วงวันที่");
    }
  }
  if (!n) throw new Error("คุณไม่มีสิทธิ์ส่งออกข้อมูลของประเภท/บริษัทที่เลือก");
  c.snap504 = JSON.stringify(s);
  return { rows, kpi: null, cols: f, money: ut, src: "job" };
}

/* ═══ V.793 · REPORT → DOCUMENT → 1.2 ค่าแลกดีโอ : ชื่อรายงานเหนือ "ค้นหาทั่วไป" (กล่องเดียวกัน) · ปุ่ม "Excel เบิก" ข้าง EXPORT EXCEL
   ข้อมูล = ผลรายงานที่ค้นหาล่าสุด (DS757.rows · ทุกหน้า · เงื่อนไขเดียวกับตาราง) → 1 แถวต่อ 1 JOB (ผูกด้วย job_id จริง)
   Job No. = njacc_jobs.job_no · Date = วันที่ JOB ของรายงาน · Company Invoice / House B/L No. / ประเภท = ค่าที่รายงานแสดง (ประเภทหลายรายการในงานเดียว = รวมไม่ซ้ำ)
   ยอดรวมเก็บลูกค้า = DOCUMENT — ADVANCE → เบิกเงินสำรองจ่าย (njacc_report_do793_collect · RUN-793 · สิทธิ์ / ขอบเขตเดียวกับรายงาน) · ไม่พบ = "-" (ไม่ใช้ 0)
   ก่อนค้นหา / ไม่มีผล / ล้างตัวกรอง / แก้ตัวกรอง = ปิดปุ่ม (ตาม EXPORT EXCEL เดิม) · EXPORT EXCEL เดิมไม่เปลี่ยน ═══ */
function XS793(e, dis) { let b = e && e.querySelector("#d793-xls"); b && !b.__busy && (b.disabled = !!dis); }
function CS793() {
  try {
    if (document.getElementById("d793-css")) return;
    let st = document.createElement("style"); st.id = "d793-css"; let T = ".r4-card.r4-filter.d778";
    st.textContent = T + ">.d779-t{display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:0 0 10px;border-bottom:1px solid #e5eaf2;white-space:nowrap;min-width:0}"
      + T + ">.d779-t b{overflow:hidden;text-overflow:ellipsis}"
      + T + " .d778-h .r4-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}"
      + ".d794-g{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}.d794-dt{display:inline-flex;align-items:center;gap:6px;margin:0;font-size:12px;font-weight:700;color:#334155;white-space:nowrap}"
      + ".d794-dt .inp{height:32px;padding:4px 8px;font-size:13px;width:auto;min-width:0}.d794-dt .inp:invalid{border-color:#dc2626}"
      + ".btn.d793-xls{background:#16a34a!important;border:1px solid #16a34a!important;color:#fff!important;font-weight:700;white-space:nowrap}"
      + ".btn.d793-xls:hover:not(:disabled){background:#15803d!important;border-color:#15803d!important}.btn.d793-xls:disabled{opacity:.55;cursor:not-allowed}";
    document.head.appendChild(st);
  } catch (x) {}
}
function GJ793(rows) {   /* 1 แถวต่อ JOB (ลำดับเดียวกับรายงาน) */
  let m = new Map(), t = (v) => String(v == null ? "" : v).trim();
  rows.forEach((r, i) => {
    let k = r && r.job_id ? String(r.job_id) : "row:" + i, j = m.get(k);
    if (!j) { j = { job_id: r && r.job_id || null, job_no: t(r.job_no), date: t(r.date), company: t(r.company_invoice), hbl: t(r.house_bl_no), types: [], collect: null }; m.set(k, j); }
    let p = t(r.payment_type); p && !j.types.includes(p) && j.types.push(p);
    !j.company && t(r.company_invoice) && (j.company = t(r.company_invoice)); !j.hbl && t(r.house_bl_no) && (j.hbl = t(r.house_bl_no));
  });
  return [...m.values()];
}
function DE793(err) {
  let m = String((err && err.message) || "");
  if (/njacc_report_do793_collect|PGRST202|schema cache/i.test(m)) return new Error("ระบบฐานข้อมูลยังไม่พร้อมสำหรับ Excel เบิก (RUN-793)");
  return DE757(err);
}
function SUB793(q) {
  let d = (s) => { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; };
  let a = d(q && q.from), b = d(q && q.to);
  return "1.2 ค่าแลกดีโอ • " + (a && b ? "วันที่ JOB " + a + " – " + b : a ? "วันที่ JOB ตั้งแต่ " + a : b ? "วันที่ JOB ถึง " + b : "ข้อมูลตามเงื่อนไขค้นหา");
}
async function XW793(jobs, q, dW) {   /* V.794 : 8 คอลัมน์ item | วันที่ตั้งเบิก | Job No. | Date | Company Invoice | House B/L No. | ประเภท | ยอดรวมเก็บลูกค้า · หัวรายงาน A:H · แถว 2 = วันที่ตั้งเบิก (ค่าเดียวกับทุกแถว) · Date = วันที่ JOB เดิม */
  let X = await XJ504(), wb = new X.Workbook(), n = jobs.length, H = ["item", "วันที่ตั้งเบิก", "Job No.", "Date", "Company Invoice", "House B/L No.", "ประเภท", "ยอดรวมเก็บลูกค้า"], NC = H.length, CL = "H";
  let r0 = 3, r1 = r0 + 1, rN = r0 + n, rT = rN + 1, rNote = rT + 1;
  let ws = wb.addWorksheet("Excel เบิก", { views: [{ state: "frozen", xSplit: 0, ySplit: r0, topLeftCell: "A" + r1, activeCell: "A" + r1, showGridLines: !1 }],
    pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: !0, fitToWidth: 1, fitToHeight: 0, horizontalCentered: !0, margins: { left: 0.3, right: 0.3, top: 0.45, bottom: 0.45, header: 0.2, footer: 0.2 }, printTitlesRow: "3:3" } });
  wb.creator = "NJL Logistic"; wb.created = new Date();
  let AF = "Arial", NAVY = "FF1F3864", WH = "FFFFFFFF", ALT = "FFDDEBF7", SUBF = "FFCFE2F3", fill = (c) => ({ type: "pattern", pattern: "solid", fgColor: { argb: c } });
  let TH = { style: "thin", color: { argb: "FF8EA9DB" } }, MD = { style: "medium", color: { argb: "FF1F3864" } };
  let AL = ["center", "center", "center", "center", "left", "left", "center", "right"];
  let ymd = (s) => { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? { d: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])), t: m[3] + "/" + m[2] + "/" + m[1] } : null; };
  let W0 = ymd(dW);
  /* แถว 1 : ชื่อรายงาน · แถว 2 : วันที่ตั้งเบิก (A:H) */
  ws.mergeCells(1, 1, 1, NC); ws.mergeCells(2, 1, 2, NC);
  let c1 = ws.getCell(1, 1); c1.value = "รายงานเบิกเงินสำรองจ่าย"; c1.font = { name: AF, size: 18, bold: !0, color: { argb: WH } }; c1.fill = fill(NAVY); c1.alignment = { horizontal: "center", vertical: "middle" };
  let c2 = ws.getCell(2, 1); c2.value = "วันที่ตั้งเบิก : " + (W0 ? W0.t : "-"); c2.font = { name: AF, size: 12, bold: !0, color: { argb: NAVY } }; c2.fill = fill(SUBF); c2.alignment = { horizontal: "center", vertical: "middle" };
  let sb = (o, k) => (k === 1 && (o.left = MD), k === NC && (o.right = MD), o);
  for (let k = 1; k <= NC; k++) { ws.getCell(1, k).border = sb({ top: MD }, k); ws.getCell(2, k).border = sb({}, k); }
  ws.getRow(1).height = 34; ws.getRow(2).height = 24;
  /* หัวตาราง (บรรทัดเดียว) */
  H.forEach((t, k) => { let c = ws.getCell(r0, k + 1); c.value = t; c.font = { name: AF, size: 8, bold: !0, color: { argb: WH } }; c.fill = fill(NAVY);
    c.alignment = { horizontal: "center", vertical: "middle", wrapText: !1 }; c.border = { top: MD, bottom: MD, left: k === 0 ? MD : TH, right: k === NC - 1 ? MD : TH }; });
  ws.getRow(r0).height = 20;
  /* ข้อมูล */
  jobs.forEach((j, i) => {
    let r = r1 + i, J = ymd(j.date);
    let v = [i + 1, W0 ? W0.d : "-", j.job_no || "-", J ? J.d : "-", j.company || "-", j.hbl || "-", j.types.length ? j.types.join(", ") : "-", j.collect == null ? "-" : j.collect];
    v.forEach((x, k) => {
      let c = ws.getCell(r, k + 1); c.value = x;
      c.font = { name: AF, size: 8, color: { argb: "FF0F172A" } }; i % 2 === 0 && (c.fill = fill(ALT));
      c.alignment = { horizontal: x === "-" ? (k === NC - 1 ? "right" : "center") : AL[k], vertical: "middle", wrapText: !1 };
      c.border = { top: TH, bottom: TH, left: k === 0 ? MD : TH, right: k === NC - 1 ? MD : TH };
      (k === 1 || k === 3) && x instanceof Date && (c.numFmt = "dd/mm/yyyy"); k === NC - 1 && typeof x === "number" && (c.numFmt = "#,##0.00"); k === 0 && (c.numFmt = "0");
    });
    ws.getRow(r).height = 16;
  });
  /* รวม (A:G + SUM คอลัมน์ H) */
  ws.mergeCells(rT, 1, rT, NC - 1);
  let ct = ws.getCell(rT, 1); ct.value = "รวม"; ct.font = { name: AF, size: 10, bold: !0, color: { argb: WH } }; ct.alignment = { horizontal: "center", vertical: "middle" };
  let sum = Math.round(jobs.reduce((s, j) => s + (j.collect == null ? 0 : Number(j.collect) * 100), 0)) / 100;
  let cs = ws.getCell(rT, NC); cs.value = n ? { formula: `SUM(${CL}${r1}:${CL}${rN})`, result: sum } : 0; cs.numFmt = "#,##0.00"; cs.font = { name: AF, size: 10, bold: !0, color: { argb: WH } }; cs.alignment = { horizontal: "right", vertical: "middle" };
  for (let k = 1; k <= NC; k++) { let c = ws.getCell(rT, k); c.fill = fill(NAVY); c.border = { top: MD, bottom: MD, left: k === 1 ? MD : TH, right: k === NC ? MD : TH }; }
  ws.getRow(rT).height = 22;
  /* หมายเหตุ */
  ws.mergeCells(rNote, 1, rNote, NC);
  let cn = ws.getCell(rNote, 1); cn.value = "ยอดรวมเก็บลูกค้า อ้างอิง DOCUMENT — ADVANCE"; cn.font = { name: AF, size: 8, color: { argb: "FF1F2937" } }; cn.alignment = { horizontal: "left", vertical: "middle" };
  ws.getRow(rNote).height = 18;
  /* ความกว้าง : ครบ 8 คอลัมน์ · เห็นเลขงาน / ข้อมูลครบ */
  let len = (s) => [...String(s == null ? "" : s)].reduce((a, ch) => a + (/[ัิ-ฺ็-๎]/.test(ch) ? 0 : 1), 0);
  let W = H.map((t, k) => Math.max(len(t) + 2, ...jobs.map((j, i) => len([i + 1, "00/00/0000", j.job_no || "-", "00/00/0000", j.company || "-", j.hbl || "-", j.types.join(", ") || "-", j.collect == null ? "-" : Number(j.collect).toLocaleString("en-US", { minimumFractionDigits: 2 })][k]) + 2)));
  W[0] = Math.max(W[0], 6); W[1] = Math.max(W[1], 13); W[3] = Math.max(W[3], 12); W[NC - 1] = Math.max(W[NC - 1], 16);
  ws.columns = W.map((w) => ({ width: Math.min(60, w) }));
  return wb.xlsx.writeBuffer();
}
async function XB793(e) {   /* ส่งออก = ผลค้นหาล่าสุดทั้งหมด (ทุกหน้า) */
  let b = e.querySelector("#d793-xls"), st = e.querySelector("#d757-status");
  if (!D778.on || !(DS757.rows && DS757.rows.length)) { h("กรุณากดแสดงรายงานก่อน Excel เบิก", "err"); return; }
  let di = e.querySelector("#d794-date"), dW = di && /^\d{4}-\d{2}-\d{2}$/.test(di.value || "") ? di.value : "";
  if (!dW) { h("กรุณาเลือกวันที่ตั้งเบิกก่อน Excel เบิก", "err"); di && di.focus(); return; }
  let rows = DS757.rows.slice(), q = DQ757(e), s0 = D778.seq;
  await O("d793-export", async () => {
    let t0 = b.innerHTML; b.__busy = 1; b.disabled = !0; b.textContent = "กำลังสร้างไฟล์…";
    try {
      let jobs = GJ793(rows), ids = jobs.map((j) => j.job_id).filter(Boolean), m = new Map();
      for (let i = 0; i < ids.length; i += 1000) {
        let r; try { r = await RPC757("njacc_report_do793_collect", { p_jobs: ids.slice(i, i + 1000) }); } catch (x) { throw DE793(x); }
        ((r && r.rows) || []).forEach((x) => m.set(String(x.job_id), x));
      }
      if (s0 !== D778.seq) { h("เงื่อนไขค้นหาเปลี่ยน — กรุณากดแสดงรายงานใหม่", "err"); return; }
      jobs.forEach((j) => { let x = j.job_id && m.get(String(j.job_id)), v = x && x.collect; j.collect = v != null && v !== "" && isFinite(Number(v)) ? Math.round(Number(v) * 100) / 100 : null; });
      let buf = await XW793(jobs, q, dW), dt = new Date(), p2 = (x) => String(x).padStart(2, "0");
      R4dl(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), `Excel_เบิก_${dt.getFullYear()}${p2(dt.getMonth() + 1)}${p2(dt.getDate())}.xlsx`);
      h(`ส่งออก Excel เบิก ${jobs.length.toLocaleString("th-TH")} JOB`, "ok");
    } catch (a) { st && (st.textContent = ""); C(a, "สร้าง Excel เบิกไม่สำเร็จ"); }
    finally { b.__busy = 0; b.innerHTML = t0; XS793(e, !(D778.on && DS757.rows && DS757.rows.length)); }
  });
}
function TD794() { let d = new Date(), p = (x) => String(x).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }   /* V.794 : วันที่ตั้งเบิกเริ่มต้น = วันนี้ (เวลาเครื่องผู้ใช้) */
