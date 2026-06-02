import { validateCheckout, type CheckoutValues } from "@/features/checkout/checkoutValidation";

const validValues: CheckoutValues = {
  customerName: "A. Smith",
  phone: "555-0123",
  email: "a.smith@example.com",
  address: "42 Kiln Street",
  projectNotes: "",
  cardNumber: "4111 1111 1111 1111",
  expiration: "12/30",
  cvv: "123"
};

describe("checkout validation", () => {
  it("requires customer contact fields and valid email", () => {
    const errors = validateCheckout(
      {
        ...validValues,
        customerName: "",
        phone: "",
        email: "not-an-email",
        address: ""
      },
      "card"
    );

    expect(errors.customerName).toBe("Required");
    expect(errors.phone).toBe("Required");
    expect(errors.email).toBe("Valid email required");
    expect(errors.address).toBe("Required");
  });

  it("validates credit card details for card payments", () => {
    const errors = validateCheckout(
      {
        ...validValues,
        cardNumber: "123",
        expiration: "99/99",
        cvv: "x"
      },
      "card"
    );

    expect(errors.cardNumber).toBe("Valid card number required");
    expect(errors.expiration).toBe("Use MM/YY");
    expect(errors.cvv).toBe("CVV required");
  });

  it("does not require card details for alternate payment methods", () => {
    const errors = validateCheckout(
      {
        ...validValues,
        cardNumber: "",
        expiration: "",
        cvv: ""
      },
      "paypal"
    );

    expect(errors.cardNumber).toBeUndefined();
    expect(errors.expiration).toBeUndefined();
    expect(errors.cvv).toBeUndefined();
  });

  it("accepts a complete card checkout", () => {
    expect(validateCheckout(validValues, "card")).toEqual({});
  });
});
