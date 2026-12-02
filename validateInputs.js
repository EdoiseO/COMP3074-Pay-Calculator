export function validateInputs(hoursInput, hourlyRateInput, taxRateInput) {
  const hours = Number(hoursInput);
  const hourlyRate = Number(hourlyRateInput);
  const taxRate = Number(taxRateInput);

  //Regex format check
  const regex = /^\d+(\.\d{1,2})?$/; // returns true for valid inputs

  //key value pair errors for each input
  const errors = {
    hours: null,
    hourlyRate: null,
    taxRate: null,
  };

  //Calidation check process
  if (
    hoursInput === "" ||
    isNaN(hours) ||
    hours < 0 ||
    !regex.test(hoursInput) //I want true for invalid inputs so ! is used to say yes this is an invalid input
  ) {
    errors.hours = "Hours worked must be a number, 0 or more.";
  }

  if (
    hourlyRateInput === "" ||
    isNaN(hourlyRate) ||
    hourlyRate <= 0 ||
    !regex.test(hourlyRateInput) //I want true for invalid inputs so ! is used to say yes this is an invalid input
  ) {
    errors.hourlyRate =
      "Hourly rate must be more than $0, with up to 2 decimal places.";
  }

  if (
    taxRateInput === "" ||
    isNaN(taxRate) ||
    taxRate < 0 ||
    taxRate > 100 ||
    !regex.test(taxRateInput) //I want true for invalid inputs so ! is used to say yes this is an invalid input
  ) {
    errors.taxRate =
      "Tax rate must be between 0 and 100, with up to 2 decimal places.";
  }

  return errors;
}
