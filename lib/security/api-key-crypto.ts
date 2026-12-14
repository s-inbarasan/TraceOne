import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const VERSION = "v1";
const ALGORITHM = "aes-256-gcm";

function getEncryptionKey(): Buffer {
  const encoded = process.env.TRACEONE_API_KEY_ENCRYPTION_KEY;
  if (!encoded) {
    throw new Error("TRACEONE_API_KEY_ENCRYPTION_KEY is not configured on the server.");
  }

  const key = Buffer.from(encoded, "base64");
  if (key.length !== 32) {
    throw new Error("TRACEONE_API_KEY_ENCRYPTION_KEY must be a base64-encoded 32-byte key.");
  }

  return key;
}

/** Encrypt a provider credential before it is persisted. */
export function encryptProviderKey(plaintext: string): string {
  if (!plaintext) throw new Error("Cannot encrypt an empty provider key.");

  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, getEncryptionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [VERSION, iv.toString("base64url"), tag.toString("base64url"), ciphertext.toString("base64url")].join(".");
}

/** Decrypt only versioned AES-256-GCM values; reject legacy plaintext rows. */
export function decryptProviderKey(envelope: string): string {
  const [version, ivPart, tagPart, ciphertextPart, extra] = envelope.split(".");
  if (version !== VERSION || !ivPart || !tagPart || !ciphertextPart || extra !== undefined) {
    throw new Error("This provider key uses the legacy plaintext format. Remove it and save the key again.");
  }

  const iv = Buffer.from(ivPart, "base64url");
  const tag = Buffer.from(tagPart, "base64url");
  const ciphertext = Buffer.from(ciphertextPart, "base64url");
  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) {
    throw new Error("Stored provider key has an invalid encrypted format.");
  }

  const decipher = createDecipheriv(ALGORITHM, getEncryptionKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
}
