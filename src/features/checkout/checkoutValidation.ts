import type { PaymentMethod } from "@/shared/types";

export interface CheckoutValues {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  projectNotes: string;
  cardNumber: string;
  expiration: string;
  cvv: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckout(values: CheckoutValues, paymentMethod: PaymentMethod): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!values.customerName.trim()) {
    errors.customerName = "Required";
  }

  if (!values.phone.trim()) {
    errors.phone = "Required";
  }

  if (!values.address.trim()) {
    errors.address = "Required";
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Valid email required";
  }

  if (paymentMethod === "card") {
    const digits = values.cardNumber.replace(/\D/g, "");
    if (!isValidCardNumber(digits)) {
      errors.cardNumber = "Valid card number required";
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiration.trim())) {
      errors.expiration = "Use MM/YY";
    }
    if (!/^\d{3,4}$/.test(values.cvv.trim())) {
      errors.cvv = "CVV required";
    }
  }

  return errors;
}

export function isValidCardNumber(digits: string): boolean {
  if (!/^\d{13,19}$/.test(digits)) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;

  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
