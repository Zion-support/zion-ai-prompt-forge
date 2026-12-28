"use strict";
const $=id=>document.getElementById(id);
const errors={en:"Select a valid task and tone, then try again.",pt:"Selecione uma tarefa e um tom válidos e tente novamente.",es:"Selecciona una tarea y un tono válidos e inténtalo de nuevo.",fr:"Sélectionnez une tâche et un ton valides, puis réessayez.",de:"Wählen Sie eine gültige Aufgabe und einen gültigen Stil und versuchen Sie es erneut."};
const locale=()=>Object.prototype.hasOwnProperty.call(LANG,$("lang").value)?$("lang").value:"en";
const capacityLabels={"en":"Capacity planning example (fictional; no template transfer)","pt":"Exemplo de planejamento de capacidade (fictício; sem transferência do modelo)","es":"Ejemplo de planificación de capacidad (ficticio; sin transferencia de la plantilla)","fr":"Exemple de planification de capacité (fictif ; aucun transfert du modèle)","de":"Beispiel zur Kapazitätsplanung (fiktiv; keine Vorlagenübertragung)"};
const renderCapacityLink=k=>{const link=$("capacity-example");link.href="https://ziontechgroup.com/ai-capacity-planner/"+(k==="en"?"":k+"/")+"#task-example";link.textContent=capacityLabels[k];link.lang=link.hreflang=k==="pt"?"pt-BR":k;};
const clear=()=>$("out").textContent="";
const readIndex=(el,len)=>/^(0|[1-9][0-9]*)$/.test(el.value)&&Number(el.value)<len?Number(el.value):-1;
const select=(el,items)=>{const v=readIndex(el,items.length);el.replaceChildren(...items.map((name,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=name;return o;}));if(v>=0)el.value=String(v);};
function render(){const k=locale(),x=LANG[k];$("lang").value=k;document.documentElement.lang=k==="pt"?"pt-BR":k;["intro","lang-label","task-label","tone-label","generate","privacy","out-heading","discovery","governance","directory"].forEach((id,i)=>$(id).textContent=x[i]);select($("task"),x[15]);select($("tone"),x[16]);$("discovery").href="https://ziontechgroup.com/"+k+"/discovery/#dq";$("governance").href="https://ziontechgroup.com/"+k+"/ai-governance-checklist/";renderCapacityLink(k);clear();}
$("lang").addEventListener("change",render);
$("task").addEventListener("change",clear);
$("tone").addEventListener("change",clear);
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const k=locale(), x=LANG[k];
  try {
    if($("lang").value!==k)throw new RangeError("Invalid selection");
    $("out").textContent=template(k,readIndex($("task"),x[15].length),readIndex($("tone"),x[16].length));
  } catch {
    $("out").textContent=errors[k];
  }
});
render();
