import OrdersService from '../services/ordersService.js';

const service = new OrdersService();

export const createOrder = async (req, res) => {
  try {
    const order = await service.createOrder(req.body);
    res.status(201).json(order);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message });
  }
};

export const getOrder = async (req, res) => {
  try {
    const order = await service.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
