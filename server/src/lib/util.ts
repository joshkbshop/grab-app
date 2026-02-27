export const select = {
  booking_id: true,
  amount: true,
  status: true,
  type: true,
  schedule_start_time: true,
  schedule_end_time: true,
  is_deleted: true,
  created_at: true,
  updated_at: true,
  service: { select: { service_id: true, name: true } },
  branch: { select: { branch_id: true, name: true, location: true } },
  items: {
    select: {
      booking_item_id: true,
      DurationPrice: {
        select: {
          duration_price_id: true,
          duration: true,
          price: true,
          service: { select: { name: true } },
        },
      },
      addons: {
        select: {
          booking_item_addon_id: true,
          durationPrice: {
            select: {
              duration_price_id: true,
              duration: true,
              price: true,
              service: { select: { name: true } },
            },
          },
        },
      },
    },
  },
  customer: {
    select: {
      user_id: true,
      email: true,
      Profile: { select: { first_name: true, last_name: true } },
    },
  },
  therapist: { select: { user_id: true } },
};
