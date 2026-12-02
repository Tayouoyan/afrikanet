/**
 * Afrikanet — Nœud Code n8n
 * Parse la réponse JSON de Groq
 */
const input = $input.first().json;
const text = input.output[0].content[0].text;
const clean = text.replace(/```json/g, '').replace(/```/g, '').trim();
const data = JSON.parse(clean);
const senderEmail = $('Gmail Trigger').first().json.From;
return [{ json: {
  date: data.date,
  type: data.type,
  montant: data.montant,
  client: data.client,
  description: data.description,
  email: senderEmail
}}];