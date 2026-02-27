const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    currency: "PHP",
    style: "currency",
  }).format(amount);
};

export default formatCurrency;
