import { db } from './db';

// Simple token management for demo (NOT for production!)
// In production, use secure JWT with proper signing
const TOKEN_MAP = new Map<string, { userId: string; email: string; expiresAt: number }>();

export interface AuthPayload {
  userId: string;
  email: string;
}

export async function verifyPassword(passwordHash: string, password: string): Promise<boolean> {
  return db.verifyPassword(passwordHash, password);
}

export function generateToken(userId: string, email: string): string {
  const token = Buffer.from(`${userId}:${email}:${Date.now()}`).toString('base64');
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  TOKEN_MAP.set(token, { userId, email, expiresAt });
  return token;
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    const data = TOKEN_MAP.get(token);
    if (!data) return null;
    if (data.expiresAt < Date.now()) {
      TOKEN_MAP.delete(token);
      return null;
    }
    return { userId: data.userId, email: data.email };
  } catch (error) {
    return null;
  }
}

export async function registerUser(
  email: string,
  name: string,
  password: string
): Promise<{ user: any; token: string }> {
  // Validate inputs
  if (!email || !name || !password) {
    throw new Error('Missing required fields');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  // Create user
  const user = await db.createUser(email, name, password);

  // Generate token
  const token = generateToken(user.id, user.email);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ user: any; token: string }> {
  // Validate inputs
  if (!email || !password) {
    throw new Error('Email and password required');
  }

  // Find user
  const user = await db.getUserByEmail(email);
  if (!user) {
    throw new Error('User not found');
  }

  // Verify password
  const isValid = await verifyPassword(user.passwordHash, password);
  if (!isValid) {
    throw new Error('Invalid password');
  }

  // Generate token
  const token = generateToken(user.id, user.email);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
}

export async function getCurrentUser(token: string): Promise<any | null> {
  const payload = verifyToken(token);
  if (!payload) {
    return null;
  }

  const user = await db.getUserById(payload.userId);
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}
