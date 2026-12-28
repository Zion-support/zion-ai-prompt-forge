"use strict";
const assert=require("node:assert/strict");const {LANG,template}=require("./prompts.js");
let count=0;for(const [lang,x] of Object.entries(LANG)){assert.equal(x.length,19);assert.equal(x[15].length,4);assert.equal(x[16].length,3);assert.equal(x[17].length,4);assert.equal(x[18].length,3);for(let t=0;t<4;t++)for(let o=0;o<3;o++){const s=template(lang,t,o);assert(s.includes(x[15][t]));assert(s.includes(x[17][t]));assert(s.includes(x[18][o]));assert(s.includes(x[12]));assert(s.includes(x[13]));count++;}}assert.equal(count,60);assert.throws(()=>template("xx",0,0));assert.throws(()=>template("en",-1,0));assert.throws(()=>template("en",0,3));console.log(count+" localized combinations passed; invalid selections rejected");

const fs=require("node:fs"),vm=require("node:vm");
for(const path of ["README.md","NETWORK.md","ZION_APP_NETWORK.md"]){const doc=fs.readFileSync(path,"utf8");for(const l of Object.keys(LANG)){assert(doc.includes("https://ziontechgroup.com/"+l+"/discovery/#dq"));assert(doc.includes("https://ziontechgroup.com/"+l+"/ai-governance-checklist/"));}assert(!doc.includes("emailed instantly"));}
// Minimal DOM contract test: not a browser or visual/keyboard test.
class Element{constructor(){this.value="";this.textContent="";this.href="";this.children=[];this.handlers={};}replaceChildren(...items){this.children=items;this.value=items[0]?.value??"";}addEventListener(event,fn){this.handlers[event]=fn;}}
const ids=["lang","intro","lang-label","task-label","tone-label","generate","privacy","out-heading","discovery","governance","directory","capacity-example","task","tone","out","form"];const elements=Object.fromEntries(ids.map(id=>[id,new Element()]));elements.lang.value="en";const mock={documentElement:{lang:"en"},getElementById:id=>elements[id],createElement:()=>new Element()};const ctx=vm.createContext({document:mock});vm.runInContext(fs.readFileSync("prompts.js","utf8"),ctx);vm.runInContext(fs.readFileSync("app.js","utf8"),ctx);
for(const l of Object.keys(LANG)){elements.lang.value=l;elements.lang.handlers.change();assert.equal(mock.documentElement.lang,l==="pt"?"pt-BR":l);assert.equal(elements.out.textContent,"");assert.equal(elements.discovery.href,"https://ziontechgroup.com/"+l+"/discovery/#dq");assert.equal(elements.governance.href,"https://ziontechgroup.com/"+l+"/ai-governance-checklist/");assert.equal(elements["capacity-example"].href,"https://ziontechgroup.com/ai-capacity-planner/"+(l==="en"?"":l+"/")+"#task-example");assert.equal(elements["capacity-example"].lang,l==="pt"?"pt-BR":l);assert.equal(elements["capacity-example"].hreflang,l==="pt"?"pt-BR":l);assert(elements["capacity-example"].textContent);assert(fs.readFileSync("README.md","utf8").includes(elements["capacity-example"].href));assert.equal(elements.task.children.length,4);assert.equal(elements.tone.children.length,3);elements.task.value="3";elements.tone.value="2";let prevented=false;elements.form.handlers.submit({preventDefault(){prevented=true;}});assert(prevented);assert.equal(elements.out.textContent,template(l,3,2));}console.log("5 locale-switch/form DOM-contract checks and 30 document links passed");

const errorText={en:"Select a valid task and tone, then try again.",pt:"Selecione uma tarefa e um tom válidos e tente novamente.",es:"Selecciona una tarea y un tono válidos e inténtalo de nuevo.",fr:"Sélectionnez une tâche et un ton valides, puis réessayez.",de:"Wählen Sie eine gültige Aufgabe und einen gültigen Stil und versuchen Sie es erneut."};
for(const l of Object.keys(LANG)){
  elements.lang.value=l;elements.lang.handlers.change();
  elements.task.value="2";elements.tone.value="1";elements.form.handlers.submit({preventDefault(){}});
  assert.equal(elements.out.textContent,template(l,2,1));
  elements.task.value="1";elements.task.handlers.change();assert.equal(elements.out.textContent,"");
  elements.form.handlers.submit({preventDefault(){}});assert.equal(elements.out.textContent,template(l,1,1));
  elements.tone.value="2";elements.tone.handlers.change();assert.equal(elements.out.textContent,"");
  elements.task.value="";elements.form.handlers.submit({preventDefault(){}});assert.equal(elements.out.textContent,errorText[l]);
  elements.task.value="4";elements.form.handlers.submit({preventDefault(){}});assert.equal(elements.out.textContent,errorText[l]);
  elements.task.value="0";elements.tone.value="";elements.form.handlers.submit({preventDefault(){}});assert.equal(elements.out.textContent,errorText[l]);
  elements.tone.value="0";elements.form.handlers.submit({preventDefault(){}});assert.equal(elements.out.textContent,template(l,0,0));
}
assert.throws(()=>template("__proto__",0,0),RangeError);
assert.throws(()=>template("en",0.1,0),RangeError);
elements.lang.value="";elements.lang.handlers.change();assert.equal(mock.documentElement.lang,"en");assert.equal(elements.lang.value,"en");
console.log("5 locales: stale output cleared, invalid selection feedback and recovery; invalid locale falls back to EN.");
