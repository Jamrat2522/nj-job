import{e as k}from"./chunk-NQOCXXA2.js";import{m as RPC956}from"./chunk-SGWIBJH6.js";var h=200,j=500;function g(s){let l=s;if(typeof l=="string")try{l=JSON.parse(l)}catch{l=[]}return Array.isArray(l)?l.filter(c=>c&&typeof c=="object").map(c=>({text:String(c.text==null?"":c.text).slice(0,j),done:c.done===!0})).slice(0,h):[]}var S=s=>`<div class="jm-cl-row">
    <input type="checkbox" class="jm-cl-done" aria-label="\u0E17\u0E33\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27"${s.done?" checked":""}>
    <input class="inp jm-cl-txt${s.done?" is-done":""}" maxlength="${j}" placeholder="\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A" value="${k(s.text)}">
    <button type="button" class="jm-cl-del" title="\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23" aria-label="\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23">\u2715</button>
  </div>`;function v(s,l,{p:c="nj-"}={}){let o=s.querySelector(".jm-auto .jm-auto-cb"),y=o&&o.closest(".jm-auto");if(!o||!y||s.querySelector("#"+c+"cl"))return null;let a=document.createElement("label");a.className="jm-cb",a.innerHTML=`<input type="checkbox" id="${c}cl"${l&&l.checklist_enabled?" checked":""}><span>Check list</span>`;let f=o.querySelector("#"+c+"n0409"),u=f?f.closest("label"):null;u&&u.parentNode===o?u.after(a):o.appendChild(a);let i=a.querySelector("input");if(c==="nj-")return{value:()=>({checklist_enabled:!!i.checked})};let r=document.createElement("div");r.className="jm-cl",r.id=c+"cl-box",r.setAttribute("data-enter-skip",""),r.innerHTML=`<div class="jm-cl-h"><span class="jm-cl-title">Check list</span>
      <span class="jm-cl-count"></span></div>
    <div class="jm-cl-list"></div>
    <button type="button" class="btn btn-sm btn-o jm-cl-add">\uFF0B \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23</button>`,y.after(r);let n=r.querySelector(".jm-cl-list");n.innerHTML=g(l&&l.checklist_items).map(S).join("");let d=()=>{let e=[...n.querySelectorAll(".jm-cl-row")],t=e.filter(b=>b.querySelector(".jm-cl-done").checked).length;r.querySelector(".jm-cl-count").textContent=e.length?`\u0E40\u0E2A\u0E23\u0E47\u0E08 ${t}/${e.length}`:"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"},p=()=>{r.hidden=!i.checked},m=(e=!0)=>{if(!(n.querySelectorAll(".jm-cl-row").length>=h)&&(n.insertAdjacentHTML("beforeend",S({text:"",done:!1})),d(),e))try{n.lastElementChild.querySelector(".jm-cl-txt").focus()}catch{}};return i.addEventListener("change",()=>{p(),i.checked&&!n.querySelector(".jm-cl-row")&&m()}),r.querySelector(".jm-cl-add").addEventListener("click",()=>m()),n.addEventListener("click",e=>{let t=e.target.closest(".jm-cl-del");t&&(t.closest(".jm-cl-row").remove(),d())}),n.addEventListener("change",e=>{if(!e.target.classList.contains("jm-cl-done"))return;e.target.closest(".jm-cl-row").querySelector(".jm-cl-txt").classList.toggle("is-done",e.target.checked),d()}),n.addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target.classList.contains("jm-cl-txt"))return;e.preventDefault();let t=e.target.closest(".jm-cl-row");if(t===n.lastElementChild)m();else try{t.nextElementSibling.querySelector(".jm-cl-txt").focus()}catch{}}),p(),d(),{value(){let e=[...n.querySelectorAll(".jm-cl-row")].map(t=>({text:t.querySelector(".jm-cl-txt").value.trim().slice(0,j),done:t.querySelector(".jm-cl-done").checked})).filter(t=>t.text).slice(0,h);return{checklist_enabled:!!i.checked,checklist_items:e}}}}
/* \u2550\u2550\u2550 V.956 (RUN-956) : "LCL \u0E23\u0E2D\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08" + \u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48
   DOCUMENT \u2192 SERVICE \u00B7 ACCOUNTING \u2192 SERVICE \u00B7 \u0E27\u0E32\u0E07\u0E15\u0E48\u0E2D\u0E08\u0E32\u0E01 Check list
   \u0E40\u0E01\u0E47\u0E1A\u0E17\u0E35\u0E48 njacc_jobs.lcl_wait_rcp / lcl_wait_rcp_date (\u0E41\u0E22\u0E01\u0E08\u0E32\u0E01 cargo_lcl \u0E40\u0E14\u0E34\u0E21)
   \u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07 = null \u00B7 \u0E44\u0E21\u0E48\u0E15\u0E34\u0E4A\u0E01 = \u0E25\u0E49\u0E32\u0E07\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 \u2550\u2550\u2550 */
function CS956(){try{if(document.getElementById("lcl956-css"))return;let s=document.createElement("style");s.id="lcl956-css";
 s.textContent=".jm-lcl956{display:inline-flex;align-items:center;gap:6px;margin:0 6px 0 2px;white-space:nowrap;font-size:inherit}"
 +".jm-lcl956 .jm-lcl956-i{width:150px;min-width:150px;height:30px;min-height:30px;padding:0 8px;box-sizing:border-box}"
 +".jm-lcl956 .jm-lcl956-i:disabled{background:#F1F5F9;color:#94A3B8}";
 document.head.appendChild(s)}catch(x){}}
function DV956(v){let s=String(v==null?"":v).slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(s)?s:""}
function LC956(root,job,{p:c="nj-"}={}){
  try{
    if(!root||root.querySelector("#"+c+"lclw"))return null;
    let cl=root.querySelector("#"+c+"cl"),aft=cl?cl.closest("label"):null,
        host=aft?aft.parentNode:(root.querySelector(".jm-auto .jm-auto-cb")||null);
    if(!host)return null;
    CS956();
    let a=document.createElement("label");a.className="jm-cb";
    a.innerHTML='<input type="checkbox" id="'+c+'lclw"'+(job&&job.lcl_wait_rcp?" checked":"")+'><span>LCL \u0E23\u0E2D\u0E43\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08</span>';
    let d=document.createElement("span");d.className="jm-lcl956";d.id=c+"lclw-w";
    d.innerHTML='<span class="jm-lcl956-l">\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48</span><input type="date" class="inp jm-lcl956-i" id="'+c+'lclwd" value="'+DV956(job&&job.lcl_wait_rcp_date)+'">';
    if(aft){aft.after(d);aft.after(a)}else{host.appendChild(a);host.appendChild(d)}
    let i=a.querySelector("input"),dd=d.querySelector("input"),
        sync=()=>{dd.disabled=!i.checked;if(!i.checked)dd.value=""};
    i.addEventListener("change",sync);sync();
    return{value(){return{lcl_wait_rcp:!!i.checked,lcl_wait_rcp_date:i.checked&&DV956(dd.value)?DV956(dd.value):null}}}
  }catch(x){return null}
}
async function SV956(root,c,jobId){   /* \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E2B\u0E25\u0E31\u0E07 SAVE \u0E07\u0E32\u0E19 \u00B7 \u0E23\u0E2D\u0E1C\u0E25\u0E01\u0E48\u0E2D\u0E19\u0E41\u0E08\u0E49\u0E07\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 */
  let b=root&&root.querySelector("#"+c+"lclw");if(!b||!jobId)return null;
  let dd=root.querySelector("#"+c+"lclwd");
  return RPC956("njacc_save_job_lcl956",{p:{id:String(jobId),
    lcl_wait_rcp:!!b.checked,
    lcl_wait_rcp_date:b.checked&&DV956(dd&&dd.value)?DV956(dd.value):null}})
}
export{v as a,LC956 as b,SV956 as c};
