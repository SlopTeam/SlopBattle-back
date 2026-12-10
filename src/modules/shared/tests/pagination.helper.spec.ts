import { PaginationHelper } from '../pagination.helper';

describe('PaginationHelper', () => {
  it('pageWindow turns a page into limit and offset', () => {
    expect(PaginationHelper.pageWindow(3, 20)).toEqual({
      page: 3,
      pageSize: 20,
      limit: 20,
      offset: 40,
    });
  });

  it('pageWindow clamps the page to 1 and the size to 1..100', () => {
    expect(PaginationHelper.pageWindow(0, 0)).toMatchObject({
      page: 1,
      pageSize: 1,
      offset: 0,
    });
    expect(PaginationHelper.pageWindow(-4, 500)).toMatchObject({
      page: 1,
      pageSize: 100,
    });
  });

  it('toPage counts the pages, at least one', () => {
    const window = PaginationHelper.pageWindow(1, 20);
    expect(PaginationHelper.toPage([], 0, window).pageCount).toBe(1);
    expect(PaginationHelper.toPage([], 40, window).pageCount).toBe(2);
    expect(PaginationHelper.toPage([], 41, window).pageCount).toBe(3);
  });

  it('escapeLike matches LIKE wildcards literally', () => {
    expect(PaginationHelper.escapeLike('50%_off\\')).toBe('50\\%\\_off\\\\');
  });
});
