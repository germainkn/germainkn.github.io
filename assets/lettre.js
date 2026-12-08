// Inscription à la lettre : envoi au prestataire depuis la page, sans quitter COSMIK ni afficher sa réponse brute.
const say = (status, kind, text) => { status.dataset.kind = kind; status.textContent = text; };
for (const form of document.querySelectorAll("form[data-signup]")) {
  const status = form.querySelector(".signup-status");
  const input = form.querySelector("input[type=email]");
  const trap = form.querySelector(".signup-trap");
  const button = form.querySelector("button[type=submit]");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    input.value = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value)) {
      say(status, "error", "Cette adresse ne semble pas valide. Vérifiez-la, puis recommencez.");
      input.focus();
      return;
    }
    button.disabled = true;
    say(status, "pending", "Envoi en cours…");
    try {
      const body = new URLSearchParams({ EMAIL: input.value, email_address_check: trap.value, locale: "fr" });
      const response = await fetch(form.dataset.signup + "?isAjax=1", { method: "POST", body, headers: { Accept: "application/json" } });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("refus");
      location.assign(form.dataset.next);
    } catch {
      say(status, "error", "L’inscription n’a pas pu être envoyée. Vérifiez votre connexion, puis recommencez.");
      button.disabled = false;
    }
  });
}
