(() => {
  const $ = (selector) => document.querySelector(selector);
  const params = new URLSearchParams(location.search);
  const EVENT_ID = params.get("event") === "avb-live" ? "avb-live" : "avb-live";
  const eventName = params.get("name") || "À Vos Bible";
  const config = window.AVB_SUPABASE || {};
  let selectedFiles = [];
  let clientPromise = null;

  $("#event-title").textContent = eventName;
  document.title = eventName + " – À Vos Bible";

  function status(selector, message, isError) {
    const element = $(selector);
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("status-error", !!isError);
    element.classList.toggle("status-success", !isError && !!message);
  }

  async function getClient() {
    if (!config.url || !config.anonKey) throw new Error("La connexion Supabase n’est pas encore configurée.");
    if (!clientPromise) {
      clientPromise = import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm")
        .then((module) => module.createClient(config.url, config.anonKey));
    }
    return clientPromise;
  }

  async function decodeImage(file) {
    if ("createImageBitmap" in window) {
      try {
        const bitmap = await createImageBitmap(file);
        return {image: bitmap, width: bitmap.width, height: bitmap.height, cleanup: () => bitmap.close && bitmap.close()};
      } catch (_) {}
    }
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Cette photo ne peut pas être lue par le navigateur. Essaie une photo JPG ou PNG."));
      image.src = objectUrl;
    });
    return {image, width: image.naturalWidth, height: image.naturalHeight, cleanup: () => URL.revokeObjectURL(objectUrl)};
  }

  async function compressPhoto(file) {
    const decoded = await decodeImage(file);
    try {
      const maxSide = 1920;
      const scale = Math.min(1, maxSide / decoded.width, maxSide / decoded.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(decoded.width * scale));
      canvas.height = Math.max(1, Math.round(decoded.height * scale));
      const context = canvas.getContext("2d", {alpha:false});
      if (!context) throw new Error("Impossible de préparer cette photo sur cet appareil.");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(decoded.image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
      if (!blob) throw new Error("La compression de la photo a échoué.");
      if (blob.size > 10 * 1024 * 1024) throw new Error("Cette photo dépasse encore la limite de 10 Mo après compression.");
      return blob;
    } finally {
      decoded.cleanup();
    }
  }

  function refreshPreviews() {
    const preview = $("#photo-preview");
    preview.innerHTML = "";
    selectedFiles.forEach((file) => {
      const image = document.createElement("img");
      image.alt = "Aperçu de la photo sélectionnée";
      image.src = URL.createObjectURL(file);
      preview.append(image);
    });
    status("#photo-status", selectedFiles.length ? selectedFiles.length + " photo(s) sélectionnée(s)." : "", false);
  }

  $("#photo-input").addEventListener("change", (event) => {
    selectedFiles = Array.from(event.target.files || []).slice(0, 8);
    refreshPreviews();
    if ((event.target.files || []).length > 8) status("#photo-status", "Maximum 8 photos par envoi.", true);
  });

  $("#send-photos").addEventListener("click", async () => {
    if (!selectedFiles.length) {
      status("#photo-status", "Choisis au moins une photo avant l’envoi.", true);
      return;
    }
    const button = $("#send-photos");
    button.disabled = true;
    try {
      const client = await getClient();
      for (let index = 0; index < selectedFiles.length; index += 1) {
        const original = selectedFiles[index];
        status("#photo-status", "Préparation et envoi de la photo " + (index + 1) + "/" + selectedFiles.length + "…", false);
        const blob = await compressPhoto(original);
        const randomPart = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2);
        const storagePath = EVENT_ID + "/" + randomPart + ".jpg";
        const upload = await client.storage.from(config.bucket || "event-photos").upload(storagePath, blob, {
          contentType: "image/jpeg",
          cacheControl: "3600",
          upsert: false
        });
        if (upload.error) throw upload.error;
        const insert = await client.from("event_photos").insert({
          event_id: EVENT_ID,
          storage_path: storagePath,
          original_name: original.name,
          approved: true
        });
        if (insert.error) throw insert.error;
      }
      selectedFiles = [];
      $("#photo-input").value = "";
      $("#photo-preview").innerHTML = "";
      status("#photo-status", "Photos envoyées avec succès ! Elles seront visibles dans la galerie après validation de l’équipe.", false);
    } catch (error) {
      status("#photo-status", "Envoi impossible : " + (error.message || "vérifie le bucket event-photos, les formats JPEG/PNG/WebP et les règles Storage/RLS."), true);
    } finally {
      button.disabled = false;
    }
  });

  $("#question-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = $("#question").value.trim();
    const firstName = $("#first-name").value.trim() || "Anonyme";
    if (!question) {
      status("#status", "Écris ta question avant de l’envoyer.", true);
      return;
    }
    const button = event.currentTarget.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const client = await getClient();
      const result = await client.from("event_questions").insert({
        event_id: EVENT_ID,
        first_name: firstName,
        question
      });
      if (result.error) throw result.error;
      $("#question").value = "";
      status("#status", "Question envoyée ! Elle apparaît sur le site principal.", false);
    } catch (error) {
      status("#status", "Envoi impossible : " + (error.message || "vérifie la connexion Supabase et les autorisations."), true);
    } finally {
      button.disabled = false;
    }
  });
})();
