import type { PageWindow } from './interfaces/page-window.interface';

/** Pagination and search helpers shared by the *Page queries (cardsPage, mediasPage). */
export class PaginationHelper {
  /** Largest page any paginated query returns, whatever the client asks for. */
  static readonly MAX_PAGE_SIZE = 100;

  /** Clamps a requested page to 1.. and its size to 1..MAX_PAGE_SIZE. */
  static pageWindow(page: number, pageSize: number): PageWindow {
    const size = Math.min(
      Math.max(pageSize, 1),
      PaginationHelper.MAX_PAGE_SIZE,
    );
    const current = Math.max(page, 1);
    return {
      page: current,
      pageSize: size,
      limit: size,
      offset: (current - 1) * size,
    };
  }

  /** The GraphQL page shape shared by the *Page types: pageCount is at least 1, even when empty. */
  static toPage<T>(items: T[], total: number, { page, pageSize }: PageWindow) {
    return {
      items,
      total,
      page,
      pageSize,
      pageCount: Math.max(1, Math.ceil(total / pageSize)),
    };
  }

  /** LIKE wildcards typed by the user are matched literally. */
  static escapeLike(text: string) {
    return text.replace(/[\\%_]/g, '\\$&');
  }
}
