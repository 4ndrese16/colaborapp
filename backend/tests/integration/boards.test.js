import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../app';       // Ajusta ruta a tu app Express
import { sequelize } from '../database';
import Board from '../models/Board';

let token;
let boardId;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  // Logueo para obtener token (ajusta email y password)
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'testuser@example.com', password: 'password123' });

  token = res.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Boards API', () => {

  it('Debe crear un nuevo board', async () => {
    const res = await request(app)
      .post('/api/boards')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Proyecto Test',
        description: 'Descripción test',
        deadline: '2025-12-31'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Proyecto Test');

    boardId = res.body.id;
  });

  it('Debe obtener los boards del usuario', async () => {
    const res = await request(app)
      .get('/api/boards')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  it('Debe obtener un board por id', async () => {
    const res = await request(app)
      .get(`/api/boards/${boardId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(boardId);
  });

  it('Debe eliminar un board', async () => {
    const res = await request(app)
      .delete(`/api/boards/${boardId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/eliminado correctamente/i);

    // Confirmar que se eliminó
    const deleted = await Board.findByPk(boardId);
    expect(deleted).toBeNull();
  });

});
