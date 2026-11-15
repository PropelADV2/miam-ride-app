// Miam Ride : envoie par e-mail et par SMS le code d'accès d'un boulanger partenaire.
// ÉTAT : écrit, PAS ENCORE ACTIVÉ. Tant que le secret SEND_ENABLED n'est pas à "1", la fonction répond « pas encore activé »
// et n'envoie rien. Mise en route : voir serveur/README.md, section « Envoi du code par e-mail et SMS ».
//
// Appelée par la page partenaires.html avec { key, id, code } :
//   key  = mot de passe administrateur (celui de import-places.sql)
//   id   = identifiant du partenaire, code = code qui vient d'être généré
// Les coordonnées (e-mail, téléphone) sont lues dans la table `partners`, jamais envoyées par la page.
//
// Secrets à définir dans Supabase › Edge Functions › Secrets (aucun n'est dans le code) :
//   SEND_ENABLED        "1" pour activer
//   BREVO_API_KEY       clé API Brevo (e-mail + SMS)
//   MAIL_FROM_EMAIL     adresse d'expédition validée chez Brevo, ex. contact@tondomaine.fr
//   MAIL_FROM_NAME      (facultatif) "Miam Ride"
//   SMS_SENDER          (facultatif) nom affiché, 11 caractères max, sans espace ni accent : "MiamRide"
//   PARTNER_PAGE_URL    (facultatif) adresse où le boulanger ouvre partenaires.html
//   SEND_EMAIL / SEND_SMS  (facultatif) "0" pour couper un des deux canaux
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

async function sha256hex(t: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const env = (k: string) => Deno.env.get(k) ?? "";

/** +33612345678 ou 0612345678 -> 33612345678 (format attendu par Brevo) */
function phoneForBrevo(p: string): string | null {
  let s = p.replace(/[\s.\-()]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("0")) s = "+33" + s.slice(1);
  if (!/^\+\d{9,15}$/.test(s)) return null;
  return s.slice(1);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return json({ ok: false, message: "méthode refusée" }, 405);

  if (env("SEND_ENABLED") !== "1") {
    return json({ ok: false, disabled: true, message: "Envoi par e-mail et SMS pas encore activé." });
  }

  let body: { key?: string; id?: string; code?: string };
  try { body = await req.json(); } catch { return json({ ok: false, message: "requête illisible" }, 400); }
  const { key, id, code } = body;
  if (!key || !id || !code) return json({ ok: false, message: "paramètres manquants" }, 400);

  const sb = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
  const { data: sec } = await sb.from("app_secrets").select("value").eq("name", "IMPORT_KEY").maybeSingle();
  if (!sec || sec.value !== key) return json({ ok: false, message: "mot de passe administrateur incorrect" }, 401);

  const { data: p } = await sb.from("partners")
    .select("id,name,contact_email,contact_phone,code_hash").eq("id", id).maybeSingle();
  if (!p) return json({ ok: false, message: "partenaire introuvable" }, 404);
  // Le code transmis doit être le code actuel du partenaire : la fonction n'envoie pas de texte libre.
  if ((await sha256hex(code.trim().toLowerCase())) !== p.code_hash) {
    return json({ ok: false, message: "ce code n'est plus le code actuel" }, 409);
  }

  const page = env("PARTNER_PAGE_URL");
  const out: Record<string, unknown> = {};
  const apiKey = env("BREVO_API_KEY");
  if (!apiKey) return json({ ok: false, message: "BREVO_API_KEY manquant" }, 500);

  // ---- e-mail ----
  if (env("SEND_EMAIL") !== "0") {
    if (!p.contact_email) out.email = { sent: false, reason: "pas d'adresse e-mail enregistrée" };
    else if (!env("MAIL_FROM_EMAIL")) out.email = { sent: false, reason: "MAIL_FROM_EMAIL manquant" };
    else {
      const text =
        `Bonjour,\n\nVotre boulangerie ${p.name} est référencée sur Miam Ride.\n\n` +
        `Pour gérer votre offre (avantage à chaque passage, fidélité, spécialités), ouvrez votre espace boulanger` +
        (page ? ` : ${page}` : ".") + `\n\nIdentifiant : ${p.id}\nCode : ${code.trim().toLowerCase()}\n\n` +
        `Ce code est personnel. Si vous le perdez, répondez à ce message pour en recevoir un nouveau.\n\nL'équipe Miam Ride`;
      const r = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: { name: env("MAIL_FROM_NAME") || "Miam Ride", email: env("MAIL_FROM_EMAIL") },
          to: [{ email: p.contact_email }],
          subject: "Votre espace boulanger Miam Ride",
          textContent: text,
        }),
      });
      out.email = r.ok ? { sent: true } : { sent: false, reason: `Brevo ${r.status} ${(await r.text()).slice(0, 200)}` };
    }
  }

  // ---- SMS (sans accent : un accent fait passer la limite de 160 à 70 caractères) ----
  if (env("SEND_SMS") !== "0") {
    const tel = p.contact_phone ? phoneForBrevo(p.contact_phone) : null;
    if (!p.contact_phone) out.sms = { sent: false, reason: "pas de numéro enregistré" };
    else if (!tel) out.sms = { sent: false, reason: "numéro invalide" };
    else {
      const content = `Miam Ride - espace boulanger. Identifiant : ${p.id} Code : ${code.trim().toLowerCase()}` + (page ? ` ${page}` : "");
      const r = await fetch("https://api.brevo.com/v3/transactionalSMS/send", {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ sender: (env("SMS_SENDER") || "MiamRide").slice(0, 11), recipient: tel, content, type: "transactional" }),
      });
      out.sms = r.ok ? { sent: true } : { sent: false, reason: `Brevo ${r.status} ${(await r.text()).slice(0, 200)}` };
    }
  }

  const sent = Object.values(out).some((v) => (v as { sent?: boolean }).sent);
  return json({ ok: sent, ...out });
});
