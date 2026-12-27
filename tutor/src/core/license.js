// 激活码：格式校验 + 校验和（本地防手误），本地模拟激活状态，服务器校验接口桩。
// 注意：本地校验只防输错，不防破解——真伪与额度以服务器为准（激活码一次一绑、
// 绑定 U盘硬件序列号+设备指纹，见方案第 5 节）。客户端不存任何服务器密钥。
import { MemoryStorage } from './profile.js';

// 格式：UAT1-XXXX-XXXX-XXXX，前 11 位为载荷（Crockford 风格字母表，去掉易混字符），
// 最后 1 位为校验位。例：UAT1-7K3M-9QX2-4T8P（示意）
export const LICENSE_PREFIX = 'UAT1';
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // 32 字符，无 I/L/O/U
const PAYLOAD_LEN = 11;

/** 校验位：载荷逐位加权求和后取模映射到字母表（防手误，非加密）。 */
export function computeLicenseChecksum(payload) {
  const p = String(payload).toUpperCase();
  let sum = 7;
  for (let i = 0; i < p.length; i++) {
    const v = ALPHABET.indexOf(p[i]);
    if (v < 0) throw new Error(`激活码含非法字符 ${p[i]}`);
    sum = (sum * 31 + v * (i + 3)) % 9973;
  }
  return ALPHABET[sum % 32];
}

/** 由 11 位载荷拼出完整激活码（发码应在服务器做，这里仅供测试/本地模拟）。 */
export function formatLicenseKey(payload) {
  const p = String(payload).toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (p.length !== PAYLOAD_LEN) throw new Error(`载荷须 ${PAYLOAD_LEN} 位，实际 ${p.length}`);
  const body = p + computeLicenseChecksum(p);
  return `${LICENSE_PREFIX}-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}`;
}

export function normalizeLicenseKey(key) {
  return String(key ?? '').trim().toUpperCase().replace(/\s+/g, '');
}

/** 格式+校验和校验。返回 {valid, reason, normalized}，reason 为中文可直接提示用户。 */
export function validateLicenseKey(key) {
  const normalized = normalizeLicenseKey(key);
  const m = normalized.match(/^UAT1-([0-9A-Z]{4})-([0-9A-Z]{4})-([0-9A-Z]{4})$/);
  if (!m) return { valid: false, reason: '格式不对，应为 UAT1-XXXX-XXXX-XXXX', normalized };
  const body = m[1] + m[2] + m[3];
  for (const ch of body) {
    if (!ALPHABET.includes(ch)) return { valid: false, reason: `含易混/非法字符 ${ch}，请核对`, normalized };
  }
  const payload = body.slice(0, PAYLOAD_LEN);
  if (computeLicenseChecksum(payload) !== body[PAYLOAD_LEN]) {
    return { valid: false, reason: '校验位不对，激活码可能输错了一位', normalized };
  }
  return { valid: true, reason: '格式与校验和通过（真伪以服务器校验为准）', normalized };
}

const STORAGE_KEY = 'usb-ai-tutor:license';

/**
 * 本地模拟激活：校验通过后把激活状态存入注入的 storage
 * （界面层把 U盘 data/license.dat 包装成 localStorage 兼容接口注入）。
 * 只存掩码+末 4 位，不存完整激活码明文。
 */
export function activateLocal(key, opts = {}) {
  const storage = opts.storage || new MemoryStorage();
  const check = validateLicenseKey(key);
  if (!check.valid) return { ok: false, reason: check.reason };
  const record = {
    status: 'local-mock', // 正式版须经 verifyWithServer 确认后改为 'server-verified'
    keyMasked: `${LICENSE_PREFIX}-****-****-${check.normalized.slice(-4)}`,
    deviceId: opts.deviceId || null,
    activatedAt: new Date(opts.now ?? Date.now()).toISOString(),
  };
  storage.setItem(STORAGE_KEY, JSON.stringify(record));
  return { ok: true, record };
}

export function getActivation(opts = {}) {
  const storage = opts.storage || new MemoryStorage();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function deactivateLocal(opts = {}) {
  const storage = opts.storage || new MemoryStorage();
  storage.removeItem(STORAGE_KEY);
}

/**
 * 服务器校验接口桩：把激活码+设备指纹发到自有服务器，
 * 服务器验真伪、绑定 U盘序列号、返回额度。客户端不带任何服务器密钥。
 */
export async function verifyWithServer(key, opts = {}) {
  const check = validateLicenseKey(key);
  if (!check.valid) return { ok: false, reason: check.reason };
  if (!opts.endpoint) throw new Error('verifyWithServer: 缺少自有服务器 endpoint');
  const fetchImpl = opts.fetchImpl || globalThis.fetch;
  if (!fetchImpl) throw new Error('当前环境没有 fetch，无法连接服务器校验');
  const res = await fetchImpl(`${String(opts.endpoint).replace(/\/$/, '')}/license/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: check.normalized, deviceId: opts.deviceId || null }),
  });
  if (!res.ok) return { ok: false, reason: `服务器返回 ${res.status}` };
  const data = await res.json();
  if (data.ok && opts.storage) {
    opts.storage.setItem(STORAGE_KEY, JSON.stringify({
      status: 'server-verified',
      keyMasked: `${LICENSE_PREFIX}-****-****-${check.normalized.slice(-4)}`,
      deviceId: opts.deviceId || null,
      quota: data.quota ?? null,
      activatedAt: new Date(opts.now ?? Date.now()).toISOString(),
    }));
  }
  return data;
}
