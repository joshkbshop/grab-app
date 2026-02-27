interface BookingArgs {
  first: number;
  after?: string;
  type?: string;
  status?: string;
  user_id?: string;
  branch_id?: string;
  schedule_start_time?: string;
  schedule_end_time?: string;
  filter: {
    search?: string;
    orderBy: string;
    sortBy: string;
  };
}

export default BookingArgs;
