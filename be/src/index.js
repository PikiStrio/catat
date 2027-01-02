import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import debtRoutes from './routes/debts.routes.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/debts', debtRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});