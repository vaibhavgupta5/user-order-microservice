import axios from 'axios';
import config from '../config.js';

let Order;
try {
  const module = await import('../models/Order.js');
  Order = module.default;
} catch (err) {
  Order = null;
}

class OrdersService {
  constructor() {
    this.store = new Map();
    this.nextId = 1;
  }

  async getUserFromService(userId) {
    try {
      const url = `${config.USERS_SERVICE_BASE_URL}/users/${userId}`;
      const response = await axios.get(url, { timeout: 2000 });
      return response.data;
    } catch (err) {
      if (err.response && err.response.status === 404) {
        return null;
      }
      throw new Error('Users service unavailable');
    }
  }

  async createOrder(data) {
    if (!data || !data.userId) {
      const err = new Error('userId is required');
      err.status = 400;
      throw err;
    }

    if (!Array.isArray(data.items) || data.items.length === 0) {
      const err = new Error('items must be a non-empty array');
      err.status = 400;
      throw err;
    }

    const user = await this.getUserFromService(data.userId);
    if (!user) {
      const err = new Error('user not found');
      err.status = 404;
      throw err;
    }

    const total = data.items.reduce((sum, item) => {
      return sum + (item.price || 0) * (item.quantity || 1);
    }, 0);

    const orderData = {
      userId: data.userId,
      items: data.items,
      total,
      status: 'created'
    };

    let order;
    if (Order && config.MONGO_URI) {
      order = await Order.create(orderData);
    } else {
      const id = String(this.nextId++);
      order = { _id: id, ...orderData, createdAt: new Date() };
      this.store.set(id, order);
    }

    return {
      ...order,
      user: { id: user.id || user._id, name: user.name }
    };
  }

  async getOrderById(id) {
    if (Order && config.MONGO_URI) {
      return await Order.findById(id).lean();
    }
    return this.store.get(id) || null;
  }
}

export default OrdersService;
