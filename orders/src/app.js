import express from 'express';
import ordersRouter from './routes/orders.js';

const app = express();
app.use(express.json());

app.use('/orders', ordersRouter);
app.get('/', (req, res) => res.send({ service: 'orders', status: 'ok' }));

export default app;
