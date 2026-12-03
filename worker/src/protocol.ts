export const PREFIX = '/api/sinkron';
export const SESSION_COOKIE = '__Host-anodes_session';
export const LOGIN_COOKIE = '__Host-anodes_login';
export const LOGIN_MS = 10 * 60 * 1000;
export const SESSION_MS = 8 * 60 * 60 * 1000;
export const PAGE_BYTES = 4 * 1024 * 1024;
export const MAX_ITEMS = 50;
const encoder = new TextEncoder();

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
export const invalid = () => new ApiError(400, 'invalid_request', 'Permintaan tidak valid.');
export const denied = () => new ApiError(403, 'access_denied', 'Akses sinkronisasi ditolak.');
export const unavailable = () => new ApiError(503, 'sync_unavailable', 'Sinkronisasi belum tersedia.');
const tooLarge = () => new ApiError(413, 'payload_too_large', 'Ukuran catatan atau permintaan terlalu besar.');

export function object(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
export function exact(value: Record<string, unknown>, keys: string[]) {
  return Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
}
export const bytes = (value: string) => encoder.encode(value).length;
const goodId = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(id);

export type Note = { id: string; waktu: number } & (
  { hapus: true } | { hapus: false; judul: string; isi: string; kategori: string }
);
export function batch(value: unknown): Note[] {
  if (!object(value) || !exact(value, ['data']) || !Array.isArray(value.data) || value.data.length === 0) throw invalid();
  if (value.data.length > MAX_ITEMS) throw tooLarge();
  const ids = new Set<string>();
  return value.data.map((row: unknown) => {
    if (!object(row) || !goodId(row.id) || ids.has(row.id) || typeof row.waktu !== 'number' ||
      !Number.isSafeInteger(row.waktu) || row.waktu < 0 || row.waktu > 8_640_000_000_000_000) throw invalid();
    const { id, waktu } = row;
    ids.add(id);
    if (row.hapus === true && exact(row, ['id', 'waktu', 'hapus'])) return { id, waktu, hapus: true };
    if (row.hapus !== false || !exact(row, ['id', 'waktu', 'hapus', 'judul', 'isi', 'kategori']) ||
      typeof row.judul !== 'string' || typeof row.isi !== 'string' || typeof row.kategori !== 'string') throw invalid();
    const note = { id, waktu, hapus: false as const, judul: row.judul, isi: row.isi, kategori: row.kategori };
    if (bytes(note.isi) > 1024 * 1024 || bytes(note.judul) > 1024 || bytes(note.kategori) > 512 ||
      bytes(JSON.stringify(note)) > PAGE_BYTES - 1024) throw tooLarge();
    return note;
  });
}

export async function readBody(req: Request, type: string, limit: number) {
  if (req.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== type) {
    throw new ApiError(415, 'unsupported_media_type', 'Format permintaan tidak didukung.');
  }
  const length = req.headers.get('content-length');
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > limit)) throw tooLarge();
  if (!req.body) return '';
  const reader = req.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let seen = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      seen += value.byteLength;
      if (seen > limit) throw tooLarge();
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    throw error instanceof ApiError ? error : invalid();
  } finally {
    reader.releaseLock();
  }
}

export async function readJson(req: Request, limit: number): Promise<unknown> {
  const text = await readBody(req, 'application/json', limit);
  try { return JSON.parse(text); } catch { throw invalid(); }
}

const b64 = (input: Uint8Array) => btoa(String.fromCharCode(...input)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
const unb64 = (input: string) => Uint8Array.from(atob(input.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0));
export const token = () => b64(crypto.getRandomValues(new Uint8Array(32)));
export const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
export const digest = async (value: string) => b64(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value))));

export async function sealingKey(secret: string) {
  return crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
export const seal = async (key: CryptoKey, value: string) => b64(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value))));
const cursorValue = (account: string, id: string) => `cursor\n${account}\n${id}`;
export const cursorFor = async (key: CryptoKey, account: string, id: string) =>
  `${b64(encoder.encode(id))}.${await seal(key, cursorValue(account, id))}`;
export async function pageQuery(search: URLSearchParams, key: CryptoKey, account: string) {
  for (const name of search.keys()) if (!['cursor', 'limit'].includes(name) || search.getAll(name).length !== 1) throw invalid();
  const limit = search.get('limit') ?? '25';
  if (!/^[1-9]\d?$/.test(limit) || Number(limit) > MAX_ITEMS) throw invalid();
  const cursor = search.get('cursor');
  if (cursor === null) return { after: '', limit: Number(limit) };
  const match = /^([A-Za-z0-9_-]{2,171})\.([A-Za-z0-9_-]{43})$/.exec(cursor);
  if (!match) throw invalid();
  let after: string;
  try { after = new TextDecoder('utf-8', { fatal: true }).decode(unb64(match[1])); } catch { throw invalid(); }
  if (!goodId(after) || !await crypto.subtle.verify('HMAC', key, unb64(match[2]), encoder.encode(cursorValue(account, after)))) throw invalid();
  return { after, limit: Number(limit) };
}

export function getCookie(req: Request, name: string) {
  const matches = (req.headers.get('cookie') ?? '').split(';').map(part => part.trim()).filter(part => part.startsWith(`${name}=`));
  const value = matches.length === 1 ? matches[0].slice(name.length + 1) : '';
  return tokenPattern.test(value) ? value : undefined;
}
export const cookie = (name: string, value: string, maxAge: number) =>
  `${name}=${value}; Max-Age=${maxAge}; Path=/; Secure; HttpOnly; SameSite=Lax`;

export function reply(status: number, payload?: unknown, extra?: HeadersInit) {
  const headers = new Headers(extra);
  headers.set('Cache-Control', 'no-store');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('X-Content-Type-Options', 'nosniff');
  if (payload === undefined) return new Response(null, { status, headers });
  headers.set('Content-Type', 'application/json; charset=utf-8');
  return new Response(JSON.stringify(payload), { status, headers });
}

export function normalizeEmail(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (text.length > 254 || !/^[^\s\x00-\x1f\x7f@]+@[a-z0-9.-]+$/i.test(text)) return undefined;
  const i = text.lastIndexOf('@');
  return text.slice(0, i) + text.slice(i).toLowerCase();
}
