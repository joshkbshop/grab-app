export default interface UserArgs {
  first: number;
  after?: string;
  role?: string;
  date_start_time: string;
  date_end_time: string;
  active?: unknown;
  filter: {
    search?: string;
    orderBy: string;
    sortBy: string;
  };
}
