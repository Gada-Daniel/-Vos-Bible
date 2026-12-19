(() => {
 const $=s=>document.querySelector(s),params=new URLSearchParams(location.search),EVENT_ID="avb-live",eventName=params.get("name")||"À Vos Bibles",config=window.AVB_SUPABASE||{};
 let selectedFiles=[],clientPromise=null,portalTimer=null,quizTimer=null,quizChannel=null,quizQuestionShown=null,quizSubmitting=false,quizRemaining=0,quizMode="active",quizClockTimer=null,sceneActionInFlight=false,portalRefreshing=false;const REG_KEY='avb_participant_token_'+EVENT_ID,getToken=()=>{try{return localStorage.getItem(REG_KEY)||sessionStorage.getItem(REG_KEY)}catch(_){return sessionStorage.getItem(REG_KEY)}};const MAX_VIDEO=100*1024*1024,IMAGE_TYPES=["image/jpeg","image/png","image/webp","image/heic","image/heif","image/avif"],VIDEO_TYPES=["video/mp4","video/webm"];
 $("#event-title").textContent=eventName;document.title=eventName+" – À Vos Bibles";const features=$("#participant-features"),registrationCard=document.querySelector(".registration-card"),profile=$("#participant-profile");function unlock(){registrationCard.hidden=true;features.hidden=false;profile.hidden=false;const pill=profile.querySelector(".live-pill");if(pill)pill.textContent="● CONNECTÉ · EN DIRECT";}
async function sceneAction(id,operation){if(sceneActionInFlight)return;sceneActionInFlight=true;const token=getToken(),statusEl=$("#scene-mobile-status"),buttons=[$("#scene-mobile-correct"),$("#scene-mobile-skip")];buttons.forEach(b=>{if(b)b.disabled=true;});try{const response=await fetch(config.url+"/functions/v1/avb-games",{method:"POST",headers:{apikey:config.anonKey,"Content-Type":"application/json"},body:JSON.stringify({action:"participant-scene-action",token,assignment_id:id,operation})});const result=await response.json();if(!response.ok||result.error)throw Error(result.error||"Action impossible.");if(statusEl)statusEl.textContent=result.team_finished?(result.message||"Partie terminée pour cette équipe !"):result.finished?"🎉 Tous les personnages ont été joués.":"Carte passée. Le prochain personnage arrive…";await refreshParticipantPortal();}catch(e){if(statusEl)statusEl.textContent=e.message;buttons.forEach(b=>{if(b)b.disabled=false;});}finally{sceneActionInFlight=false;await refreshParticipantPortal();}}
async function sceneGuess(id){const token=getToken(),input=$("#scene-mobile-guess"),button=$("#scene-mobile-submit"),statusEl=$("#scene-mobile-status");const guess=input?.value.trim()||"";if(!guess){if(statusEl)statusEl.textContent="Écris ta proposition avant de valider.";return;}if(button)button.disabled=true;try{const response=await fetch(config.url+"/functions/v1/avb-games",{method:"POST",headers:{apikey:config.anonKey,"Content-Type":"application/json"},body:JSON.stringify({action:"participant-scene-guess",token,assignment_id:id,guess})});const result=await response.json();if(!response.ok||result.error)throw Error(result.error||"Réponse impossible.");if(statusEl)statusEl.textContent=result.correct?"🎉 Bonne réponse ! +10 points pour ton équipe. Carte suivante…":result.message||"Essaie encore.";if(result.correct)await refreshParticipantPortal();else if(button)button.disabled=false;}catch(e){if(statusEl)statusEl.textContent=e.message;if(button)button.disabled=false;}}
 async function refreshParticipantPortal(){if(sceneActionInFlight||portalRefreshing)return;const token=getToken();if(!token)return;portalRefreshing=true;try{const response=await fetch(config.url+"/functions/v1/avb-games",{method:"POST",headers:{apikey:config.anonKey,"Content-Type":"application/json"},body:JSON.stringify({action:"participant-portal",token})});const data=await response.json();if(!response.ok||data.error||!data.id){throw Error(data.error||"Espace participant indisponible.");}const p=data;$("#profile-first-name").textContent=p.first_name||"";$("#profile-church").textContent=p.church||"Église non renseignée";$("#profile-team").textContent=p.team_name||"En attente d'attribution";$("#profile-individual-points").textContent=Number(p.individual_points||0).toLocaleString("fr-FR");$("#profile-team-points").textContent=Number(p.team_points||0).toLocaleString("fr-FR");const livePill=profile.querySelector(".live-pill");if(livePill)livePill.textContent="● SYNCHRONISÉ · EN DIRECT";const scene=p.scene_assignment,sceneCard=$("#scene-assignment-card");document.body.classList.toggle("scene-game-active",!!scene);if(scene&&sceneCard){const keepGuessFocus=document.activeElement?.id==="scene-mobile-guess",keepGuessValue=$("#scene-mobile-guess")?.value||"";sceneCard.querySelector(".quiz-live-kicker").textContent=scene.is_mimeur?"🎭 CONSIGNE PRIVÉE · MIMEUR":"🎯 À TOI DE TROUVER · TON ÉQUIPE";sceneCard.hidden=false;const deck=scene.deck||[],idx=Number(scene.current_index||0),card=deck[idx];$("#scene-mobile-title").textContent=scene.status==="finished"?"🏁 PARTIE TERMINÉE":scene.is_mimeur?"🎭 TON PERSONNAGE · "+Math.min(idx+1,deck.length)+" / "+deck.length:"Carte "+Math.min(idx+1,deck.length)+" / "+deck.length;$("#scene-mobile-description").textContent=scene.status==="finished"?"🏁 Partie terminée pour cette équipe !":scene.is_mimeur?(card?.title?"🎭 "+card.title:"La manche est terminée."):"Le mimeur est en train de jouer. Écris le nom du personnage biblique ci-dessous !";$("#scene-mobile-reference").textContent="";$("#scene-mobile-progress").textContent="Points gagnés par ton équipe : "+Number(scene.points||0);const timer=$("#scene-mobile-timer");if(timer){const elapsed=Math.max(0,Math.floor((Date.now()-Date.parse(scene.started_at||scene.assigned_at))/1000)),remaining=scene.session_status==="paused"?Math.max(0,Number(scene.paused_remaining_seconds||0)):Math.max(0,Number(scene.time_limit||120)-elapsed);timer.textContent=scene.session_status==="paused"?"Ⅱ Jeu en pause · "+remaining+" s restantes":remaining>0?"⏱ Temps restant : "+remaining+" s":"⏱ Temps écoulé";}const paused=scene.session_status==="paused";const done=scene.status!=="active"||idx>=deck.length;const mimeActions=document.querySelector(".scene-mobile-actions");if(mimeActions){mimeActions.innerHTML=scene.status==="finished"?'<p id="scene-mobile-status" role="status">🏁 Partie terminée pour cette équipe !</p><p class="scene-finish-reason">Raison : '+(scene.finish_reason||"La manche est terminée.")+'</p>':scene.is_mimeur?'<button type="button" id="scene-mobile-skip">Passer au mime suivant →</button><p id="scene-mobile-status" role="status"></p>':'<label for="scene-mobile-guess">Ta réponse</label><input id="scene-mobile-guess" maxlength="160" placeholder="Ex. Daniel, Moïse, David…"><button type="button" id="scene-mobile-submit">Valider ma réponse</button><p id="scene-mobile-status" role="status"></p>';}const skip=$("#scene-mobile-skip"),submit=$("#scene-mobile-submit");if(skip){skip.disabled=done||paused;skip.onclick=()=>sceneAction(scene.id,"skip");}if(submit){submit.disabled=done||paused;submit.onclick=()=>sceneGuess(scene.id);const guessInput=$("#scene-mobile-guess");if(guessInput&&keepGuessValue)guessInput.value=keepGuessValue;if(guessInput&&keepGuessFocus)guessInput.focus();}}else if(sceneCard){sceneCard.hidden=true;}}catch(error){const message=String(error?.message||error);const livePill=profile?.querySelector(".live-pill");if(/Participant introuvable|Session participant invalide/i.test(message)){try{localStorage.removeItem(REG_KEY);sessionStorage.removeItem(REG_KEY);}catch(_){}registrationCard.hidden=false;features.hidden=true;profile.hidden=true;status("#registration-status","Ta session n’est plus reconnue. Récupère-la avec le bouton ci-dessous : tes points et ton équipe seront conservés.",true);}else if(livePill)livePill.textContent="⚠ Synchronisation en cours…";console.warn("Synchronisation participant indisponible :",error);}finally{portalRefreshing=false;}}
 if(getToken()){unlock();refreshParticipantPortal();portalTimer=setInterval(refreshParticipantPortal,12000);document.addEventListener("visibilitychange",()=>{if(!document.hidden){refreshParticipantPortal();refreshQuizLive();}});window.addEventListener("focus",()=>{refreshParticipantPortal();refreshQuizLive();});refreshQuizLive();subscribeQuizRealtime();quizTimer=setInterval(refreshQuizLive,12000);startQuizClock();}
 function status(s,m,e){const x=$(s);if(!x)return;x.textContent=m;x.classList.toggle("status-error",!!e);x.classList.toggle("status-success",!e&&!!m);}
 async function getClient(){if(!config.url||!config.anonKey)throw Error("La connexion Supabase n’est pas configurée.");if(!clientPromise)clientPromise=import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm").then(m=>m.createClient(config.url,config.anonKey));return clientPromise;}
 async function subscribeQuizRealtime(){
  try{
   const c=await getClient();
   if(quizChannel)await c.removeChannel(quizChannel);
   quizChannel=c.channel("avb-mobile-live-sync")
    .on("postgres_changes",{event:"*",schema:"public",table:"avb_quiz_sessions",filter:"event_id=eq."+EVENT_ID},()=>{refreshQuizLive();refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"avb_game_sessions",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"avb_game_submissions",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"avb_scene_assignments",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"avb_game_buzzes"},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"team_scores",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"individual_scores",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"team_members",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .on("postgres_changes",{event:"*",schema:"public",table:"teams",filter:"event_id=eq."+EVENT_ID},()=>{refreshParticipantPortal();})
    .subscribe((state)=>{if(state==="CHANNEL_ERROR"||state==="TIMED_OUT")console.warn("Canal temps réel mobile indisponible; actualisation de secours active.");});
  }catch(error){console.warn("Realtime QUIZ LIVE indisponible, actualisation de secours active.",error);}
 }
 function startQuizClock(){
  if(quizClockTimer)return;
  quizClockTimer=setInterval(()=>{
   if(quizMode!=="active"||quizRemaining<=0)return;
   quizRemaining=Math.max(0,quizRemaining-1);
   const timer=document.querySelector("#quiz-mobile-content .quiz-mobile-timer");
   if(timer)timer.textContent=quizRemaining>0?"⏱ "+quizRemaining+" seconde(s)":"⏱ Temps écoulé";
  },1000);
 }

 // Récupération de session : retrouve l'inscription existante sans créer de doublon.
 async function recoverParticipantSession(){
  const first_name=$("#participant-first-name").value.trim(),last_name=$("#participant-last-name").value.trim(),age=Number($("#participant-age").value),church=$("#participant-church").value.trim();
  if(!first_name||!last_name||!Number.isInteger(age)||age<1||age>120){status("#registration-status","Renseigne ton prénom, ton nom et ton âge.",true);return;}
  const button=$("#recover-participant-session");button.disabled=true;
  try{
   const response=await fetch(config.url+"/functions/v1/avb-games",{method:"POST",headers:{apikey:config.anonKey,"Content-Type":"application/json"},body:JSON.stringify({action:"participant-session-recover",first_name,last_name,age,church})});
   const result=await response.json();if(!response.ok||result.error||!result.ok||!result.token)throw Error(result.error||"Récupération impossible.");
   try{localStorage.setItem(REG_KEY,result.token);}catch(_){sessionStorage.setItem(REG_KEY,result.token);}
   unlock();status("#registration-status","Session récupérée ! Ton équipe et tes points sont conservés.",false);
   if(window.avbInitMobileGame)window.avbInitMobileGame();
   await refreshParticipantPortal();if(portalTimer)clearInterval(portalTimer);portalTimer=setInterval(refreshParticipantPortal,12000);
   refreshQuizLive();subscribeQuizRealtime();startQuizClock();if(quizTimer)clearInterval(quizTimer);quizTimer=setInterval(refreshQuizLive,12000);
  }catch(error){status("#registration-status","Récupération impossible : "+(error.message||"vérifie tes informations."),true);}
  finally{button.disabled=false;}
 }
 // Inscription publique : création sécurisée côté serveur puis ouverture immédiate de l'espace.
 const registrationForm=$("#registration-form");
 $("#recover-participant-session").addEventListener("click",recoverParticipantSession);
 registrationForm.addEventListener("submit",async e=>{
  e.preventDefault();
  const first_name=$("#participant-first-name").value.trim();
  const last_name=$("#participant-last-name").value.trim();
  const age=Number($("#participant-age").value);
  const church=$("#participant-church").value.trim();
  if(!first_name||!last_name||!Number.isInteger(age)||age<1||age>120){
   status("#registration-status","Vérifie les informations saisies avant de valider.",true);return;
  }
  if(!$("#participant-consent").checked){
   status("#registration-status","Merci de confirmer l'utilisation de tes informations pour l'organisation du concours.",true);return;
  }
  const button=$("#register-participant");button.disabled=true;
  try{
   const response=await fetch(config.url+"/functions/v1/avb-games",{method:"POST",headers:{apikey:config.anonKey,"Content-Type":"application/json"},body:JSON.stringify({action:"participant-register",first_name,last_name,age,church})});
   const result=await response.json();
   if(!response.ok||result.error||!result.ok||!result.token)throw Error(result.error||"Le serveur n'a pas confirmé ton inscription.");
   try{localStorage.setItem(REG_KEY,result.token);}catch(storageError){sessionStorage.setItem(REG_KEY,result.token);}
   registrationForm.reset();
   unlock();
   status("#registration-status","Inscription enregistrée ! Ton espace participant est ouvert.",false);
   if(window.avbInitMobileGame)window.avbInitMobileGame();
   await refreshParticipantPortal();
   if(portalTimer)clearInterval(portalTimer);portalTimer=setInterval(refreshParticipantPortal,12000);
   refreshQuizLive();subscribeQuizRealtime();startQuizClock();
   if(quizTimer)clearInterval(quizTimer);quizTimer=setInterval(refreshQuizLive,12000);
  }catch(error){
   status("#registration-status","Inscription impossible : "+(error.message||"vérifie ta connexion puis réessaie."),true);
  }finally{button.disabled=false;}
 });


 const qEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 async function refreshQuizLive(){
  const token=getToken(),card=$("#quiz-live-card");if(!token||!card)return;if(document.body.classList.contains("scene-game-active")){card.hidden=true;return;}
  try{
   const c=await getClient(),r=await c.functions.invoke("avb-quiz",{body:{action:"portal-state",token}});
   if(r.data?.error)throw Error(r.data.error);if(r.error)throw r.error;const d=r.data||{};
   if(!d.available){card.hidden=true;quizQuestionShown=null;return;}
   card.hidden=false;const q=d.question;if(!q)return;
   quizRemaining=Math.max(0,Number(d.remaining_seconds||0));quizMode=d.status==="active"&&!d.revealed?"active":d.status;
   const changed=quizQuestionShown!==q.id;if(changed){quizQuestionShown=q.id;quizSubmitting=false;}
   const intro=$("#quiz-mobile-intro"),content=$("#quiz-mobile-content");
   const board=(d.leaderboard||[]).map((p,i)=>'<div class="quiz-mobile-rank"><b>'+(i+1)+'. '+qEsc(p.name)+'</b><strong>'+Number(p.points).toLocaleString("fr-FR")+' pts</strong></div>').join("");
   const status=d.status==="paused"?"⏸ Partie en pause":d.revealed?"✅ Réponse révélée": "⏱ "+d.remaining_seconds+" seconde(s)";
   intro.textContent=status;
   let response="";
   if(d.answered){response='<p class="quiz-answer-sent">Réponse enregistrée ! '+(d.revealed?(d.own_answer?.is_correct?'Bonne réponse : +'+d.own_answer.points_awarded+' points.':'Ce n’était pas la bonne réponse.'):'Attends la révélation de la réponse…')+'</p>';}
   else if(d.status==="paused")response='<p class="quiz-answer-sent">La question est temporairement suspendue.</p>';
   else if(d.revealed)response='<p class="quiz-answer-sent">Le temps est écoulé. La bonne réponse est : <b>'+qEsc(q.options[q.correct_index]||"")+'</b></p>';
   else response='<div class="quiz-mobile-options">'+q.options.map((o,i)=>'<button type="button" class="quiz-mobile-option" data-quiz-answer="'+i+'" '+(quizSubmitting?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span>'+qEsc(o)+'</button>').join("")+'</div>';
   const correct=d.revealed&&Number.isInteger(q.correct_index)?'<p class="quiz-correct-answer">Bonne réponse : '+qEsc(q.options[q.correct_index])+'</p>':"";
   content.innerHTML='<div class="quiz-mobile-question"><small>QUESTION EN COURS</small><h3>'+qEsc(q.prompt)+'</h3>'+(q.image_url?'<img class="quiz-mobile-image" src="'+qEsc(q.image_url)+'" alt="Illustration de la question">':"")+'<div class="quiz-mobile-timer">'+status+'</div>'+response+correct+'</div><div class="quiz-mobile-board"><b>🏆 Classement individuel</b>'+board+'</div>';
   content.querySelectorAll("[data-quiz-answer]").forEach(b=>b.onclick=()=>submitQuizAnswer(Number(b.dataset.quizAnswer)));
  }catch(e){if(!card.hidden)$("#quiz-mobile-intro").textContent="Connexion au QUIZ LIVE momentanément indisponible.";}
 }
 async function submitQuizAnswer(selected_index){
  if(quizSubmitting)return;quizSubmitting=true;const token=getToken();
  document.querySelectorAll("[data-quiz-answer]").forEach(b=>b.disabled=true);
  try{const c=await getClient(),r=await c.functions.invoke("avb-quiz",{body:{action:"submit-answer",token,selected_index}});if(r.data?.error)throw Error(r.data.error);if(r.error)throw r.error;if(r.data?.accepted!==true)throw Error("Le serveur n’a pas confirmé l’enregistrement. Réessaie avant la fin du chronomètre.");await refreshQuizLive();}
  catch(e){quizSubmitting=false;alert("Réponse non enregistrée : "+(e.message||e));await refreshQuizLive();}
 }

 const kind=f=>f.type.startsWith("image/")?"image":f.type.startsWith("video/")?"video":"";
 function previews(){const box=$("#photo-preview");box.innerHTML="";selectedFiles.forEach(f=>{const u=URL.createObjectURL(f),w=document.createElement("div");w.className="media-preview-item";if(kind(f)==="video"){const v=document.createElement("video");v.src=u;v.controls=true;v.muted=true;v.playsInline=true;w.append(v);}else{const im=document.createElement("img");im.src=u;im.alt="Aperçu de la photo";w.append(im);}const tag=document.createElement("span");tag.textContent=kind(f)==="video"?"VIDÉO":"PHOTO";w.append(tag);box.append(w);});const n=selectedFiles.filter(f=>kind(f)==="image").length;status("#photo-status",selectedFiles.length?n+" photo(s) et "+(selectedFiles.length-n)+" vidéo(s) sélectionnée(s).":"",false);}
 $("#photo-input").addEventListener("change",e=>{selectedFiles=[];for(const f of Array.from(e.target.files||[]).slice(0,8)){if(kind(f)==="image"&&!IMAGE_TYPES.includes(f.type)&&! /\.(jpe?g|png|webp|heic|heif|avif)$/i.test(f.name)){status("#photo-status","Format photo non pris en charge : "+f.name+".",true);continue;}if(kind(f)==="video"&&!VIDEO_TYPES.includes(f.type)){status("#photo-status","Format vidéo non pris en charge : "+f.name+". MP4 (H.264) ou WebM. Les vidéos MOV d’iPhone doivent être converties en MP4 avant l’envoi.",true);continue;}if(!kind(f)){status("#photo-status","Fichier non pris en charge : "+f.name,true);continue;}if(kind(f)==="video"&&f.size>MAX_VIDEO){status("#photo-status","La vidéo "+f.name+" dépasse 100 Mo. Choisis une vidéo plus courte.",true);continue;}selectedFiles.push(f);}if((e.target.files||[]).length>8)status("#photo-status","Maximum 8 fichiers par envoi.",true);previews();});
 $("#send-photos").addEventListener("click",async()=>{if(!selectedFiles.length){status("#photo-status","Choisis au moins une photo ou une vidéo.",true);return;}const b=$("#send-photos");b.disabled=true;let sent=0;try{const c=await getClient(),total=selectedFiles.length;for(let i=0;i<total;i++){const f=selectedFiles[i],t=kind(f);status("#photo-status","Envoi "+(i+1)+"/"+total+" : "+(t==="video"?"vidéo":"photo")+"…",false);const blob=f,ct=f.type||(t==="video"?"video/mp4":"application/octet-stream"),match=f.name.match(/\.([a-z0-9]+)$/i),ext=match?match[1].toLowerCase():(t==="video"?"mp4":"jpg"),rnd=crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2),path=EVENT_ID+"/"+rnd+"."+ext;const up=await c.storage.from(config.bucket||"event-photos").upload(path,blob,{contentType:ct,cacheControl:"3600",upsert:false});if(up.error)throw up.error;const ins=await c.from("event_photos").insert({event_id:EVENT_ID,storage_path:path,original_name:f.name,approved:false,media_type:t,content_type:ct,file_size:blob.size});if(ins.error){await c.storage.from(config.bucket||"event-photos").remove([path]);throw ins.error;}sent++;}selectedFiles=[];$("#photo-input").value="";$("#photo-preview").innerHTML="";status("#photo-status",sent+" fichier(s) envoyé(s). Ils sont envoyés et attendent la validation de l’équipe organisatrice.",false);}catch(err){status("#photo-status","Envoi interrompu après "+sent+" fichier(s) : "+(err.message||"vérifie Supabase."),true);}finally{b.disabled=false;}});


 // Commentaires : tous les messages sont publiés automatiquement.
 async function loadApprovedComments(){try{const c=await getClient(),r=await c.from("event_comments").select("first_name,comment,created_at").eq("event_id",EVENT_ID).eq("approved",true).order("created_at",{ascending:false}).limit(20);if(r.error)throw r.error;$("#approved-comments").innerHTML=r.data.map(x=>'<p class="approved-comment"><b>'+String(x.first_name||"Participant").replace(/[&<>"]/g,"")+'</b> : '+String(x.comment||"").replace(/[&<>"]/g,"")+'</p>').join("")||"<p>Aucun commentaire publié pour le moment.</p>";}catch(_){}}
 $("#comment-form").addEventListener("submit",async e=>{e.preventDefault();const b=e.currentTarget.querySelector("button");b.disabled=true;try{const c=await getClient(),r=await c.from("event_comments").insert({event_id:EVENT_ID,first_name:$("#comment-name").value.trim(),comment:$("#comment-text").value.trim(),approved:true});if(r.error)throw r.error;$("#comment-text").value="";status("#comment-status","Commentaire publié !",false);}catch(err){status("#comment-status","Envoi impossible : "+(err.message||"réessaie."),true);}finally{b.disabled=false;}});
 loadApprovedComments();getClient().then(c=>c.channel("avb-mobile-comments").on("postgres_changes",{event:"*",schema:"public",table:"event_comments",filter:"event_id=eq."+EVENT_ID},loadApprovedComments).subscribe()).catch(()=>{});

 $("#question-form").addEventListener("submit",async e=>{e.preventDefault();const question=$("#question").value.trim(),first_name=$("#first-name").value.trim()||"Anonyme";if(!question){status("#status","Écris ta question avant de l’envoyer.",true);return;}const b=e.currentTarget.querySelector('button[type="submit"]');b.disabled=true;try{const c=await getClient(),r=await c.from("event_questions").insert({event_id:EVENT_ID,first_name,question});if(r.error)throw r.error;$("#question").value="";status("#status","Question envoyée ! Elle apparaît sur le site principal.",false);}catch(err){status("#status","Envoi impossible : "+(err.message||"vérifie Supabase."),true);}finally{b.disabled=false;}});
})();