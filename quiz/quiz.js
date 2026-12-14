import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
const cfg=window.AVB_SUPABASE||{},db=createClient(cfg.url,cfg.anonKey);
const $=s=>document.querySelector(s);let lastQuestion=null,lastStatus="",polling=false;
function board(rows){return (rows||[]).map((p,i)=>'<div class="board-row"><span><b>#'+(i+1)+'</b> '+String(p.name||"Participant").replace(/[&<>"]/g,"")+'</span><strong>'+Number(p.points||0).toLocaleString("fr-FR")+' pts</strong></div>').join("")||"<p>Aucun point pour le moment.</p>"}
async function refresh(){if(polling)return;polling=true;try{const r=await db.functions.invoke("avb-quiz",{body:{action:"screen-state"}});if(r.error)throw r.error;const d=r.data||{};if(!d.available){$("#waiting").hidden=d.status==="finished";$("#active").hidden=true;$("#live-board").hidden=true;$("#finished").hidden=d.status!=="finished";if(d.status==="finished")$("#final-board").innerHTML=board(d.leaderboard);return}
$("#waiting").hidden=true;$("#finished").hidden=true;$("#active").hidden=false;$("#live-board").hidden=false;const q=d.question;if(lastQuestion!==q.id){lastQuestion=q.id;$("#question-number").textContent="QUESTION EN COURS";$("#correct-answer").hidden=true}
$("#quiz-status").textContent=d.status==="paused"?"EN PAUSE":"EN DIRECT";$("#timer").textContent=d.status==="paused"?"Ⅱ":String(d.remaining_seconds);$("#question-text").textContent=q.prompt;$("#question-image-wrap").innerHTML=q.image_url?'<img src="'+String(q.image_url).replace(/["<>]/g,"")+'" alt="Illustration">':"";
$("#answer-options").innerHTML=q.options.map((o,i)=>'<div class="answer-option"><span>'+String.fromCharCode(65+i)+'</span>'+String(o).replace(/[&<>"]/g,"")+'</div>').join("");
if(d.revealed&&Number.isInteger(q.correct_index)){$("#correct-answer").hidden=false;$("#correct-answer").textContent="✓ Bonne réponse : "+q.options[q.correct_index]}
$("#board-list").innerHTML=board(d.leaderboard);
}catch(e){$("#quiz-status").textContent="Connexion…"}finally{polling=false}}
$("#fullscreen").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
refresh();setInterval(refresh,1000);