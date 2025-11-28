
import { neon } from "@neondatabase/serverless";
import "dotenv/config";   

// Creer la connection avec la base de donnees 
export const sql = neon(process.env.DATABASE_URL);


// ======================================
//  CREATE TABLE IF NOT EXISTS
// ======================================
export async function startServer() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS transactions (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255) NOT NULL,
                title VARCHAR(255) NOT NULL,
                amount DECIMAL(10,2) NOT NULL,
                category VARCHAR(50) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        console.log("Database table 'transactions' ensured successfully");
    } catch (error) {
        console.error("Error initializing database:", error);
        process.exit(1);
    }
}