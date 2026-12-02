export function calculatePay(hoursText, hourlyRateText, taxRateText) {
  // convert string inputs into numbers
  const hours = Number(hoursText);
  const hourlyRate = Number(hourlyRateText);
  const taxRate = Number(taxRateText);

  let regularPay;
  let overtimePay;
  let totalPay;
  let tax;

  if (hours > 40) {
    regularPay = 40 * hourlyRate;
    overtimePay = (hours - 40) * hourlyRate * 1.5;
  } else {
    regularPay = hours * hourlyRate;
    overtimePay = 0;
  }
  totalPay = regularPay + overtimePay;
  tax = regularPay * (taxRate / 100);

  return {
    regularPay: regularPay,
    overtimePay: overtimePay,
    totalPay: totalPay,
    tax: tax,
  };
}
