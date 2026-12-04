/**
 * Gadamax · Gurumba LIVE — NDA con firma electrónica + oferta a Steve Baltodano
 *
 * GET  /api/live/steve                     → NDA + estado; la oferta SOLO si el NDA está firmado
 * POST {accion:"firmar_nda", ...}          → registra la firma del NDA (una sola vez, queda sellado)
 * POST {accion:"responder", ...}           → "acepto" la base de la oferta, o deja comentarios
 * POST {reiniciar:true, clave}             → borra todo (solo pruebas; guarda respaldo)
 * GET  /api/live/steve?ver=<clave>         → registro completo con evidencia, para Gadamax
 *
 * Mismo mecanismo que /api/nda y /api/contracts/allison: casilla de aceptación
 * expresa, nombre tecleado como firma, y registro atado a la huella SHA-256 de
 * la versión exacta del texto, con fecha, hora, IP y navegador.
 *
 * Clave del panel: CONTRATOS_CLAVE (o CUESTIONARIO_CLAVE).
 * Aviso por correo a Gadamax: RESEND_API_KEY + RESEND_FROM_EMAIL (si faltan, no avisa y no falla).
 */

import { createHash } from "node:crypto";
import { guardar, leer } from "../lib/almacen.mjs";
import {
  GADAMAX, CONTRAPARTE,
  NDA_VERSION, NDA_FECHA, NDA_TITULO, NDA_PREAMBULO, NDA_CLAUSULAS, ndaCanonico,
  OFERTA_VERSION, OFERTA_FECHA, OFERTA_VIGENCIA, ESCENARIO, OFERTA, ofertaCanonica
} from "../lib/live-steve-texto.mjs";

const K_NDA = "live/steve/nda";
const K_RESP = "live/steve/respuesta";
const K_COM = "live/steve/comentarios";
const HASH_NDA = createHash("sha256").update(ndaCanonico(), "utf8").digest("hex");
const HASH_OFERTA = createHash("sha256").update(ofertaCanonica(), "utf8").digest("hex");
const claveAdmin = () => process.env.CONTRATOS_CLAVE || process.env.CUESTIONARIO_CLAVE || "";
const AVISAR_A = "mvg@gadamax.com";

const json = (dato, status = 200) => new Response(JSON.stringify(dato), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-robots-tag": "noindex, nofollow"
  }
});

const limpiar = (s, max = 200) => String(s ?? "").slice(0, max).trim();
const correoOk = (s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const evidencia = (req) => ({
  ip: req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || null,
  navegador: limpiar(req.headers.get("user-agent"), 300) || null
});

const nda = () => ({
  titulo: NDA_TITULO, version: NDA_VERSION, fecha_version: NDA_FECHA, hash: HASH_NDA,
  preambulo: NDA_PREAMBULO, clausulas: NDA_CLAUSULAS, gadamax: GADAMAX, contraparte: CONTRAPARTE
});

const oferta = () => ({
  version: OFERTA_VERSION, fecha: OFERTA_FECHA, vigencia: OFERTA_VIGENCIA, hash: HASH_OFERTA,
  escenario: ESCENARIO, contenido: OFERTA
});

function publica(r) {
  if (!r) return null;
  const { evidencia: _e, ...resto } = r;
  return resto;
}

async function avisar(asunto, lineas) {
  const key = process.env.RESEND_API_KEY, from = process.env.RESEND_FROM_EMAIL;
  if (!key || !from) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: AVISAR_A, subject: asunto, text: lineas.join("\n") })
    });
  } catch (e) {
    console.error("live-steve: aviso por correo falló", e);
  }
}

export default async (req) => {
  const url = new URL(req.url);
  const firma = await leer(K_NDA);

  /* ── vista de Gadamax ───────────────────────────────────────────────── */
  const ver = url.searchParams.get("ver");
  if (ver !== null) {
    const clave = claveAdmin();
    if (!clave) return json({ error: "Falta definir CONTRATOS_CLAVE." }, 503);
    if (ver !== clave) return json({ error: "Clave incorrecta." }, 403);
    return json({
      nda: firma, respuesta: await leer(K_RESP), comentarios: (await leer(K_COM)) || [],
      hash_nda_actual: HASH_NDA, hash_oferta_actual: HASH_OFERTA
    });
  }

  if (req.method === "GET") {
    if (firma?.archivado) return json({ archivado: true });
    const base = { nda: nda(), firmado: Boolean(firma), firma: publica(firma) };
    if (!firma) return json(base);
    return json({ ...base, oferta: oferta(), respuesta: publica(await leer(K_RESP)) });
  }

  if (req.method !== "POST") return json({ error: "Método no permitido." }, 405);

  let b;
  try { b = await req.json(); } catch { return json({ error: "No se pudo leer el envío." }, 400); }
  if (limpiar(b.sitio_web)) return json({ ok: true });   // trampa para robots

  /* ── reinicio para pruebas ──────────────────────────────────────────── */
  if (b.reiniciar === true) {
    const clave = claveAdmin();
    if (!clave || b.clave !== clave) return json({ error: "Clave incorrecta." }, 403);
    const sello = new Date().toISOString().replace(/[:.]/g, "-");
    await guardar(`live/steve/respaldo/${sello}`, { nda: firma, respuesta: await leer(K_RESP), comentarios: await leer(K_COM) });
    await guardar(K_NDA, null); await guardar(K_RESP, null); await guardar(K_COM, null);
    return json({ ok: true, reiniciado: true });
  }

  /* ── firmar el NDA ──────────────────────────────────────────────────── */
  if (b.accion === "firmar_nda") {
    if (firma) return json({ error: "El acuerdo ya fue firmado.", firmado: true, firma: publica(firma) }, 409);
    const nombre = limpiar(b.nombre, 120);
    const correo = limpiar(b.correo, 160);
    const identificacion = limpiar(b.identificacion, 60);
    const pais = limpiar(b.pais, 80);
    if (!nombre) return json({ error: "Falta tu nombre completo." }, 400);
    if (!correo || !correoOk(correo)) return json({ error: "Falta un correo válido." }, 400);
    if (b.acepta !== true) return json({ error: "Marca la aceptación expresa para firmar." }, 400);
    if (b.hash !== HASH_NDA) return json({ error: "El documento cambió mientras estaba abierto. Recarga la página y vuelve a leerlo." }, 409);

    const ahora = new Date().toISOString();
    const registro = {
      id: `NDA-LIVE-${Date.now().toString(36).toUpperCase()}`,
      version: NDA_VERSION, hash: HASH_NDA, firmado_el: ahora,
      contraparte: { nombre, identificacion: identificacion || null, correo, pais: pais || null },
      gadamax: { razon: GADAMAX.razon, firmante: GADAMAX.firmante, cargo: GADAMAX.cargo, correo: GADAMAX.correo, firmado_el: ahora },
      evidencia: { ...evidencia(req), aceptacion: "Casilla de aceptación expresa marcada y nombre tecleado como firma electrónica (E-SIGN Act / UETA)." }
    };
    await guardar(K_NDA, registro);
    await avisar(`Steve firmó el NDA de Gurumba LIVE`, [
      `${nombre} (${correo}) firmó el NDA ${registro.id} el ${ahora}.`,
      `Ya puede ver la oferta en https://www.gadamax.com/live/steve/`
    ]);
    return json({ ok: true, firmado: true, firma: publica(registro), oferta: oferta(), respuesta: null });
  }

  /* ── responder la oferta ────────────────────────────────────────────── */
  if (b.accion === "responder") {
    if (!firma) return json({ error: "Primero se firma el acuerdo de confidencialidad." }, 403);
    const decision = b.decision === "acepto" ? "acepto" : b.decision === "comentarios" ? "comentarios" : null;
    if (!decision) return json({ error: "Respuesta no válida." }, 400);
    const comentario = limpiar(b.comentario, 4000);
    const ahora = new Date().toISOString();

    if (decision === "comentarios") {
      if (!comentario) return json({ error: "Escribe tus comentarios." }, 400);
      const lista = (await leer(K_COM)) || [];
      lista.push({ el: ahora, comentario, ...evidencia(req) });
      await guardar(K_COM, lista);
      await avisar(`Steve dejó comentarios sobre la oferta de Gurumba LIVE`, [comentario]);
      return json({ ok: true, comentarios: true });
    }

    const previa = await leer(K_RESP);
    if (previa) return json({ error: "Ya aceptaste esta base.", respuesta: publica(previa) }, 409);
    const nombre = limpiar(b.nombre, 120);
    if (!nombre) return json({ error: "Escribe tu nombre para aceptar." }, 400);
    if (b.acepta !== true) return json({ error: "Marca la casilla para aceptar." }, 400);
    if (b.hash !== HASH_OFERTA) return json({ error: "La oferta cambió mientras estaba abierta. Recarga la página." }, 409);

    const registro = {
      id: `LIVE-OK-${Date.now().toString(36).toUpperCase()}`,
      version: OFERTA_VERSION, hash: HASH_OFERTA, aceptado_el: ahora, nombre,
      comentario: comentario || null,
      alcance: "Aceptación de la oferta como base no vinculante para redactar los contratos, con exclusividad de negociación de 60 días.",
      evidencia: evidencia(req)
    };
    await guardar(K_RESP, registro);
    await avisar(`Steve aceptó la base de Gurumba LIVE`, [
      `${nombre} aceptó la oferta v${OFERTA_VERSION} el ${ahora} (${registro.id}).`,
      comentario ? `Comentario: ${comentario}` : "Sin comentarios.",
      "Siguiente paso: llamada de 30 minutos y contrato del piloto."
    ]);
    return json({ ok: true, respuesta: publica(registro) });
  }

  /* ── cerrar la página por seguridad (lo hace Gadamax con su clave) ──── */
  if (b.cerrar === true || b.cerrar === false) {
    const clave = claveAdmin();
    if (!clave || b.clave !== clave) return json({ error: "Clave incorrecta." }, 403);
    if (!firma) return json({ error: "No hay acuerdo firmado." }, 400);
    firma.archivado = b.cerrar;
    await guardar(K_NDA, firma);
    return json({ ok: true, archivado: firma.archivado });
  }

  return json({ error: "Acción no válida." }, 400);
};

export const config = { path: "/api/live/steve" };
