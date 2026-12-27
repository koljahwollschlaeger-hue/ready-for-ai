// Nur für Netlify: leitet an dieselbe Funktion weiter, die Vercel direkt nutzt.
import { POST } from "../../api/auswerten.js";
export default async (request) =>
  request.method === "POST" ? POST(request) : new Response(null, { status: 405 });
export const config = { path: "/api/auswerten" };
