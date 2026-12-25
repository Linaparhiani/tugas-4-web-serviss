
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /destinasi harus mengembalikan status 200 dan array', async () => {
    const response = await request(app.getHttpServer())
      .get('/destinasi')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /destinasi tanpa token harus ditolak dengan status 401', () => {
    return request(app.getHttpServer())
      .post('/destinasi')
      .send({})
      .expect(401);
  });

  afterEach(async () => {
    await app.close();
  });
});
