import { scrypt, randomBytes, timingSafeEqual } from 'crypto';

const SCRYPT_N = 16384, SCRYPT_r = 8, SCRYPT_p = 1, KEYLEN = 64;

// create password hash
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await new Promise<Buffer>((res, rej) => {
    scrypt(password, salt, KEYLEN, { N: SCRYPT_N, r: SCRYPT_r, p: SCRYPT_p }, (err, buf) => {
      if (err) rej(err); else res(buf);
    });
  });
  return `${salt.toString('hex')}:${derived.toString('hex')}`;
}

// verify password
export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  const [saltHex, hashHex] = hashed.split(':');
  const salt = Buffer.from(saltHex, 'hex');
  const hash = Buffer.from(hashHex, 'hex');
  const derived = await new Promise<Buffer>((res, rej) => {
    scrypt(password, salt, KEYLEN, { N: SCRYPT_N, r: SCRYPT_r, p: SCRYPT_p }, (err, buf) => {
      if (err) rej(err); else res(buf);
    });
  });
  return timingSafeEqual(hash, derived);
}
