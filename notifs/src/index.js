// Horizon · notifications : reçoit la liste des rappels et les envoie à l'heure (Web Push, RFC 8291 et 8292).
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = ['https://berteaudiep-pixel.github.io'];
const HOSTS = /^(web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
const H = 36e5, enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length } return o };
const str = (v, n) => String(v ?? '').slice(0, n);

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', ok = ORIGINS.includes(o);
    const cors = { 'Access-Control-Allow-Origin': ok ? o : ORIGINS[0], 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'GET,POST', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const p = new URL(req.url).pathname;
    if (req.method === 'GET' && p === '/') return new Response('Le programme de notifications d’Horizon fonctionne. Copie cette adresse dans Horizon → Santé → Notifications.', { headers: { ...cors, 'content-type': 'text/plain; charset=utf-8' } });
    const s = env.RAPPELS.get(env.RAPPELS.idFromName('horizon'));
    let r = [404, { err: 'inconnu' }];
    try {
      if (req.method === 'GET' && p === '/cle') r = [200, { cle: await s.key() }];
      else if (req.method === 'POST' && (p === '/plan' || p === '/test')) {
        const t = await req.text(); if (t.length > 2e5) r = [413, { err: 'trop long' }];
        else r = p === '/plan' ? await s.plan(JSON.parse(t)) : await s.test(JSON.parse(t));
      }
    } catch (e) { r = [400, { err: str(e && e.message, 200) }] }
    return Response.json(r[1], { status: r[0], headers: cors });
  }
};

export class Rappels extends DurableObject {
  async vapid() {
    let k = await this.ctx.storage.get('vapid');
    if (!k) {
      const g = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      k = { pub: b64(await crypto.subtle.exportKey('raw', g.publicKey)), jwk: await crypto.subtle.exportKey('jwk', g.privateKey) };
      await this.ctx.storage.put('vapid', k);
    }
    return k;
  }
  async key() { return (await this.vapid()).pub }
  // Le premier appareil fixe le code ; ensuite seul ce code peut changer les rappels.
  async allowed(code) {
    if (typeof code !== 'string' || code.length < 20) return false;
    const c = await this.ctx.storage.get('code');
    if (!c) { await this.ctx.storage.put('code', code); return true }
    return c === code;
  }
  async plan(b) {
    if (!await this.allowed(b.code)) return [403, { err: 'code' }];
    const subs = await this.ctx.storage.get('subs') || {};
    if (b.sub) {
      const u = new URL(b.sub.endpoint);
      if (u.protocol !== 'https:' || !HOSTS.test(u.hostname)) return [400, { err: 'adresse de notification refusée' }];
      if (unb(b.sub.keys.p256dh).length !== 65 || unb(b.sub.keys.auth).length !== 16) return [400, { err: 'clés' }];
      subs[u.href] = { endpoint: u.href, keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } };
    }
    if (b.off) delete subs[b.off];
    while (Object.keys(subs).length > 6) delete subs[Object.keys(subs)[0]];
    await this.ctx.storage.put('subs', subs);
    if (Array.isArray(b.list)) {
      const now = Date.now();
      const L = b.list.slice(0, 500).map(x => ({ t: +x.t, title: str(x.title, 80), body: str(x.body, 200), tag: str(x.tag, 40), url: './#health' })).filter(x => x.t > now && x.t < now + 70 * 24 * H).sort((a, c) => a.t - c.t);
      await this.ctx.storage.put('list', L);
      await this.next(L);
    }
    const L = await this.ctx.storage.get('list') || [];
    return [200, { ok: true, appareils: Object.keys(subs).length, rappels: L.length, prochain: L[0] ? L[0].t : null }];
  }
  async next(L) { if (L.length) await this.ctx.storage.setAlarm(L[0].t); else await this.ctx.storage.deleteAlarm() }
  async test(b) {
    if (!await this.allowed(b.code)) return [403, { err: 'code' }];
    const s = (await this.ctx.storage.get('subs') || {})[b.endpoint];
    if (!s) return [404, { err: 'appareil' }];
    const st = await this.push(s, { title: 'Horizon', body: 'Ça marche : tes rappels arriveront ici.', tag: 'test', url: './#health' }, 300);
    return [st >= 200 && st < 300 ? 200 : 502, { envoi: st }];
  }
  async alarm() {
    const now = Date.now(), L = await this.ctx.storage.get('list') || [], due = L.filter(x => x.t <= now + 2000), rest = L.filter(x => x.t > now + 2000);
    // Retirer d'abord : un rappel ne part jamais deux fois.
    await this.ctx.storage.put('list', rest);
    const subs = await this.ctx.storage.get('subs') || {}, bad = [];
    for (const x of due) {
      if (x.t < now - 3 * H) continue;
      const to = x.to || Object.keys(subs), again = [];
      for (const e of to) { if (!subs[e]) continue; const st = await this.push(subs[e], x, 2 * 3600).catch(() => 0); if (st === 404 || st === 410) bad.push(e); else if (st === 0 || st === 429 || st >= 500) again.push(e) }
      if (again.length && (x.n || 0) < 4) rest.push({ ...x, t: now + 60000, to: again, n: (x.n || 0) + 1 });
    }
    // Relire : un appareil a pu envoyer une nouvelle liste pendant l'envoi.
    const cur = await this.ctx.storage.get('list') || [], out = [...cur, ...rest.filter(x => x.n)].sort((a, b) => a.t - b.t);
    await this.ctx.storage.put('list', out);
    if (bad.length) { const s2 = await this.ctx.storage.get('subs') || {}; for (const e of bad) delete s2[e]; await this.ctx.storage.put('subs', s2) }
    await this.next(out);
  }
  async push(sub, msg, ttl) {
    const v = await this.vapid(), aud = new URL(sub.endpoint).origin;
    const head = b64(enc.encode('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'https://berteaudiep-pixel.github.io/horizon/' })));
    const sk = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const jwt = head + '.' + b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, sk, enc.encode(head)));
    const ua = unb(sub.keys.p256dh), auth = unb(sub.keys.auth), salt = crypto.getRandomValues(new Uint8Array(16));
    const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), as = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
    const uk = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uk }, eph.privateKey, 256));
    const hkdf = async (ikm, salt, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
    const ikm = await hkdf(secret, auth, cat(enc.encode('WebPush: info\0'), ua, as), 32);
    const cek = await hkdf(ikm, salt, enc.encode('Content-Encoding: aes128gcm\0'), 16), nonce = await hkdf(ikm, salt, enc.encode('Content-Encoding: nonce\0'), 12);
    const body = cat(enc.encode(JSON.stringify({ title: msg.title, body: msg.body, tag: msg.tag, url: msg.url })), new Uint8Array([2]));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']), body));
    const data = cat(salt, new Uint8Array([0, 0, 16, 0, 65]), as, ct);
    const r = await fetch(sub.endpoint, { method: 'POST', body: data, headers: { Authorization: `vapid t=${jwt}, k=${v.pub}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: String(ttl), Urgency: 'high' } });
    await r.body?.cancel();
    return r.status;
  }
}
