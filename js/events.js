(() => {
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
  const EVENT_ID = "avb-live";
  const config = window.AVB_SUPABASE || {};
  const READ_KEY = "avb-question-read-v1";
  let supabase = null;
  let channel = null;
  let loaded = false;
  let questions = [];
  let toastTimer = null;
  let organizerAuthorized = false;

  const mobileUrl = () => {
    // Chemin relatif à la racine du site : fonctionne aussi sur GitHub Pages
    // lorsque le dépôt est publié sous /a-vos-bible/ ou un autre sous-chemin.
    const url = new URL("mobile/", document.baseURI || location.href);
    url.searchParams.set("event", EVENT_ID);
    url.searchParams.set("name", "À Vos Bibles");
    return url.href;
  };
  const qrUrl = () => "https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=" + encodeURIComponent(mobileUrl());

  function readIds() {
    try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]").map(String)); }
    catch (_) { return new Set(); }
  }
  function saveRead(ids) {
    try { localStorage.setItem(READ_KEY, JSON.stringify([...ids].slice(-500))); } catch (_) {}
  }
  function unreadCount() {
    const read = readIds();
    return questions.filter((item) => !read.has(String(item.id))).length;
  }
  function ensureQuestionUI() {
    if ($("#avb-question-launcher")) return;
    const launcher = document.createElement("button");
    launcher.id = "avb-question-launcher";
    launcher.type = "button";
    launcher.innerHTML = '💬 Questions <span id="avb-question-count">0</span>';
    launcher.setAttribute("aria-label", "Ouvrir les questions des participants");
    document.body.append(launcher);

    const liveRail = document.createElement("aside");
    liveRail.id = "avb-live-rail";
    liveRail.innerHTML = '<header class="avb-rail-grip"><span><span class="avb-drag-symbol">⠿</span> 🔴 QUESTIONS EN DIRECT <small>Glisser pour déplacer</small></span><div class="avb-rail-actions"><b id="avb-rail-count">0</b><button type="button" id="avb-rail-reset" title="Replacer le panneau">↺</button></div></header><section class="avb-rail-section"><h3>💬 Questions du public</h3><div id="avb-rail-list"><p>En attente des questions…</p></div><button type="button" id="avb-rail-all">Toutes les questions</button></section>';
    document.body.append(liveRail);
    // Le panneau peut être déplacé librement et sa position est mémorisée sur cet appareil.
    const positionKey = "avb-live-rail-position-v1";
    const grip = liveRail.querySelector(".avb-rail-grip");
    const applySavedPosition = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(positionKey) || "null");
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          liveRail.style.left = Math.max(0, Math.min(saved.x, innerWidth - liveRail.offsetWidth)) + "px";
          liveRail.style.top = Math.max(0, Math.min(saved.y, innerHeight - 90)) + "px";
          liveRail.style.right = "auto"; liveRail.style.bottom = "auto"; liveRail.style.transform = "none";
        }
      } catch (_) {}
    };
    const resetPosition = () => {
      liveRail.style.left = ""; liveRail.style.top = ""; liveRail.style.right = ""; liveRail.style.bottom = ""; liveRail.style.transform = "";
      try { localStorage.removeItem(positionKey); } catch (_) {}
    };
    let drag = null;
    grip.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      const rect = liveRail.getBoundingClientRect();
      drag = { id:event.pointerId, dx:event.clientX-rect.left, dy:event.clientY-rect.top };
      liveRail.style.left = rect.left + "px"; liveRail.style.top = rect.top + "px";
      liveRail.style.right = "auto"; liveRail.style.bottom = "auto"; liveRail.style.transform = "none";
      grip.setPointerCapture(event.pointerId);
      liveRail.classList.add("avb-is-dragging");
      event.preventDefault();
    });
    grip.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const x = Math.max(0, Math.min(innerWidth-liveRail.offsetWidth, event.clientX-drag.dx));
      const y = Math.max(0, Math.min(innerHeight-liveRail.offsetHeight, event.clientY-drag.dy));
      liveRail.style.left = x + "px"; liveRail.style.top = y + "px";
    });
    const stopDrag = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null; liveRail.classList.remove("avb-is-dragging");
      try { localStorage.setItem(positionKey, JSON.stringify({x:liveRail.offsetLeft,y:liveRail.offsetTop})); } catch (_) {}
    };
    grip.addEventListener("pointerup", stopDrag);
    grip.addEventListener("pointercancel", stopDrag);
    $("#avb-rail-reset").addEventListener("click", resetPosition);
    window.addEventListener("resize", applySavedPosition);
    requestAnimationFrame(applySavedPosition);
    $("#avb-rail-all").addEventListener("click", openQuestions);


    const drawer = document.createElement("aside");
    drawer.id = "avb-question-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="avb-drawer-backdrop" data-close-questions></div>' +
      '<section class="avb-drawer-card" role="status" aria-live="polite" aria-labelledby="avb-drawer-title">' +
        '<header class="avb-drawer-head"><div><span class="eyebrow">ESPACE ORGANISATEUR</span><h2 id="avb-drawer-title">💬 Questions des participants</h2><p>Les nouvelles questions arrivent ici, même pendant un jeu.</p></div>' +
        '<button type="button" class="avb-drawer-close" data-close-questions aria-label="Fermer">×</button></header>' +
        '<div class="avb-drawer-tools"><span id="avb-question-live-status" role="status">Connexion…</span><button type="button" class="btn ghost" id="avb-refresh-questions">↻ Actualiser</button></div>' +
        '<div id="avb-question-list" class="avb-question-list"><p class="question-empty">Chargement des questions…</p></div>' +
      '</section>';
    document.body.append(drawer);

    const toast = document.createElement("div");
    toast.id = "avb-live-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);

    launcher.addEventListener("click", openQuestions);
    drawer.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-questions]")) closeQuestions();
    });
    $("#avb-refresh-questions").addEventListener("click", () => loadQuestions().catch(showReadError));
  }
  function openQuestions() {
    const drawer = $("#avb-question-drawer");
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    const ids = readIds();
    questions.forEach((item) => ids.add(String(item.id)));
    saveRead(ids);
    renderQuestions();
    updateLauncher();
  }
  function closeQuestions() {
    const drawer = $("#avb-question-drawer");
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  function updateLauncher() {
    const count = $("#avb-question-count");
    const launcher = $("#avb-question-launcher");
    if (count) count.textContent = String(unreadCount());
    if (launcher) launcher.classList.toggle("has-unread", unreadCount() > 0);
  }
  function renderQuestions() {
    const rail = $("#avb-rail-list");
    const railCount = $("#avb-rail-count");
    if (rail) {
      const latest = questions.slice(0, 6);
      rail.innerHTML = latest.length ? latest.map((item) =>
        '<article class="avb-rail-item"><b>' + esc(item.first_name || "Anonyme") + '</b><time>' +
        (item.created_at ? new Date(item.created_at).toLocaleTimeString("fr-FR", {hour:"2-digit",minute:"2-digit"}) : "") +
        '</time><p>' + esc(item.question) + '</p></article>'
      ).join("") : '<p class="avb-rail-empty">Les questions du public apparaîtront ici pendant le jeu.</p>';
    }
    if (railCount) railCount.textContent = String(questions.length);
    const list = $("#avb-question-list");
    if (!list) return;
    if (!questions.length) {
      list.innerHTML = '<p class="question-empty">Aucune question pour le moment. Les questions envoyées depuis le QR code apparaîtront ici.</p>';
      updateLauncher();
      return;
    }
    const read = readIds();
    list.innerHTML = questions.map((item) =>
      '<article class="avb-question-card ' + (read.has(String(item.id)) ? "" : "is-new") + '">' +
        '<div class="avb-question-meta"><b>' + esc(item.first_name || "Anonyme") + '</b><time>' +
        (item.created_at ? new Date(item.created_at).toLocaleString("fr-FR", {day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}) : "") +
        '</time><span class="avb-new-tag">' + (read.has(String(item.id)) ? "Reçue" : "Nouvelle") + '</span></div>' +
        '<p>' + esc(item.question) + '</p>' +
      '</article>'
    ).join("");
    updateLauncher();
  }
  function goToPhotoGallery() {
    const gallery = $("#avb-photo-wall");
    if (gallery) gallery.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function showToast(item) {
    const toast = $("#avb-live-toast");
    if (!toast) return;
    toast.innerHTML = '<span class="avb-toast-icon">💬</span><div><b>Nouvelle question · ' +
      esc(item.first_name || "Anonyme") + '</b><p>' + esc(item.question) + '</p><button type="button" id="avb-toast-open">Voir les questions</button></div><button type="button" class="avb-toast-x" aria-label="Fermer">×</button>';
    toast.classList.add("is-visible");
    const open = $("#avb-toast-open");
    if (open) open.addEventListener("click", openQuestions);
    const close = toast.querySelector(".avb-toast-x");
    if (close) close.addEventListener("click", () => toast.classList.remove("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 11000);
  }
  // Bulles plein écran : médias et commentaires apparaissent au-dessus de toutes les pages et de tous les jeux.
  let liveBubbleQueue = [];
  let liveBubbleBusy = false;
  let liveBubbleTimer = null;
  function ensureLiveBubble() {
    if ($("#avb-live-bubble-stage")) return;
    const stage = document.createElement("div");
    stage.id = "avb-live-bubble-stage";
    stage.setAttribute("aria-live", "polite");
    stage.setAttribute("aria-label", "Publications en direct");
    stage.innerHTML = '<div class="avb-live-bubble-backdrop"></div><section class="avb-live-bubble-card" role="dialog" aria-modal="true"><button type="button" class="avb-live-bubble-close" aria-label="Fermer">×</button><div class="avb-live-bubble-content"></div><div class="avb-live-bubble-progress"><span></span></div></section>';
    document.body.append(stage);
    stage.querySelector(".avb-live-bubble-close").addEventListener("click", closeLiveBubble);
    stage.querySelector(".avb-live-bubble-backdrop").addEventListener("click", closeLiveBubble);
  }
  function closeLiveBubble() {
    const stage = $("#avb-live-bubble-stage");
    if (liveBubbleTimer) clearTimeout(liveBubbleTimer);
    liveBubbleTimer = null;
    if (stage) stage.classList.remove("is-visible");
    liveBubbleBusy = false;
    setTimeout(showNextLiveBubble, 180);
  }
  function queueLiveBubble(item) {
    liveBubbleQueue.push(item);
    if (liveBubbleQueue.length > 30) liveBubbleQueue.shift();
    showNextLiveBubble();
  }
  function showNextLiveBubble() {
    if (liveBubbleBusy || !liveBubbleQueue.length) return;
    const item = liveBubbleQueue.shift();
    const stage = $("#avb-live-bubble-stage");
    if (!stage) return;
    const content = stage.querySelector(".avb-live-bubble-content");
    const name = esc(item.name || "Participant");
    if (item.type === "comment") {
      content.innerHTML = '<div class="avb-live-bubble-kicker">💬 NOUVEAU COMMENTAIRE</div><div class="avb-live-bubble-avatar">💬</div><b class="avb-live-bubble-name">' + name + '</b><p class="avb-live-bubble-message">' + esc(item.text || "") + '</p><small>À Vos Bibles · En direct</small>';
    } else {
      const bucket = config.bucket || "event-photos";
      const mediaUrl = supabase.storage.from(bucket).getPublicUrl(item.storage_path).data.publicUrl;
      const title = esc(item.original_name || (item.media_type === "video" ? "Vidéo partagée" : "Photo partagée"));
      const media = item.media_type === "video"
        ? '<video class="avb-live-bubble-media" controls autoplay muted playsinline><source src="' + esc(mediaUrl) + '" type="' + esc(item.content_type || "video/mp4") + '"></video>'
        : '<img class="avb-live-bubble-media" src="' + esc(mediaUrl) + '" alt="Photo envoyée par un participant">';
      content.innerHTML = '<div class="avb-live-bubble-kicker">✨ NOUVEAU SOUVENIR PARTAGÉ</div>' + media + '<b class="avb-live-bubble-name">' + title + '</b><small>À Vos Bibles · En direct</small>';
    }
    liveBubbleBusy = true;
    stage.classList.add("is-visible");
    if (window.AVBSound) window.AVBSound.play(item.type === "comment" ? "notification" : "photo");
    const video = content.querySelector("video");
    if (video) {
      video.addEventListener("ended", closeLiveBubble, {once:true});
      liveBubbleTimer = setTimeout(closeLiveBubble, 30000);
    } else {
      liveBubbleTimer = setTimeout(closeLiveBubble, item.type === "comment" ? 8500 : 11000);
    }
  }

  function showReadError(error) {
    const status = $("#avb-question-live-status");
    if (status) status.textContent = "Impossible de charger les questions : " + (error.message || "erreur inconnue");
  }
  async function loadQuestions() {
    if (!supabase) return;
    const result = await supabase.from("event_questions")
      .select("id,first_name,question,created_at")
      .eq("event_id", EVENT_ID)
      .order("created_at", {ascending:false})
      .limit(100);
    if (result.error) throw result.error;
    questions = result.data || [];
    renderQuestions();
    const status = $("#avb-question-live-status");
    if (status) status.textContent = "En direct · " + questions.length + " question(s) reçue(s)";
  }
  function syncHomeQr() {
    const image = $(".scan-card img");
    const link = $(".scan-card a");
    if (image) image.src = qrUrl();
    if (link) link.href = mobileUrl();
  }
  function ensurePhotoPanel() {
    const anchor = $(".event-callout") || $(".hub") || $(".land") || $("#view");
    if (!anchor || $("#avb-photo-wall")) return;
    const panel = document.createElement("section");
    panel.id = "avb-photo-wall";
    panel.className = "sec question-wall";
    panel.innerHTML =
      '<div class="question-head"><div><span class="eyebrow">SOUVENIRS DE LA RENCONTRE</span><h2>📸🎥 Galerie photos et vidéos</h2><p>Retrouve les photos et vidéos partagées pendant la rencontre.</p></div><div class="avb-gallery-head-actions"><span class="avb-gallery-count">SOUVENIRS</span><button type="button" class="btn ghost" id="avb-gallery-toggle" aria-expanded="false">Ouvrir la galerie ↓</button></div></div>' +
      '<div class="avb-gallery-content" hidden><div class="avb-gallery-admin"><label for="avb-organizer-email">Gestion organisateur</label><div class="avb-gallery-login"><input id="avb-organizer-email" type="email" autocomplete="email" placeholder="Ton adresse e-mail organisateur"><button type="button" class="btn ghost" id="avb-organizer-login">Recevoir mon lien de connexion</button></div><p id="avb-organizer-status" role="status">Connecte-toi avec l’adresse autorisée pour afficher les boutons de suppression.</p></div>' +
      '<div id="avb-photo-status" role="status">Chargement des photos…</div><div id="avb-photo-list" class="photo-wall-grid"><p class="question-empty">Aucune photo validée pour le moment.</p></div></div>';
    anchor.after(panel);
    const toggle = panel.querySelector("#avb-gallery-toggle");
    const content = panel.querySelector(".avb-gallery-content");
    const openGallery = () => {
      content.hidden = false;
      panel.classList.add("is-expanded");
      toggle.textContent = "Fermer la galerie ↑";
      toggle.setAttribute("aria-expanded", "true");
      panel.scrollIntoView({behavior:"smooth",block:"start"});
    };
    toggle.addEventListener("click", () => {
      const open = !content.hidden;
      content.hidden = open;
      panel.classList.toggle("is-expanded", !open);
      toggle.textContent = open ? "Ouvrir la galerie ↓" : "Fermer la galerie ↑";
      toggle.setAttribute("aria-expanded", String(!open));
      if (!open) panel.scrollIntoView({behavior:"smooth",block:"start"});
    });
    const shortcut = document.createElement("button");
    shortcut.type = "button";
    shortcut.className = "avb-gallery-shortcut";
    shortcut.innerHTML = '<span class="avb-gallery-shortcut-icon">📸🎥</span><span><b>Galerie photos et vidéos</b><small>Accéder directement aux souvenirs</small></span><span class="avb-gallery-shortcut-arrow">↓</span>';
    shortcut.addEventListener("click", openGallery);
    const hub = $(".hub");
    if (hub) hub.append(shortcut);
    if (!$("#avb-photo-lightbox")) {
      const lightbox = document.createElement("div");
      lightbox.id = "avb-photo-lightbox";
      lightbox.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt="Photo en grand format">';
      document.body.append(lightbox);
      lightbox.addEventListener("click", () => lightbox.classList.remove("show"));
    }
  }
  let lastPhotosLoad = 0;
  async function loadPhotos(force = false) {
    const now = Date.now();
    if (!force && now - lastPhotosLoad < 15000) return;
    lastPhotosLoad = now;
    if (!supabase) return;
    const result = await supabase.from("event_photos")
      .select("id,storage_path,original_name,created_at,media_type,content_type,file_size")
      .eq("event_id", EVENT_ID).eq("approved", true)
      .order("created_at", {ascending:false}).limit(80);
    if (result.error) throw result.error;
    const list = $("#avb-photo-list");
    if (!result.data.length) {
      if (list) list.innerHTML = '<p class="question-empty">Aucune photo validée pour le moment.</p>';
      return;
    }
    const bucket = config.bucket || "event-photos";
    const cards = await Promise.all(result.data.slice(0, 8).map(async (photo) => {
      const publicFile = supabase.storage.from(bucket).getPublicUrl(photo.storage_path);
      const photoUrl = publicFile && publicFile.data ? publicFile.data.publicUrl : "";
      if (!photoUrl) return "";
      const safeUrl = esc(photoUrl);
      const safeName = esc(photo.original_name || "Souvenir de la rencontre");
      const deleteButton = organizerAuthorized ? '<div class="avb-media-actions"><button type="button" class="avb-delete-media" data-delete-media-id="' + esc(photo.id) + '" aria-label="Supprimer ce média"><span aria-hidden="true">🗑️</span> Supprimer</button></div>' : "";
      if (photo.media_type === "video") return '<figure class="approved-photo approved-video"><video class="avb-gallery-video" controls playsinline preload="metadata"><source src="' + safeUrl + '" type="' + esc(photo.content_type || "video/mp4") + '">Ton navigateur ne peut pas lire cette vidéo.</video><p class="avb-video-error" hidden>Cette vidéo ne peut pas être lue dans ce navigateur. Le format MOV/codec de cette vidéo n’est pas compatible. Réexporte-la en MP4 (H.264), puis renvoie-la.</p><a class="avb-video-download" href="' + safeUrl + '" download>⬇ Télécharger la vidéo originale</a><figcaption>🎥 ' + safeName + '</figcaption>' + deleteButton + '</figure>';
      return '<figure class="approved-photo"><button type="button" class="avb-photo-open" data-photo-url="' + safeUrl + '" aria-label="Agrandir la photo"><img loading="lazy" decoding="async" src="' + safeUrl + '" alt="Photo de la rencontre"></button><figcaption>📸 ' + safeName + '</figcaption>' + deleteButton + '</figure>';
    }));
    const renderedCards = cards.filter(Boolean);
    if (list) list.innerHTML = renderedCards.join("") || '<p class="question-empty">Les photos validées ne sont pas accessibles pour le moment.</p>';
    const status = $("#avb-photo-status");
    if (status) status.textContent = "Galerie mise à jour · " + result.data.length + " photo(s) validée(s).";
  }
  function getEventModal() {
    let modal = $("#event-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "event-modal";
    modal.className = "event-modal";
    modal.innerHTML =
      '<div class="event-dialog"><button class="event-close" aria-label="Fermer">×</button><span class="eyebrow">ESPACE PARTICIPANT</span><h2>Le QR code permanent de À Vos Bibles</h2><p>Les participants scannent ce code pour ouvrir directement l’espace mobile, envoyer leurs questions et partager leurs photos.</p>' +
      '<div class="event-result"><img alt="QR code permanent" src="' + qrUrl() + '"><b>À Vos Bibles – Espace mobile</b><input readonly value="' + esc(mobileUrl()) + '" id="event-link"><button class="btn ghost" id="copy-event">Copier le lien</button><a class="event-anchor" href="' + esc(mobileUrl()) + '" target="_blank" rel="noopener">Tester la page mobile ↗</a></div></div>';
    document.body.append(modal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest(".event-close")) modal.classList.remove("show");
    });
    modal.querySelector("#copy-event").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(mobileUrl());
        modal.querySelector("#copy-event").textContent = "Lien copié ✓";
      } catch (_) {
        const field = modal.querySelector("#event-link"); field.select();
      }
    });
    return modal;
  }
  async function checkOrganizer() {
    if (!supabase) return false;
    const result = await supabase.functions.invoke("delete-event-media", { body: { action: "check" } });
    organizerAuthorized = !result.error && result.data && result.data.authorized === true;
    const status = $("#avb-organizer-status");
    if (status) status.textContent = organizerAuthorized ? "Connecté comme organisateur · les boutons de suppression sont activés." : (result.data && result.data.error) || "Compte non autorisé.";
    return organizerAuthorized;
  }
  async function sendOrganizerLink() {
    if (!supabase) return;
    const field = $("#avb-organizer-email");
    const email = field && field.value.trim();
    const status = $("#avb-organizer-status");
    if (!email) { if (status) status.textContent = "Saisis ton adresse e-mail."; return; }
    const result = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: location.href } });
    if (status) status.textContent = result.error ? result.error.message : "Lien de connexion envoyé. Ouvre le mail sur cet appareil.";
  }
  async function deleteMedia(id, button) {
    if (!supabase) return;
    if (!organizerAuthorized) {
      const status = $("#avb-organizer-status");
      if (status) status.textContent = "Connecte-toi avec le compte organisateur autorisé avant de supprimer.";
      return;
    }
    if (!confirm("Supprimer définitivement cette photo ou cette vidéo ? Cette action est irréversible.")) return;
    button.disabled = true;
    const result = await supabase.functions.invoke("delete-event-media", { body: { media_id: id } });
    if (result.error || !result.data || !result.data.success) {
      button.disabled = false;
      alert((result.data && result.data.error) || (result.error && result.error.message) || "Suppression impossible.");
      return;
    }
    await loadPhotos(true);
  }
  async function connect() {
    if (!config.url || !config.anonKey) {
      const status = $("#avb-question-live-status");
      if (status) status.textContent = "Configuration Supabase manquante.";
      return;
    }
    try {
      const module = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      supabase = module.createClient(config.url, config.anonKey);
      await Promise.all([loadQuestions(), loadPhotos()]);
      const sessionResult = await supabase.auth.getSession();
      if (sessionResult.data && sessionResult.data.session) { await checkOrganizer(); await loadPhotos(); }
      supabase.auth.onAuthStateChange(async (_event, session) => {
        organizerAuthorized = false;
        if (session) await checkOrganizer();
        await loadPhotos().catch(() => {});
      });
      const loginButton = $("#avb-organizer-login");
      if (loginButton) loginButton.addEventListener("click", sendOrganizerLink);
      channel = supabase.channel("avb-live-question-overlay")
        .on("postgres_changes", {event:"INSERT",schema:"public",table:"event_questions",filter:"event_id=eq.avb-live"}, (payload) => {
          const item = payload.new;
          if (!item) return;
          questions = [item, ...questions.filter((q) => String(q.id) !== String(item.id))].slice(0,100);
          renderQuestions();
          showToast(item);
          if (window.AVBSound) window.AVBSound.play("notification");
        })
        .on("postgres_changes", {event:"UPDATE",schema:"public",table:"event_questions",filter:"event_id=eq.avb-live"}, () => loadQuestions().catch(showReadError))
        .on("postgres_changes", {event:"INSERT",schema:"public",table:"event_photos",filter:"event_id=eq.avb-live"}, (payload) => { if (payload.new && payload.new.approved === true) queueLiveBubble({type:"media",...payload.new}); loadPhotos(true).catch(() => {}); })
        .on("postgres_changes", {event:"INSERT",schema:"public",table:"event_comments",filter:"event_id=eq.avb-live"}, (payload) => { if (payload.new && payload.new.approved === true) queueLiveBubble({type:"comment",name:payload.new.first_name,text:payload.new.comment}); })
        .subscribe((status) => {
          const el = $("#avb-question-live-status");
          if (el && status === "SUBSCRIBED") el.textContent = "Connecté en direct · prêt à recevoir les questions.";
          if (el && (status === "CHANNEL_ERROR" || status === "TIMED_OUT")) el.textContent = "Connexion interrompue. Actualise la page.";
        });
    } catch (error) {
      const status = $("#avb-question-live-status");
      if (status) status.textContent = "Connexion impossible : " + (error.message || "vérifie Supabase.");
    }
  }

  ensureQuestionUI();
  ensureLiveBubble();
  ensurePhotoPanel();
  syncHomeQr();
  const gameObserver = new MutationObserver(() => {
    document.body.classList.add("avb-live-ui");
  });
  const gameView = $("#view");
  if (gameView) {
    gameObserver.observe(gameView, {childList:true,subtree:true});
    document.body.classList.add("avb-live-ui");
  }
  document.addEventListener("error", (event) => {
    const video = event.target;
    if (!video.matches || !video.matches(".avb-gallery-video")) return;
    const message = video.parentElement.querySelector(".avb-video-error");
    if (message) message.hidden = false;
  }, true);
  document.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-media-id]");
    if (deleteButton) { deleteMedia(deleteButton.dataset.deleteMediaId, deleteButton).catch((error) => alert(error.message || "Erreur de suppression.")); return; }
    const photoButton = event.target.closest(".avb-photo-open");
    if (photoButton) {
      const lightbox = $("#avb-photo-lightbox");
      const image = lightbox && lightbox.querySelector("img");
      if (image) image.src = photoButton.dataset.photoUrl;
      if (lightbox) lightbox.classList.add("show");
    }
    if (event.target.closest("[data-event-open]")) getEventModal().classList.add("show");
    if (event.target.closest("[data-refresh-photos]")) loadPhotos(true).catch(() => {});
  });
  const view = $("#view");
  if (view) new MutationObserver(() => {
    syncHomeQr();
    ensurePhotoPanel();
  }).observe(view, {childList:true,subtree:true});
  syncHomeQr();
  connect();
  window.addEventListener("focus", () => {
    if (supabase) { loadQuestions().catch(showReadError); }
  });
})();