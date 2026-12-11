(() => {
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const EVENT_ID = "avb-live";
  const mobileUrl = () => {
    const url = new URL("./mobile/", location.href);
    url.searchParams.set("event", EVENT_ID);
    url.searchParams.set("name", "À Vos Bible");
    return url.href;
  };
  const qrUrl = () => "https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=" + encodeURIComponent(mobileUrl());

  function syncHomeQr() {
    const image = $(".scan-card img");
    const link = $(".scan-card a");
    if (image) image.src = qrUrl();
    if (link) link.href = mobileUrl();
  }

  function getEventModal() {
    let modal = $("#event-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "event-modal";
    modal.className = "event-modal";
    modal.innerHTML =
      '<div class="event-dialog">' +
        '<button class="event-close" aria-label="Fermer">×</button>' +
        '<span class="eyebrow">ESPACE PARTICIPANT</span>' +
        '<h2>Le QR code permanent de À Vos Bible</h2>' +
        '<p>Les participants scannent ce code pour ouvrir directement l’espace mobile, envoyer leurs questions et partager leurs photos.</p>' +
        '<div class="event-result">' +
          '<img alt="QR code permanent" src="' + qrUrl() + '">' +
          '<b>À Vos Bible – Espace mobile</b>' +
          '<input readonly value="' + esc(mobileUrl()) + '" id="event-link">' +
          '<button class="btn ghost" id="copy-event">Copier le lien</button>' +
          '<a class="event-anchor" href="' + esc(mobileUrl()) + '" target="_blank" rel="noopener">Tester la page mobile ↗</a>' +
        '</div>' +
        '<small>Les questions reçues apparaissent sur cette page. Les photos sont visibles après validation.</small>' +
      '</div>';
    document.body.append(modal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest(".event-close")) modal.classList.remove("show");
    });
    modal.querySelector("#copy-event").addEventListener("click", async () => {
      const field = modal.querySelector("#event-link");
      try {
        await navigator.clipboard.writeText(mobileUrl());
        modal.querySelector("#copy-event").textContent = "Lien copié ✓";
      } catch {
        field.select();
      }
    });
    return modal;
  }

  function ensureQuestionPanel() {
    let panel = $("#avb-question-wall");
    const anchor = $(".event-callout");
    if (panel || !anchor) return panel;
    panel = document.createElement("section");
    panel.id = "avb-question-wall";
    panel.className = "sec question-wall";
    panel.innerHTML =
      '<div class="question-head"><div><span class="eyebrow">INTERACTIONS EN DIRECT</span>' +
      '<h2>💬 Questions des participants</h2><p>Les questions envoyées depuis les téléphones s’affichent automatiquement ici.</p></div>' +
      '<button class="btn ghost" data-refresh-questions>↻ Actualiser</button></div>' +
      '<div id="avb-question-status" role="status">Connexion à Supabase…</div>' +
      '<div id="avb-question-list" class="question-list"><p class="question-empty">Chargement des questions…</p></div>';
    anchor.after(panel);
    return panel;
  }

  function ensurePhotoPanel() {
    let panel = $("#avb-photo-wall");
    const anchor = $("#avb-question-wall");
    if (panel || !anchor) return panel;
    panel = document.createElement("section");
    panel.id = "avb-photo-wall";
    panel.className = "sec question-wall";
    panel.innerHTML =
      '<div class="question-head"><div><span class="eyebrow">SOUVENIRS DE LA RENCONTRE</span>' +
      '<h2>📸 Galerie photos</h2><p>Seules les photos approuvées par l’organisateur apparaissent dans cette galerie.</p></div>' +
      '<button class="btn ghost" data-refresh-photos>↻ Actualiser</button></div>' +
      '<div id="avb-photo-status" role="status">Chargement des photos…</div>' +
      '<div id="avb-photo-list" class="photo-wall-grid"><p class="question-empty">Aucune photo validée pour le moment.</p></div>';
    anchor.after(panel);
    return panel;
  }

  let supabase = null;
  let channel = null;
  let started = false;

  function setStatus(selector, message) {
    const element = $(selector);
    if (element) element.textContent = message;
  }

  async function loadQuestions() {
    if (!supabase) return;
    const result = await supabase.from("event_questions")
      .select("id,first_name,question,created_at")
      .eq("event_id", EVENT_ID)
      .order("created_at", { ascending: false })
      .limit(100);
    if (result.error) throw result.error;
    const list = $("#avb-question-list");
    if (!list) return;
    list.innerHTML = result.data.length
      ? result.data.map((item) =>
          '<article class="question-item"><div><b>' + esc(item.first_name || "Anonyme") + '</b>' +
          '<time>' + (item.created_at ? new Date(item.created_at).toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"}) : "") +
          '</time></div><p>' + esc(item.question) + '</p></article>'
        ).join("")
      : '<p class="question-empty">Aucune question pour le moment. Scanne le QR code et envoie ta première question !</p>';
    setStatus("#avb-question-status", "En direct · les nouvelles questions apparaissent automatiquement.");
  }

  async function loadPhotos() {
    if (!supabase) return;
    const result = await supabase.from("event_photos")
      .select("id,storage_path,original_name,created_at")
      .eq("event_id", EVENT_ID)
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(80);
    if (result.error) throw result.error;
    const list = $("#avb-photo-list");
    if (!list) return;
    if (!result.data.length) {
      list.innerHTML = '<p class="question-empty">Aucune photo validée pour le moment.</p>';
      setStatus("#avb-photo-status", "Les photos validées apparaîtront ici.");
      return;
    }
    const bucket = (window.AVB_SUPABASE && window.AVB_SUPABASE.bucket) || "event-photos";
    const cards = await Promise.all(result.data.map(async (photo) => {
      const signed = await supabase.storage.from(bucket).createSignedUrl(photo.storage_path, 3600);
      if (signed.error || !signed.data) return "";
      return '<figure class="approved-photo"><img loading="lazy" src="' + esc(signed.data.signedUrl) +
        '" alt="Photo partagée lors de À Vos Bible"><figcaption>' +
        esc(photo.original_name || "Souvenir de la rencontre") + '</figcaption></figure>';
    }));
    list.innerHTML = cards.filter(Boolean).join("") ||
      '<p class="question-empty">Les photos validées ne sont pas accessibles pour le moment.</p>';
    setStatus("#avb-photo-status", "Galerie mise à jour · " + result.data.length + " photo(s) validée(s).");
  }

  async function connectSupabase() {
    const config = window.AVB_SUPABASE || {};
    if (!config.url || !config.anonKey) {
      setStatus("#avb-question-status", "Configuration Supabase manquante dans js/supabase-config.js.");
      setStatus("#avb-photo-status", "Configuration Supabase manquante dans js/supabase-config.js.");
      return;
    }
    try {
      const module = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      supabase = module.createClient(config.url, config.anonKey);
      await Promise.all([loadQuestions(), loadPhotos()]);
      if (channel) await supabase.removeChannel(channel);
      channel = supabase.channel("avb-live-website")
        .on("postgres_changes", {event:"*", schema:"public", table:"event_questions", filter:"event_id=eq.avb-live"}, () => {
          loadQuestions().catch((error) => setStatus("#avb-question-status", "Erreur de lecture : " + error.message));
        })
        .on("postgres_changes", {event:"*", schema:"public", table:"event_photos", filter:"event_id=eq.avb-live"}, () => {
          loadPhotos().catch((error) => setStatus("#avb-photo-status", "Erreur de galerie : " + error.message));
        })
        .subscribe((status) => {
          if (status === "SUBSCRIBED") {
            setStatus("#avb-question-status", "Connecté en direct · les prochaines questions s’afficheront automatiquement.");
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            setStatus("#avb-question-status", "Connexion temps réel interrompue. Actualise la page.");
          }
        });
    } catch (error) {
      setStatus("#avb-question-status", "Connexion Supabase impossible : " + (error.message || "vérifie la configuration et les règles RLS."));
      setStatus("#avb-photo-status", "Galerie indisponible : " + (error.message || "vérifie la configuration Supabase."));
    }
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-event-open]")) getEventModal().classList.add("show");
    if (event.target.closest("[data-refresh-questions]")) {
      loadQuestions().catch((error) => setStatus("#avb-question-status", "Erreur : " + error.message));
    }
    if (event.target.closest("[data-refresh-photos]")) {
      loadPhotos().catch((error) => setStatus("#avb-photo-status", "Erreur : " + error.message));
    }
  });

  function ensureHomeWidgets() {
    if (!ensureQuestionPanel()) return;
    ensurePhotoPanel();
    syncHomeQr();
    if (!started) {
      started = true;
      connectSupabase();
    }
  }

  ensureHomeWidgets();
  const view = $("#view");
  if (view) new MutationObserver(ensureHomeWidgets).observe(view, {childList:true, subtree:true});
  window.addEventListener("focus", () => {
    if (supabase && $("#avb-question-wall")) {
      loadQuestions().catch(() => {});
      loadPhotos().catch(() => {});
    }
  });
})();
