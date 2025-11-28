import { sql } from "../config/db.js";


export const createTransaction = async (req, res) => {
    try {
        const { title, amount, category, user_id } = req.body;

        if (!title || amount === undefined || !category || !user_id) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await sql`
            INSERT INTO transactions(title, amount, category, user_id)
            VALUES(${title}, ${amount}, ${category}, ${user_id})
            RETURNING id, title, amount::FLOAT, category, user_id, created_at
        `;
        console.log("Transaction created successfully:", result[0]);    
        return res.status(201).json(result[0]);

    } catch (error) {
        console.log("Error creating transaction", error);
        res.status(500).json({ message: "Internal server error" });
    }
};  
   
export const getAllTransactions = async (req, res) => {
    try {
        const { userId } = req.params;
        console.log("Fetching transactions for userId:", userId);

        const transactions = await sql`
            SELECT id, title, amount::FLOAT, category, user_id, created_at FROM transactions
            WHERE user_id = ${userId}
            ORDER BY created_at DESC
        `;

        return res.status(200).json(transactions);

    } catch (error) {
        console.log("Error fetching transactions", error);
        res.status(500).json({ message: "Internal server error" });
    }
};    

export const getSummary = async (req, res) => {
    try {
        const { userId } = req.params;

        console.log("Fetching summary for userId:", userId);
        const summary = await sql`
            SELECT * FROM transactions
            WHERE user_id = ${userId}
        `;

        if(summary.length === 0) {
            return res.status(404).json({ message: "No transactions found for this user" });
        }

        const balanceResult = await sql`
            SELECT COALESCE(SUM(amount), 0)::FLOAT AS balance 
            FROM transactions 
            WHERE user_id = ${userId}
        `;

        const incomeResult = await sql`
            SELECT COALESCE(SUM(amount), 0)::FLOAT AS income 
            FROM transactions 
            WHERE user_id = ${userId} AND amount > 0
        `;

        const expenseResult = await sql`
            SELECT COALESCE(SUM(amount), 0)::FLOAT AS expense 
            FROM transactions 
            WHERE user_id = ${userId} AND amount < 0
        `;

        return res.status(200).json({
            balance: balanceResult[0].balance,
            income: incomeResult[0].income,
            expense: expenseResult[0].expense
        });

    } catch (error) {
        console.log("Error summary", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await sql`
            DELETE FROM transactions 
            WHERE id = ${id}
            RETURNING id, title, amount::FLOAT, category, user_id, created_at
        `;

        if (result.length === 0) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        return res.status(200).json({ message: "Transaction deleted successfully" });

    } catch (error) {
        console.log("Error deleting transaction", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, amount, category } = req.body;

        const result = await sql`
            UPDATE transactions 
            SET title = ${title}, amount = ${amount}, category = ${category}
            WHERE id = ${id}
            RETURNING id, title, amount::FLOAT, category, user_id, created_at
        `;

        if (result.length === 0) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        return res.status(200).json(result[0]);

    } catch (error) {
        console.log("Error updating transaction", error);
        res.status(500).json({ message: "Internal server error" });
    }
};  

