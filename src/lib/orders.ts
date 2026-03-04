import { promises as fs } from 'fs';
import path from 'path';
import { Order, OrderStatus } from '@/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }
}

async function readOrders(): Promise<Order[]> {
    await ensureDataDir();
    try {
        const data = await fs.readFile(ORDERS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

async function writeOrders(orders: Order[]): Promise<void> {
    await ensureDataDir();
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
}

export function generateOrderId(): string {
    const now = new Date();
    const date = now.toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `DH-${date}-${rand}`;
}

export async function createOrder(
    data: Omit<Order, 'id' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<Order> {
    const orders = await readOrders();
    const order: Order = {
        ...data,
        id: generateOrderId(),
        status: 'PENDING_PAYMENT',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    orders.push(order);
    await writeOrders(orders);
    return order;
}

export async function getOrder(id: string): Promise<Order | undefined> {
    const orders = await readOrders();
    return orders.find((o) => o.id === id);
}

export async function listOrders(): Promise<Order[]> {
    return readOrders();
}

export async function getOrdersByUserId(userId: string): Promise<Order[]> {
    const orders = await readOrders();
    return orders.filter((o) => o.userId === userId);
}

export async function updateOrderStatus(
    id: string,
    status: OrderStatus
): Promise<Order | undefined> {
    const orders = await readOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return undefined;
    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    await writeOrders(orders);
    return orders[index];
}
