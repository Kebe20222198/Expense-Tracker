import { sql } from './src/config/db.js';

async function check() {
    try {
        const result = await sql`SELECT * FROM transactions`;
        console.log("Transaction count:", result.length);
        console.log("Transactions:", result);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

check();
