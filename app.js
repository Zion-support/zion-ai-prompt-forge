"use strict";
const $=id=>document.getElementById(id);
const select=(el,items)=>{const v=el.value;el.replaceChildren(...items.map((name,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=name;return o;}));if(v!==""&&Number(v)<items.length)el.value=v;};
function render(){const k=$("lang").value,x=LANG[k];document.documentElement.lang=k==="pt"?"pt-BR":k;["intro","lang-label","task-label","tone-label","generate","privacy","out-heading","discovery","governance","directory"].forEach((id,i)=>$(id).textContent=x[i]);select($("task"),x[15]);select($("tone"),x[16]);$("discovery").href="https://ziontechgroup.com/"+k+"/discovery/#dq";$("governance").href="https://ziontechgroup.com/"+k+"/ai-governance-checklist/";$("out").textContent="";}
$("lang").addEventListener("change",render);$("form").addEventListener("submit",e=>{e.preventDefault();$("out").textContent=template($("lang").value,Number($("task").value),Number($("tone").value));});render();
