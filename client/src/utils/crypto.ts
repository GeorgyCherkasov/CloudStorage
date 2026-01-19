const deriveKey = async (password: string, salt: Uint8Array): Promise<CryptoKey> => {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
};

export const encryptData = async (
  data: ArrayBuffer,
  password: string
): Promise<{ ciphertext: ArrayBuffer; iv: Uint8Array }> => {
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));

    const cryptoKey = await deriveKey(password, salt);

    const iv = crypto.getRandomValues(new Uint8Array(12));

    const ciphertext = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv,
      },
      cryptoKey,
      data
    );

    const combined = new Uint8Array(salt.byteLength + iv.byteLength + ciphertext.byteLength);
    combined.set(salt, 0);
    combined.set(iv, salt.byteLength);
    combined.set(new Uint8Array(ciphertext), salt.byteLength + iv.byteLength);

    return { ciphertext: combined.buffer, iv: iv };
  } catch (error) {
    console.error("Error during AES-GCM encryption:", error);
    throw new Error("Encryption failed");
  }
};

export const decryptData = async (
  data: ArrayBuffer,
  password: string
): Promise<{ data: ArrayBuffer }> => {
  try {
    const salt = new Uint8Array(data.slice(0, 16));
    const iv = new Uint8Array(data.slice(16, 28));
    const ciphertext = data.slice(28);

    const cryptoKey = await deriveKey(password, salt);

    const decryptedData = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: iv,
      },
      cryptoKey,
      ciphertext
    );

    return { data: decryptedData };
  } catch (error) {
    console.error("Error during AES-GCM decryption:", error);
    throw new Error("Decryption failed");
  }
};