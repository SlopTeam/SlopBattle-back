import { randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Card } from '../cards/card.entity';
import { Media } from './media.entity';
import { UploadMediaInput } from './dto/media.inputs';
import {
  MAX_MEDIA_SIZE,
  MEDIA_FORMATS,
  type MediaType,
  uploadDir,
} from './media.storage';

@Injectable()
export class MediaService {
  constructor(private readonly em: EntityManager) {}

  findAll() {
    return this.em.find(
      Media,
      {},
      { orderBy: [{ createdAt: 'desc' }, { id: 'desc' }] },
    );
  }

  async upload({ data, mimeType }: UploadMediaInput) {
    const format = MEDIA_FORMATS[mimeType as MediaType];
    const bytes = Buffer.from(data, 'base64');
    if (!format) {
      throw new BadRequestException('Format accepté : PNG, JPEG ou WebP.');
    }
    if (bytes.length === 0 || bytes.length > MAX_MEDIA_SIZE) {
      throw new BadRequestException("L'image doit faire au plus 2 Mo.");
    }
    if (!format.matches(bytes)) {
      throw new BadRequestException(
        "Le fichier n'est pas une image du format annoncé.",
      );
    }

    const key = `${randomUUID()}.${format.ext}`;
    const path = join(uploadDir(), key);
    await mkdir(uploadDir(), { recursive: true });
    await writeFile(path, bytes, { flag: 'wx' });

    const media = this.em.create(Media, { key, mimeType, size: bytes.length });
    try {
      await this.em.flush();
    } catch (error) {
      // no row, no file: never leave an unreferenced file behind
      await rm(path, { force: true });
      throw error;
    }
    return media;
  }

  countCards(id: number) {
    return this.em.count(Card, { media: id });
  }

  // shortcut: check then delete is not atomic; a card linked in between loses its image (FK set null). Lock the row if admins ever race on this
  async remove(id: number) {
    const media = await this.em.findOneOrFail(Media, id);
    const cards = await this.em.find(Card, { media: id });
    if (cards.length > 0) {
      throw new ConflictException(
        `Image utilisée par : ${cards.map((card) => card.title).join(', ')}.`,
      );
    }
    await this.em.nativeDelete(Media, id);
    // row first: a failed rm only leaves a stray file, never a row without its file
    await rm(join(uploadDir(), media.key), { force: true });
    return true;
  }
}
