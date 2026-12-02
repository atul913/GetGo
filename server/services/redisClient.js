// services/redisClient.js
const { createClient } = require("redis");

const useRedis = process.env.USE_REDIS === "true";
let client = null;

// Mock store imitating basic Redis commands using a JS Map
const mockStore = new Map();
const mockClient = {
    get: async (key) => {
        const entry = mockStore.get(key);
        if (!entry) return null;
        if (entry.expiry && Date.now() > entry.expiry) {
            mockStore.delete(key);
            return null;
        }
        return entry.val;
    },
    set: async (key, val, options = {}) => {
        const entry = { val };
        if (options && options.EX) {
            entry.expiry = Date.now() + options.EX * 1000;
        }
        mockStore.set(key, entry);
        return "OK";
    },
    del: async (key) => {
        const existed = mockStore.has(key);
        mockStore.delete(key);
        return existed ? 1 : 0;
    },
    sAdd: async (key, member) => {
        if (!mockStore.has(key)) {
            mockStore.set(key, new Set());
        }
        const set = mockStore.get(key);
        const sizeBefore = set.size;
        set.add(member.toString());
        return set.size > sizeBefore ? 1 : 0;
    },
    sRem: async (key, member) => {
        if (!mockStore.has(key)) return 0;
        const set = mockStore.get(key);
        const deleted = set.delete(member.toString());
        if (set.size === 0) {
            mockStore.delete(key);
        }
        return deleted ? 1 : 0;
    },
    sMembers: async (key) => {
        if (!mockStore.has(key)) return [];
        const val = mockStore.get(key);
        if (val instanceof Set) {
            return Array.from(val);
        }
        return [];
    },
    connect: async () => {
        console.log("[Redis Mock] Connected successfully");
    },
    quit: async () => { },
    isMock: true
};

if (useRedis) {
    const url = process.env.REDIS_URL;
    if (!url) {
        console.warn("[Redis] USE_REDIS=true but REDIS_URL is missing. Using local Mock store.");
        client = mockClient;
    } else {
        const safeUrl = url.replace(/\/\/[^@]+@/, "//***@");
        console.log(`[Redis] Connecting to database at: ${safeUrl}`);

        client = createClient({
            url,
            socket: {
                connectTimeout: 5000,
                reconnectStrategy: (retries) => {
                    if (retries >= 3) {
                        return new Error("Redis max connection retries reached");
                    }
                    return Math.min((retries + 1) * 500, 2000);
                }
            }
        });

        client.on("error", (err) => {
            console.error("[Redis Client Error]", err.message);
        });

        // Proactively connect; fall back cleanly to mockClient if unreachable
        client.connect().catch((err) => {
            console.warn("[Redis] Initial connection failed. Falling back to local Mock store.", err.message);
            client = mockClient;
        });
    }
} else {
    console.log("[Redis] Client disabled by config (USE_REDIS=false). Using local Mock store.");
    client = mockClient;
}

const getActiveClient = () => (client && (client.isMock || client.isReady) ? client : mockClient);

module.exports = {
    get: async (key) => getActiveClient().get(key),
    set: async (key, val, options) => getActiveClient().set(key, val, options),
    del: async (key) => getActiveClient().del(key),
    sAdd: async (key, member) => getActiveClient().sAdd(key, member),
    sRem: async (key, member) => getActiveClient().sRem(key, member),
    sMembers: async (key) => getActiveClient().sMembers(key)
};
