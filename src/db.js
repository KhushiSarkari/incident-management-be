import { Client } from "pg";

export const client = new Client({
    user: 'postgres',
    password: 'admin',
    host: 'localhost',
    port: 5432,
    database: 'postgres',
})

export const connectToDB = async () => {
    await client.connect();

}
