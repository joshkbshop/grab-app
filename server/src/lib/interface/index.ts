export default interface Args {
  first: number;
  after?: string;
  category?: string;
  user_id?: string;
  filter: {
    search?: string;
    orderBy: string;
    sortBy: string;
  };
}
