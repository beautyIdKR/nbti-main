import CryptoJS from 'crypto-js';

// 복호화 키 지정
const secretKey = process.env.CRYPTO_SECRET_KEY;

if (!secretKey) {
  throw new Error('CRYPTO_SECRET_KEY is not defined in environment variables');
}

// 암호화
export function cipher(id: string | number): string {
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(id), secretKey!).toString();
  return encrypted;
}

// 복호화
export function decipher(encrypted: string): string {
  const bytes = CryptoJS.AES.decrypt(encrypted, secretKey!);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);

  if (!decrypted) {
    throw new Error('Failed to decrypt: empty result');
  }

  return JSON.parse(decrypted);
}
