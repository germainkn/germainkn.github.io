import { english } from "./messages-en.mjs";

export const marketing = {
  fr: { position: "Le média libre et alternatif boosté à l’IA.", identity: "Libre. Alternatif. Pro-IA.",
    verbs: "Lisez. Questionnez. Explorez. Agissez." },
  en: { position: "Independent media. Powered by AI.", identity: "Independent. Alternative. Pro-AI.",
    verbs: "Read. Question. Explore. Act." }
};
export const languageOfDocument = () => globalThis.document?.documentElement.lang === "en" ? "en" : "fr";
export function translator(language = languageOfDocument()) {
  return (key, ...values) => {
    const message = language === "en" && Object.hasOwn(english, key) ? english[key] : key;
    return message.replace(/\{(\d+)\}/g, (token, index) => values[index] ?? token);
  };
}
export const ui = (key, ...values) => translator()(key, ...values);
