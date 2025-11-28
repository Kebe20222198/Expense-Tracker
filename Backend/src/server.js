import express from "express";
import dotenv from "dotenv";
import { startServer } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactions from "./routes/transactionsRoute.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(rateLimiter); // middleware limiter
app.use("/api/transactions", transactions);

const PORT = process.env.PORT || 5001;

// Simple middleware log
app.use((req, res, next) => {
    console.log(`Request hit: ${req.method} ${req.url}`);
    next();
});






startServer().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on PORT: ${PORT}`);
    });
});
