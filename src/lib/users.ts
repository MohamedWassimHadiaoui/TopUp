import { promises as fs } from 'fs';
import path from 'path';
import { hashPassword } from './auth';

export interface User {
    id: string;
    name: string;
    email: string;
    whatsapp: string;
    passwordHash: string;
    role: 'user' | 'admin';
    createdAt: string;
}

export type SafeUser = Omit<User, 'passwordHash'>;

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }
}

async function readUsers(): Promise<User[]> {
    await ensureDataDir();
    try {
        const data = await fs.readFile(USERS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

async function writeUsers(users: User[]): Promise<void> {
    await ensureDataDir();
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

export function sanitizeUser(user: User): SafeUser {
    const { passwordHash, ...safe } = user;
    return safe;
}

export async function createUser(
    name: string,
    email: string,
    password: string,
    whatsapp: string
): Promise<User> {
    const users = await readUsers();

    // Check if email already exists
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('EMAIL_EXISTS');
    }

    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
    const isAdmin = adminEmail && email.toLowerCase() === adminEmail;

    const user: User = {
        id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        whatsapp: whatsapp.trim(),
        passwordHash: await hashPassword(password),
        role: isAdmin ? 'admin' : 'user',
        createdAt: new Date().toISOString(),
    };

    users.push(user);
    await writeUsers(users);
    return user;
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
    const users = await readUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function getUserById(id: string): Promise<User | undefined> {
    const users = await readUsers();
    return users.find((u) => u.id === id);
}

export async function updateUserPassword(userId: string, passwordHash: string): Promise<void> {
    const users = await readUsers();
    const user = users.find((u) => u.id === userId);
    if (user) {
        user.passwordHash = passwordHash;
        await writeUsers(users);
    }
}
