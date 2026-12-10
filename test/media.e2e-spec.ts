import './e2e-env';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { type INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { MikroORM } from '@mikro-orm/postgresql';
import request from 'supertest';
import config from '../src/mikro.config';
import { AppModule } from '../src/app.module';
import { Admin } from '../src/modules/admin/entities/admin.entity';
import { hashPassword } from '../src/modules/auth/password';

/** Media API through HTTP, on the real Nest app and a real (throwaway) Postgres database. */

// 1×1 transparent PNG
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64',
);
const ADMIN = { email: 'e2e-admin@slopbattle.local', password: 'e2e-password' };

type Gql = { data?: any; errors?: { message: string; extensions?: any }[] };

describe('Media API (e2e)', () => {
  let app: INestApplication;
  let uploads: string;
  let token = '';

  const gql = async (
    query: string,
    variables?: Record<string, unknown>,
    auth = true,
  ): Promise<Gql> => {
    const req = request(app.getHttpServer())
      .post('/graphql')
      .send({ query, variables });
    if (auth) req.set('Authorization', `Bearer ${token}`);
    return (await req).body as Gql;
  };

  const upload = async (name?: string) =>
    (
      await gql(
        `mutation ($input: UploadMediaInput!) {
          uploadMedia(input: $input) { id name url cardCount }
        }`,
        {
          input: { data: PNG.toString('base64'), mimeType: 'image/png', name },
        },
      )
    ).data.uploadMedia as { id: string; name: string | null; url: string };

  const page = async (variables: Record<string, unknown> = {}) =>
    (
      await gql(
        `query ($filter: MediaFilterInput, $page: Int, $pageSize: Int, $sort: MediaSort) {
          mediasPage(filter: $filter, page: $page, pageSize: $pageSize, sort: $sort) {
            items { id name cardCount }
            total page pageSize pageCount
          }
        }`,
        variables,
      )
    ).data.mediasPage;

  const names = (result: { items: { name: string | null }[] }) =>
    result.items.map((item) => item.name);

  beforeAll(async () => {
    uploads = await mkdtemp(join(tmpdir(), 'slop-e2e-media-'));
    process.env.UPLOAD_DIR = uploads;

    const orm = await MikroORM.init({
      ...config,
      debug: false,
      // snapshot off: it would write .snapshot-<db>_e2e.json into src/migrations
      migrations: { ...config.migrations, silent: true, snapshot: false },
    });
    await orm.schema.ensureDatabase();
    await orm.schema.drop({ dropMigrationsTable: true });
    await orm.migrator.up();
    const em = orm.em.fork();
    em.create(Admin, {
      email: ADMIN.email,
      passwordHash: await hashPassword(ADMIN.password),
    });
    await em.flush();
    await orm.close();

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    const login = await gql(
      `mutation ($input: LoginInput!) { adminLogin(input: $input) { access_token } }`,
      { input: ADMIN },
      false,
    );
    token = login.data.adminLogin.access_token;
  });

  afterAll(async () => {
    await app?.close();
    await rm(uploads, { recursive: true, force: true });
  });

  it('refuses the media API without an admin token', async () => {
    const result = await gql('{ mediasPage { total } }', {}, false);
    expect(result.errors?.[0].extensions?.code).toBe('UNAUTHENTICATED');
  });

  describe('with three images, one used by a card', () => {
    let tung: { id: string; url: string };
    let skibidi: { id: string; url: string };
    let unnamed: { id: string };

    beforeAll(async () => {
      tung = await upload('  tung-tung.png ');
      skibidi = await upload('skibidi-toilet.png');
      unnamed = await upload();

      const rarity = await gql(
        `mutation { createRarity(input: { name: "E2E" }) { id } }`,
      );
      const card = await gql(
        `mutation ($input: CreateCardInput!) { createCard(input: $input) { id } }`,
        {
          input: {
            title: 'Brr Brr Patapim',
            mediaId: Number(skibidi.id),
            rarityId: Number(rarity.data.createRarity.id),
          },
        },
      );
      expect(card.errors).toBeUndefined();
    });

    it('stores each upload with its trimmed name, as a file in UPLOAD_DIR', async () => {
      expect(tung.url).toMatch(/\/media\/[0-9a-f-]{36}\.png$/);
      expect((await readdir(uploads)).length).toBe(3);
      expect(names(await page())).toEqual([
        null,
        'skibidi-toilet.png',
        'tung-tung.png',
      ]);
    });

    it('counts the cards using each image', async () => {
      const counts = Object.fromEntries(
        (await page()).items.map((m: { id: string; cardCount: number }) => [
          m.id,
          m.cardCount,
        ]),
      );
      expect(counts).toEqual({
        [tung.id]: 0,
        [skibidi.id]: 1,
        [unnamed.id]: 0,
      });
    });

    it('searches the image name, case-insensitively', async () => {
      expect(names(await page({ filter: { search: 'TUNG' } }))).toEqual([
        'tung-tung.png',
      ]);
    });

    it('searches the title of the cards using the image', async () => {
      expect(names(await page({ filter: { search: 'patapim' } }))).toEqual([
        'skibidi-toilet.png',
      ]);
    });

    it('matches LIKE wildcards literally', async () => {
      expect((await page({ filter: { search: '%' } })).total).toBe(0);
    });

    it('keeps only the images no card uses', async () => {
      expect(names(await page({ filter: { unused: true } }))).toEqual([
        null,
        'tung-tung.png',
      ]);
      expect(
        (await page({ filter: { unused: true, search: 'patapim' } })).total,
      ).toBe(0);
    });

    it('sorts by upload date, newest or oldest first', async () => {
      expect(names(await page({ sort: 'OLDEST' }))).toEqual([
        'tung-tung.png',
        'skibidi-toilet.png',
        null,
      ]);
    });

    it('splits the images into pages', async () => {
      const second = await page({ page: 2, pageSize: 2 });
      expect(second).toMatchObject({
        total: 3,
        page: 2,
        pageSize: 2,
        pageCount: 2,
      });
      expect(names(second)).toEqual(['tung-tung.png']);
    });

    it('refuses to delete an image a card uses, naming the card', async () => {
      const result = await gql(`mutation { deleteMedia(id: ${skibidi.id}) }`);
      expect(result.errors?.[0].message).toBe(
        'Image utilisée par : Brr Brr Patapim.',
      );
      expect((await readdir(uploads)).length).toBe(3);
    });

    it('deletes an unused image and its file', async () => {
      const key = tung.url.split('/').pop();
      const result = await gql(`mutation { deleteMedia(id: ${tung.id}) }`);

      expect(result.data?.deleteMedia).toBe(true);
      expect(await readdir(uploads)).not.toContain(key);
      expect(names(await page())).toEqual([null, 'skibidi-toilet.png']);
    });
  });
});
