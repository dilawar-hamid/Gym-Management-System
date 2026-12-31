
const ALGORITHM = 'PBKDF2';
const HASH_ALGORITHM = 'SHA-256';
const ITERATIONS = 210000;
const KEY_LENGTH = 256;

function toBase64(bytes) {
  let binary = '';

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function fromBase64(value) {
  const binary = atob(value);

  return Uint8Array.from(
    binary,
    (character) => character.charCodeAt(0)
  );
}

async function derivePasswordHash(password, salt, iterations) {
  const cryptoApi = globalThis.crypto;

  if (!cryptoApi?.subtle) {
    throw new Error(
      'Secure browser cryptography is unavailable. Open the app through localhost.'
    );
  }

  const passwordKey = await cryptoApi.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    { name: ALGORITHM },
    false,
    ['deriveBits']
  );

  const derivedBits = await cryptoApi.subtle.deriveBits(
    {
      name: ALGORITHM,
      salt,
      iterations,
      hash: HASH_ALGORITHM
    },
    passwordKey,
    KEY_LENGTH
  );

  return new Uint8Array(derivedBits);
}

export async function createPasswordCredential(password) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new Error('Password must contain at least 8 characters.');
  }

  const salt = globalThis.crypto.getRandomValues(
    new Uint8Array(16)
  );

  const hash = await derivePasswordHash(
    password,
    salt,
    ITERATIONS
  );

  return {
    algorithm: 'PBKDF2-SHA-256',
    iterations: ITERATIONS,
    salt: toBase64(salt),
    hash: toBase64(hash)
  };
}

export async function verifyPasswordCredential(
  password,
  credential
) {
  try {
    if (
      typeof password !== 'string' ||
      !credential ||
      credential.algorithm !== 'PBKDF2-SHA-256' ||
      !Number.isInteger(credential.iterations) ||
      credential.iterations < 1 ||
      !credential.salt ||
      !credential.hash
    ) {
      return false;
    }

    const salt = fromBase64(credential.salt);
    const expectedHash = fromBase64(credential.hash);

    const actualHash = await derivePasswordHash(
      password,
      salt,
      credential.iterations
    );

    if (actualHash.length !== expectedHash.length) {
      return false;
    }

    let difference = 0;

    for (let index = 0; index < actualHash.length; index += 1) {
      difference |= actualHash[index] ^ expectedHash[index];
    }

    return difference === 0;
  } catch (error) {
    console.error('Demo credential verification failed:', error);
    return false;
  }
}
