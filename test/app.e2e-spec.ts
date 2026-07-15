import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Lion Hub API (e2e)', () => {
  let app: INestApplication<App>;
  let adminToken: string;
  let embonorToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /api/auth/login admin', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ username: 'admin', password: 'admin' })
      .expect(200);

    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user.roles).toEqual(['admin']);
    adminToken = res.body.accessToken as string;
  });

  it('POST /api/auth/login embonor', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ username: 'embonor', password: 'embonor' })
      .expect(200);

    expect(res.body.user.roles).toEqual(['embonor']);
    embonorToken = res.body.accessToken as string;
  });

  it('GET /api/clients requires auth', async () => {
    await request(app.getHttpServer()).get('/api/clients').expect(401);
  });

  it('GET /api/clients as admin returns all', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/clients')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body).toHaveLength(3);
    expect(res.body[0].id).toBe('embonor');
  });

  it('GET /api/clients as embonor returns only embonor', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/clients')
      .set('Authorization', `Bearer ${embonorToken}`)
      .expect(200);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].id).toBe('embonor');
  });

  it('GET embonor jobs as embonor ok', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/embonor/jobs')
      .set('Authorization', `Bearer ${embonorToken}`)
      .expect(200);

    expect(res.body).toHaveLength(21);
    expect(res.body[0]['Nombre Comun']).toBeDefined();
  });

  it('GET embol as embonor is forbidden', async () => {
    await request(app.getHttpServer())
      .get('/api/embol/chart')
      .set('Authorization', `Bearer ${embonorToken}`)
      .expect(403);
  });

  it('GET polpaico as admin ok', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/polpaico/dashboard')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.kpis).toHaveLength(3);
  });
});
