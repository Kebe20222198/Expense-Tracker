import { Redis } from '@upstash/redis';
import pkg from '@upstash/ratelimit';
const { Ratelimit, RedisLimiter } = pkg; // RedisLimiter peut être utilisé si nécessaire
import 'dotenv/config';

// Crée le rate limiter correctement
const rateLimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow ? Ratelimit.slidingWindow(5, "10 s") : {
    type: "slidingWindow",
    interval: 10_000, // 60 secondes
    limit: 5
  }
});

export default rateLimit;
