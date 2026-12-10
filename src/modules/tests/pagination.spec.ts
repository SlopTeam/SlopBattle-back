import { escapeLike, pageWindow, toPage } from '../pagination';

describe('pagination', () => {
  it('pageWindow turns a page into limit and offset', () => {
    expect(pageWindow(3, 20)).toEqual({
      page: 3,
      pageSize: 20,
      limit: 20,
      offset: 40,
    });
  });

  it('pageWindow clamps the page to 1 and the size to 1..100', () => {
    expect(pageWindow(0, 0)).toMatchObject({ page: 1, pageSize: 1, offset: 0 });
    expect(pageWindow(-4, 500)).toMatchObject({ page: 1, pageSize: 100 });
  });

  it('toPage counts the pages, at least one', () => {
    const window = pageWindow(1, 20);
    expect(toPage([], 0, window).pageCount).toBe(1);
    expect(toPage([], 40, window).pageCount).toBe(2);
    expect(toPage([], 41, window).pageCount).toBe(3);
  });

  it('escapeLike matches LIKE wildcards literally', () => {
    expect(escapeLike('50%_off\\')).toBe('50\\%\\_off\\\\');
  });
});
