interface ApplicationArgs {
  first: number;
  after?: string;
  status?: string;
  date_start_time?: string;
  date_end_time?: string;
  filter: {
    search?: string;
    orderBy: string;
    sortBy: string;
  };
}
export default ApplicationArgs;
