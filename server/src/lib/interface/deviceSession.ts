export interface DeviceSessionArgs {
  first: number;
  after?: string;
  user_id: string;
  filter: {
    search?: string;
    orderBy: string;
    sortBy: string;
  };
}
