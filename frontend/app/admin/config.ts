// Admin configuration
export const ADMIN_CONFIG = {
  email: 'manasa@gmail.com',
  password: 'Manasa@9396'
};

// JWT Secret for token generation
export const JWT_SECRET = 'mens-world-secret-key-2024';

// Generate a simple token
export function generateToken(email: string): string {
  const timestamp = Date.now();
  const payload = `${email}:${timestamp}:${JWT_SECRET}`;
  return btoa(payload);
}

// Verify token
export function verifyToken(token: string): boolean {
  try {
    const decoded = atob(token);
    const parts = decoded.split(':');
    if (parts.length !== 3) return false;

    const [email, timestampStr, secret] = parts;
    const timestamp = parseInt(timestampStr);

    // Check if token is not older than 24 hours
    const now = Date.now();
    const tokenAge = now - timestamp;
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours

    return secret === JWT_SECRET && tokenAge < maxAge && email === ADMIN_CONFIG.email;
  } catch {
    return false;
  }
}
