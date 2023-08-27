export const NumberToDollar = (number: number) => {
  let num = new Intl.NumberFormat(`en-US`, {
    style: "currency",
    currency: `USD`,
  });

  return num.format(number);
};
