import express from "express";
import { createTransaction, getAllTransactions, getSummary, deleteTransaction, updateTransaction } from "../controllers/transactionsControllers.js";

const router = express.Router();

router.post("/", createTransaction);
router.get("/summary/:userId", getSummary);
router.get("/:userId", getAllTransactions);
router.delete("/:id", deleteTransaction);
router.put("/:id", updateTransaction);

export default router;