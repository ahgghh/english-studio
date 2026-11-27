// =========================================================
// Everyday English Studio V3 — PBKDF2-HMAC-SHA256 Encrypted Key Vault
// Unlocks built-in family API key locally with 4-digit family PIN.
// Zero plaintext secrets in repository; works on HTTPS, localhost & LAN.
// =========================================================

const CONTEXT_PREFIX = 'EverydayEnglishStudio:Vault:v3:';

// Built-in encrypted family sub-key bundle (PBKDF2-SHA256 + Authenticated HMAC-CTR)
const BUILTIN_VAULT = {
  v: 3,
  iter: 100000,
  salt: 'e399b2326a6050e57a1eb73d3fb7988d',
  iv: '7667af242cc2289c32dffcb75baacc2a',
  ct: '6772b7d1f5debb8093fccd26c2b242ecdb3eb080e14372679b91da24d9776cf55126de784527274fbb2109544b23be62d7802ebba64719732c27490ccd850fcc13c2f3460f6e5ad69b',
  tag: 'e434a6db81061d6c755bcf9db94fb7a4654d88ed74946182e07da3738ab615c1'
};

function hexToBytes(hex) {
  const clean = (hex || '').trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function utf8ToBytes(str) {
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
  const arr = [];
  for (let i = 0; i < str.length; i++) arr.push(str.charCodeAt(i) & 0xff);
  return new Uint8Array(arr);
}

function bytesToUtf8(bytes) {
  if (typeof TextDecoder !== 'undefined') return new TextDecoder().decode(bytes);
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return s;
}

function concatBytes(...arrays) {
  const total = arrays.reduce((sum, a) => sum + a.length, 0);
  const res = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    res.set(a, offset);
    offset += a.length;
  }
  return res;
}

// Compact pure-JS SHA-256 & HMAC-SHA256 (guarantees operation even on non-HTTPS LAN & JSC tests!)
const K256 = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

function sha256Pure(msgBytes) {
  const len = msgBytes.length;
  const bitLenHi = Math.floor((len * 8) / 0x100000000);
  const bitLenLo = (len * 8) >>> 0;
  const padLen = ((len + 9 + 63) & ~63);
  const buf = new Uint8Array(padLen);
  buf.set(msgBytes);
  buf[len] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(padLen - 8, bitLenHi, false);
  dv.setUint32(padLen - 4, bitLenLo, false);

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K256[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const odv = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((v, idx) => odv.setUint32(idx * 4, v, false));
  return out;
}

function hmacSha256Pure(keyBytes, dataBytes) {
  const k = keyBytes.length > 64 ? sha256Pure(keyBytes) : keyBytes;
  const ipad = new Uint8Array(64);
  const opad = new Uint8Array(64);
  for (let i = 0; i < 64; i++) {
    const b = i < k.length ? k[i] : 0;
    ipad[i] = b ^ 0x36;
    opad[i] = b ^ 0x5c;
  }
  const inner = sha256Pure(concatBytes(ipad, dataBytes));
  return sha256Pure(concatBytes(opad, inner));
}

async function deriveKey64(passwordBytes, saltBytes, iterations) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    try {
      const baseKey = await crypto.subtle.importKey('raw', passwordBytes, 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
        baseKey,
        512
      );
      return new Uint8Array(bits);
    } catch {
      // Fallback to pure JS below
    }
  }
  // Pure JS PBKDF2-HMAC-SHA256 fallback
  const out = new Uint8Array(64);
  for (let blockNum = 1; blockNum <= 2; blockNum++) {
    const ctr = new Uint8Array([0, 0, 0, blockNum]);
    let u = hmacSha256Pure(passwordBytes, concatBytes(saltBytes, ctr));
    const t = new Uint8Array(u);
    for (let i = 1; i < iterations; i++) {
      u = hmacSha256Pure(passwordBytes, u);
      for (let j = 0; j < 32; j++) t[j] ^= u[j];
    }
    out.set(t, (blockNum - 1) * 32);
  }
  return out;
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function unlockBuiltInVault(pin) {
  const cleanPin = String(pin || '').trim();
  if (!cleanPin) return null;

  const salt = hexToBytes(BUILTIN_VAULT.salt);
  const iv = hexToBytes(BUILTIN_VAULT.iv);
  const ct = hexToBytes(BUILTIN_VAULT.ct);
  const expectedTag = hexToBytes(BUILTIN_VAULT.tag);

  const dk = await deriveKey64(utf8ToBytes(CONTEXT_PREFIX + cleanPin), salt, BUILTIN_VAULT.iter);
  const encKey = dk.slice(0, 32);
  const macKey = dk.slice(32, 64);

  const actualTag = hmacSha256Pure(macKey, concatBytes(salt, iv, ct));
  if (!constantTimeEqual(actualTag, expectedTag)) {
    return null;
  }

  const stream = new Uint8Array(Math.ceil(ct.length / 32) * 32);
  for (let block = 0; block * 32 < ct.length; block++) {
    const bArr = new Uint8Array([(block >>> 24) & 0xff, (block >>> 16) & 0xff, (block >>> 8) & 0xff, block & 0xff]);
    const ks = hmacSha256Pure(encKey, concatBytes(iv, bArr));
    stream.set(ks, block * 32);
  }

  const plainBytes = new Uint8Array(ct.length);
  for (let i = 0; i < ct.length; i++) {
    plainBytes[i] = ct[i] ^ stream[i];
  }

  const text = bytesToUtf8(plainBytes).trim();
  return text.startsWith('sk-or-') ? text : null;
}

export function hashPinSimple(pin) {
  const bytes = sha256Pure(utf8ToBytes('EES-PIN-V3:' + String(pin || '').trim()));
  return Array.from(bytes.slice(0, 16))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Fast deterministic 12-char SHA-256 hex key for static audio file lookup
export function hashAudioText(text) {
  const norm = String(text || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
  const bytes = sha256Pure(utf8ToBytes(norm));
  return Array.from(bytes.slice(0, 6))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
