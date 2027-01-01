import 'dotenv/config';
import express from 'express';
import { db } from './db/index.js';
import { usersTable } from './db/schema.js';
import usersRoute from './routes/users-route.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', async (req, res) => {
  const result = await db.select().from(usersTable);
  res.send(result);
});

app.use('/api/users', usersRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
