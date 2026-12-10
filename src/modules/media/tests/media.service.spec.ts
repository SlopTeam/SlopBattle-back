import { jest } from '@jest/globals';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MediaService } from '../media.service';
import { Media } from '../media.entity';
import { Card } from '../../cards/card.entity';
import { MAX_MEDIA_SIZE } from '../media.storage';
import { MediaSort } from '../models/medias-page.model';

const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');
const JPEG = Buffer.from('ffd8ffe000104a464946', 'hex');
const WEBP = Buffer.concat([
  Buffer.from('RIFF'),
  Buffer.alloc(4),
  Buffer.from('WEBPVP8 '),
]);

describe('MediaService', () => {
  let service: MediaService;
  let dir: string;
  const em = {
    find: jest.fn<(...args: any[]) => any>(),
    create: jest.fn<(...args: any[]) => any>(),
    flush: jest.fn<(...args: any[]) => any>(),
    findOneOrFail: jest.fn<(...args: any[]) => any>(),
    nativeDelete: jest.fn<(...args: any[]) => any>(),
    findAndCount: jest.fn<(...args: any[]) => any>(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    em.create.mockImplementation((_entity, data) => data);
    dir = await mkdtemp(join(tmpdir(), 'media-'));
    process.env.UPLOAD_DIR = dir;
    service = new MediaService(em as any);
  });

  afterEach(async () => {
    delete process.env.UPLOAD_DIR;
    await rm(dir, { recursive: true, force: true });
  });

  it.each([
    ['image/png', PNG, 'png'],
    ['image/jpeg', JPEG, 'jpg'],
    ['image/webp', WEBP, 'webp'],
  ])('stores a %s file and its row', async (mimeType, bytes, ext) => {
    const media = await service.upload({
      data: bytes.toString('base64'),
      mimeType,
    });

    expect(media.key).toMatch(new RegExp(`^[0-9a-f-]{36}\\.${ext}$`));
    expect(em.create).toHaveBeenCalledWith(Media, {
      key: media.key,
      mimeType,
      size: bytes.length,
      name: null,
    });
    expect(em.flush).toHaveBeenCalledTimes(1);
    await expect(readFile(join(dir, media.key))).resolves.toEqual(bytes);
  });

  it('keeps the trimmed original file name, or null when blank', async () => {
    const data = PNG.toString('base64');
    await service.upload({ data, mimeType: 'image/png', name: '  sahur.png ' });
    await service.upload({ data, mimeType: 'image/png', name: '   ' });

    expect(em.create.mock.calls.map(([, row]) => row.name)).toEqual([
      'sahur.png',
      null,
    ]);
  });

  it('findAll lists the newest media first', async () => {
    em.find.mockResolvedValue([]);
    await service.findAll();
    expect(em.find).toHaveBeenCalledWith(
      Media,
      {},
      { orderBy: [{ createdAt: 'desc' }, { id: 'desc' }] },
    );
  });

  it('rejects a file that is not the announced format', async () => {
    await expect(
      service.upload({ data: JPEG.toString('base64'), mimeType: 'image/png' }),
    ).rejects.toThrow("Le fichier n'est pas une image du format annoncé.");
    await expect(readdir(dir)).resolves.toEqual([]);
    expect(em.flush).not.toHaveBeenCalled();
  });

  it('rejects an unsupported type', async () => {
    await expect(
      service.upload({
        data: PNG.toString('base64'),
        mimeType: 'image/svg+xml',
      }),
    ).rejects.toThrow('Format accepté : PNG, JPEG ou WebP.');
  });

  it('rejects an empty or too large file', async () => {
    await expect(
      service.upload({ data: '', mimeType: 'image/png' }),
    ).rejects.toThrow("L'image doit faire au plus 2 Mo.");

    const big = Buffer.concat([PNG, Buffer.alloc(MAX_MEDIA_SIZE)]);
    await expect(
      service.upload({ data: big.toString('base64'), mimeType: 'image/png' }),
    ).rejects.toThrow("L'image doit faire au plus 2 Mo.");
    await expect(readdir(dir)).resolves.toEqual([]);
  });

  it('removes the file when the row cannot be saved', async () => {
    em.flush.mockRejectedValue(new Error('db down'));
    await expect(
      service.upload({ data: PNG.toString('base64'), mimeType: 'image/png' }),
    ).rejects.toThrow('db down');
    await expect(readdir(dir)).resolves.toEqual([]);
  });

  it('remove deletes an unused media row and its file', async () => {
    await writeFile(join(dir, 'a.png'), PNG);
    em.findOneOrFail.mockResolvedValue({ id: 3, key: 'a.png' });
    em.find.mockResolvedValue([]);

    await expect(service.remove(3)).resolves.toBe(true);
    expect(em.find).toHaveBeenCalledWith(Card, { media: 3 });
    expect(em.nativeDelete).toHaveBeenCalledWith(Media, 3);
    await expect(readdir(dir)).resolves.toEqual([]);
  });

  it('remove refuses a media used by cards and names them', async () => {
    await writeFile(join(dir, 'a.png'), PNG);
    em.findOneOrFail.mockResolvedValue({ id: 3, key: 'a.png' });
    em.find.mockResolvedValue([{ title: 'Skibidi' }, { title: 'Rizz' }]);

    await expect(service.remove(3)).rejects.toThrow(
      'Image utilisée par : Skibidi, Rizz.',
    );
    expect(em.nativeDelete).not.toHaveBeenCalled();
    await expect(readdir(dir)).resolves.toEqual(['a.png']);
  });

  describe('findPage', () => {
    it('returns one page with the total, newest first', async () => {
      const items = [{ id: 7 }];
      em.findAndCount.mockResolvedValue([items, 45]);

      const result = await service.findPage(undefined, 2, 20, MediaSort.NEWEST);

      expect(em.findAndCount).toHaveBeenCalledWith(
        Media,
        {},
        {
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
          limit: 20,
          offset: 20,
        },
      );
      expect(result).toEqual({
        items,
        total: 45,
        page: 2,
        pageSize: 20,
        pageCount: 3,
      });
    });

    it('sorts the oldest first on demand', async () => {
      em.findAndCount.mockResolvedValue([[], 0]);
      await service.findPage(undefined, 1, 20, MediaSort.OLDEST);
      expect(em.findAndCount).toHaveBeenCalledWith(
        Media,
        {},
        expect.objectContaining({
          orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        }),
      );
    });

    it('searches the image name and the titles of the cards using it, wildcards escaped', async () => {
      em.findAndCount.mockResolvedValue([[], 0]);
      await service.findPage(
        { search: ' 100%_sahur ' },
        1,
        20,
        MediaSort.NEWEST,
      );
      const pattern = '%100\\%\\_sahur%';
      expect(em.findAndCount.mock.calls[0][1]).toEqual({
        $or: [
          { name: { $ilike: pattern } },
          { cards: { $some: { title: { $ilike: pattern } } } },
        ],
      });
    });

    it('keeps only images no card uses, combined with the search', async () => {
      em.findAndCount.mockResolvedValue([[], 0]);
      await service.findPage(
        { search: 'slop', unused: true },
        1,
        20,
        MediaSort.NEWEST,
      );
      expect(em.findAndCount.mock.calls[0][1]).toMatchObject({
        $or: expect.any(Array),
        cards: { $none: {} },
      });
    });

    it('ignores a blank search and unused: false', async () => {
      em.findAndCount.mockResolvedValue([[], 0]);
      await service.findPage(
        { search: '   ', unused: false },
        1,
        20,
        MediaSort.NEWEST,
      );
      expect(em.findAndCount.mock.calls[0][1]).toEqual({});
    });

    it('clamps page and pageSize', async () => {
      em.findAndCount.mockResolvedValue([[], 0]);
      const result = await service.findPage(
        undefined,
        0,
        500,
        MediaSort.NEWEST,
      );
      expect(em.findAndCount).toHaveBeenCalledWith(
        Media,
        {},
        expect.objectContaining({ limit: 100, offset: 0 }),
      );
      expect(result).toMatchObject({ page: 1, pageSize: 100, pageCount: 1 });
    });
  });
});
