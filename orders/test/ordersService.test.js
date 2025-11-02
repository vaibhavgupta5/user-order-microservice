import { jest } from '@jest/globals';
import OrdersService from '../src/services/ordersService.js';
import axios from 'axios';

describe('OrdersService.createOrder', () => {
  let service;
  let axiosGetSpy;

  beforeEach(() => {
    service = new OrdersService();
    axiosGetSpy = jest.spyOn(axios, 'get');
  });

  afterEach(() => {
    axiosGetSpy.mockRestore();
  });

  test('creates an order when user exists', async () => {
    const fakeUser = { id: 'u1', name: 'Alice' };
    axiosGetSpy.mockResolvedValue({ data: fakeUser });

    const payload = { userId: 'u1', items: [{ name: 'x', price: 10, quantity: 2 }] };
    const result = await service.createOrder(payload);

    expect(axiosGetSpy).toHaveBeenCalled();
    expect(result.total).toBe(20);
    expect(result.user).toEqual({ id: 'u1', name: 'Alice' });
  });

  test('throws 404 when user not found', async () => {
    axiosGetSpy.mockRejectedValue({ response: { status: 404 } });

    await expect(service.createOrder({ userId: 'no', items: [{ price: 1, quantity: 1 }] }))
      .rejects.toMatchObject({ message: 'user not found', status: 404 });
  });

  test('validation: missing userId or empty items', async () => {
    await expect(service.createOrder({ items: [] }))
      .rejects.toMatchObject({ status: 400 });
    
    await expect(service.createOrder({ userId: 'u', items: [] }))
      .rejects.toMatchObject({ status: 400 });
  });
});
