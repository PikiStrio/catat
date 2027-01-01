import 'dotenv/config';
import express from 'express';
import usersRoute from './routes/users-route.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/users', usersRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
