import { jest } from '@jest/globals';
import { MediaResolver } from '../media.resolver';
import type { MediaService } from '../media.service';
import type { Media } from '../media.entity';
import { MediaSort } from '../models/medias-page.model';

describe('MediaResolver', () => {
  let resolver: MediaResolver;
  const service = {
    upload: jest.fn<(...args: any[]) => any>(),
    findAll: jest.fn<(...args: any[]) => any>(),
    remove: jest.fn<(...args: any[]) => any>(),
    findPage: jest.fn<(...args: any[]) => any>(),
  };

  beforeEach(() => {
    jest.resetAllMocks();
    resolver = new MediaResolver(service as unknown as MediaService);
  });

  afterEach(() => {
    delete process.env.PUBLIC_URL;
  });

  it('uploadMedia delegates to upload', async () => {
    const input = { data: 'AA==', mimeType: 'image/png' };
    const media = { id: 1 };
    service.upload.mockResolvedValue(media);
    await expect(resolver.uploadMedia(input)).resolves.toBe(media);
    expect(service.upload).toHaveBeenCalledWith(input);
  });

  it('medias delegates to findAll', async () => {
    const list = [{ id: 2 }, { id: 1 }];
    service.findAll.mockResolvedValue(list);
    await expect(resolver.medias()).resolves.toBe(list);
  });

  it('deleteMedia delegates to remove', async () => {
    service.remove.mockResolvedValue(true);
    await expect(resolver.deleteMedia(4)).resolves.toBe(true);
    expect(service.remove).toHaveBeenCalledWith(4);
  });

  it('mediasPage forwards filter, page, size and sort to findPage', async () => {
    const filter = { search: 'sahur', unused: true };
    const page = { items: [], total: 0, page: 2, pageSize: 10, pageCount: 1 };
    service.findPage.mockResolvedValue(page);
    await expect(
      resolver.mediasPage(filter, 2, 10, MediaSort.OLDEST),
    ).resolves.toBe(page);
    expect(service.findPage).toHaveBeenCalledWith(
      filter,
      2,
      10,
      MediaSort.OLDEST,
    );
  });

  it('url prefixes the key with PUBLIC_URL, without doubling the slash', () => {
    process.env.PUBLIC_URL = 'https://slop.example/';
    expect(resolver.url({ key: 'a.png' } as Media)).toBe(
      'https://slop.example/media/a.png',
    );
  });

  it('url stays relative without PUBLIC_URL', () => {
    expect(resolver.url({ key: 'a.png' } as Media)).toBe('/media/a.png');
  });
});
