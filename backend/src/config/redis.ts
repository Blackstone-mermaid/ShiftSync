import dotenv from 'dotenv';
import Redis from 'ioredis';

dotenv.config();

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const DISABLED = REDIS_URL === 'disabled';

// When REDIS_URL=disabled we export a lightweight stub so the API still runs
// without a Redis server (queues/caching features will be inactive).
const client: any = DISABLED
  ? {
      status: 'disabled',
      on: () => {},
      once: () => {},
      quit: async () => 'OK',
      disconnect: () => {},
    }
  : new Redis(REDIS_URL, {
      maxRetriesPerRequest: 3,
      retryStrategy: (times: number) => Math.min(times * 50, 2000),
      lazyConnect: true,
    });

if (!DISABLED) {
  (client as Redis).connect().catch(() => {});
  client.on('connect', () => console.log('✅ Redis connected'));
  client.on('error', (err: Error) =>
    console.warn('⚠️  Redis unavailable (non-fatal):', err.message)
  );
}

export const redis = client as Redis;

export const disconnectRedis = async (): Promise<void> => {
  if (!DISABLED) await (client as Redis).quit();
};
