/** A requested page once clamped, with the matching SQL limit and offset. */
export interface PageWindow {
  page: number;
  pageSize: number;
  limit: number;
  offset: number;
}
