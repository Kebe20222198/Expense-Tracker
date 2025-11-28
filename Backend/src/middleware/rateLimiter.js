import rateLimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    const { success } = await rateLimit.limit("my-rate-limit");

    if (!success) {
      return res.status(429).json({
        message: "Too many requests, please try again later",
      });
    }

    next(); // laisser la requête continuer
  } catch (error) {
    console.error("Rate limit error:", error);
    next(); // ne bloque pas l'utilisateur si le rate limiter a un problème
  }
};

export default rateLimiter;


