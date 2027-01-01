import 'dotenv/config';
import express from 'express';
import { drizzle } from 'drizzle-orm/node-postgres';
import { usersTable } from './db/schema.js';

const app = express();
const port = process.env.PORT || 3000;
const db = drizzle(process.env.DATABASE_URL);

app.use(express.json());

app.get('/', async (req, res) => {
  const result = await db.select().from(usersTable);
  res.send(result);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});