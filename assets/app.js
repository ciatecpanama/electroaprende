"use strict";
const $=id=>document.getElementById(id);
const menu=document.querySelector(".menu");
menu?.addEventListener("click",()=>{const open=$("nav").classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
if($("voltage")){
 const update=()=>{const v=Number($("voltage").value),r=Number($("resistance").value);$("vval").textContent=v+" V";$("rval").textContent=r+" Ω";$("current").textContent=(1000*v/r).toFixed(2)+" mA";$("power").textContent=(v*v/r).toFixed(3)+" W";$("equation").textContent="I = "+v+" / "+r+" = "+(v/r).toFixed(3)+" A";};
 ["voltage","resistance"].forEach(id=>$(id).addEventListener("input",update));$("resetcalc").addEventListener("click",()=>{$("voltage").value=9;$("resistance").value=100;update();});update();
}
if($("switch")){
 let on=false,paused=false;
 const toggle=()=>{on=!on;paused=false;$("anim").classList.toggle("on",on);$("anim").classList.remove("paused");$("switch").setAttribute("aria-pressed",String(on));$("switch").textContent=on?"Abrir interruptor":"Cerrar interruptor";$("pause").disabled=!on;$("pause").textContent="Pausar movimiento";$("switch-status").textContent=on?"Circuito cerrado: hay corriente convencional y la lámpara se enciende.":"Circuito abierto: no circula corriente.";};
 $("switch").addEventListener("click",toggle);$("pause").addEventListener("click",()=>{paused=!paused;$("anim").classList.toggle("paused",paused);$("pause").textContent=paused?"Reanudar movimiento":"Pausar movimiento";});
}
if($("series")){
 const change=parallel=>{const d=parallel?["paralelo","50 Ω","240 mA","El voltaje es igual en ambas ramas; la corriente total se divide entre ellas."]:["serie","200 Ω","60 mA","La misma corriente atraviesa ambas resistencias."];$("compare-img").src="assets/"+d[0]+".png";$("compare-img").alt="Dos resistencias en "+d[0];$("req").textContent=d[1];$("itotal").textContent=d[2];$("explanation").textContent=d[3];["series","parallel"].forEach(id=>{let active=(id==="parallel")===parallel;$(id).setAttribute("aria-pressed",String(active));$(id).classList.toggle("secondary",!active);});};
 $("series").addEventListener("click",()=>change(false));$("parallel").addEventListener("click",()=>change(true));
}
if($("quiz")){
 const fields=[...$("quiz").querySelectorAll("fieldset")];
 $("quiz").addEventListener("submit",e=>{e.preventDefault();let score=0;fields.forEach(f=>{const correct=f.querySelector("input:checked")?.value===f.dataset.answer;if(correct)score++;const fb=f.querySelector(".feedback");const explanation=fb.dataset.explanation||fb.textContent;fb.dataset.explanation=explanation;fb.textContent=(correct?"Correcto. ":"Revisa tu respuesta. ")+explanation;fb.hidden=false;fb.classList.toggle("wrong",!correct);});$("score").hidden=false;$("score").textContent="Resultado: "+score+" de "+fields.length+" ("+Math.round(100*score/fields.length)+" %). "+(score>=6?"¡Buen trabajo!":"Repasa las lecciones y vuelve a intentarlo.");$("score").focus();});
 $("quiz").addEventListener("reset",()=>{fields.forEach(f=>{const fb=f.querySelector(".feedback");fb.hidden=true;fb.classList.remove("wrong");});$("score").hidden=true;});
}
