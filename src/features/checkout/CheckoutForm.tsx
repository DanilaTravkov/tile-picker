"use client";

import { Apple, BadgeCheck, CreditCard, Landmark, RotateCcw } from "lucide-react";
import React, { ReactNode, useMemo, useState } from "react";
import { useAppSelector } from "@/app/hooks";
import { calculateGrandTotal, calculateShipping, calculateSubtotal, formatCurrency } from "@/features/cart/cartMath";
import {
  type CheckoutErrors,
  type CheckoutValues,
  validateCheckout
} from "@/features/checkout/checkoutValidation";
import { cn } from "@/shared/lib/classNames";
import type { PaymentMethod } from "@/shared/types";

const defaultValues: CheckoutValues = {
  customerName: "",
  phone: "",
  email: "",
  address: "",
  projectNotes: "",
  cardNumber: "4111 1111 1111 1111",
  expiration: "",
  cvv: ""
};

const methods: Array<{
  id: PaymentMethod;
  label: string;
  icon: ReactNode;
}> = [
  { id: "card", label: "Credit/Debit Card", icon: <CreditCard className="h-8 w-8" /> },
  { id: "paypal", label: "PayPal", icon: <span className="font-display text-4xl text-kiln-navy">P</span> },
  { id: "apple-pay", label: "Apple Pay", icon: <Apple className="h-8 w-8 fill-kiln-ink stroke-[2.4]" /> },
  { id: "bank-transfer", label: "Bank Transfer", icon: <Landmark className="h-8 w-8 text-kiln-teal" /> }
];

export function CheckoutForm({
  variant,
  cartSlot
}: {
  variant: "mobile" | "desktop";
  cartSlot?: ReactNode;
}) {
  const [values, setValues] = useState(defaultValues);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const items = useAppSelector((state) => state.cart.items);
  const totals = useMemo(() => {
    const subtotal = calculateSubtotal(items);
    const shipping = calculateShipping(subtotal);
    return {
      subtotal,
      shipping,
      grandTotal: calculateGrandTotal(items)
    };
  }, [items]);

  const isDesktop = variant === "desktop";

  function updateValue(field: keyof CheckoutValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateCheckout(values, paymentMethod);
    setErrors(validationErrors);
    setSubmitted(Object.keys(validationErrors).length === 0);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn(
        "relative z-10",
        isDesktop
          ? "hidden min-h-[650px] bg-kiln-paper/85 xl:block"
          : "mx-auto block w-full max-w-[820px] px-3 pb-8 sm:px-8 lg:px-10 xl:hidden"
      )}
    >
      {isDesktop ? (
        <DesktopFormContent
          values={values}
          errors={errors}
          paymentMethod={paymentMethod}
          submitted={submitted}
          totals={totals}
          onChange={updateValue}
          onPaymentChange={setPaymentMethod}
        />
      ) : (
        <MobileFormContent
          values={values}
          errors={errors}
          paymentMethod={paymentMethod}
          submitted={submitted}
          totals={totals}
          cartSlot={cartSlot}
          onChange={updateValue}
          onPaymentChange={setPaymentMethod}
        />
      )}
    </form>
  );
}

function DesktopFormContent({
  values,
  errors,
  paymentMethod,
  submitted,
  totals,
  onChange,
  onPaymentChange
}: ContentProps) {
  return (
    <div className="flex h-full min-h-[650px] flex-col p-2.5 pb-3">
      <div className="mb-2.5 flex h-[38px] items-start">
        <h2 className="h-[31px] rounded-[3px] border-2 border-kiln-line bg-kiln-panel/80 px-2 pt-1 font-display text-[20px] uppercase leading-none">
          Order Summary
        </h2>
        <div className="h-[31px] flex-1 border-b-2 border-kiln-line" />
      </div>

      <CustomerFields values={values} errors={errors} onChange={onChange} compact />

      <DesktopTotalsSummary
        subtotal={totals.subtotal}
        shipping={totals.shipping}
        grandTotal={totals.grandTotal}
      />

      <DesktopPaymentSelector selected={paymentMethod} onChange={onPaymentChange} />
      <PaymentDetails
        paymentMethod={paymentMethod}
        values={values}
        errors={errors}
        onChange={onChange}
        compact
      />
      <AlternativePaymentButtons selected={paymentMethod} onChange={onPaymentChange} />

      <SubmitArea submitted={submitted} />
    </div>
  );
}

function MobileFormContent({
  values,
  errors,
  paymentMethod,
  cartSlot,
  onChange,
  onPaymentChange
}: ContentProps & { cartSlot?: ReactNode }) {
  return (
    <div>
      <CustomerFields values={values} errors={errors} onChange={onChange} />
      <div className="my-5">{cartSlot}</div>
      <PaymentSelector selected={paymentMethod} onChange={onPaymentChange} />
      <LinedTextarea
        label="Project Name / Notes"
        value={values.projectNotes}
        error={errors.projectNotes}
        onChange={(value) => onChange("projectNotes", value)}
      />
      <div className="mt-3 text-center font-display text-xl uppercase">Terms&nbsp;&nbsp; Contact</div>
    </div>
  );
}

interface ContentProps {
  values: CheckoutValues;
  errors: CheckoutErrors;
  paymentMethod: PaymentMethod;
  submitted: boolean;
  totals: {
    subtotal: number;
    shipping: number;
    grandTotal: number;
  };
  onChange: (field: keyof CheckoutValues, value: string) => void;
  onPaymentChange: (method: PaymentMethod) => void;
}

function DesktopTotalsSummary({
  subtotal,
  shipping,
  grandTotal
}: {
  subtotal: number;
  shipping: number;
  grandTotal: number;
}) {
  const rows = [
    ["Subtotal", formatCurrency(subtotal)],
    ["Shipping", shipping === 0 ? "$0.00" : formatCurrency(shipping)],
    ["Grand Total", formatCurrency(grandTotal)]
  ];

  return (
    <dl className="mt-6 grid justify-items-end border-t-2 border-kiln-line pt-2 font-display text-[15px] uppercase leading-none">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[auto_124px] gap-2">
          <dt className="text-right">{label}:</dt>
          <dd className="text-right">[ {value} ]</dd>
        </div>
      ))}
      {shipping === 0 ? (
        <div className="mt-4 flex items-center justify-end gap-1 text-right text-[12px] text-kiln-teal">
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Free shipping unlocked
        </div>
      ) : null}
    </dl>
  );
}

function CustomerFields({
  values,
  errors,
  onChange,
  compact = false
}: {
  values: CheckoutValues;
  errors: CheckoutErrors;
  onChange: (field: keyof CheckoutValues, value: string) => void;
  compact?: boolean;
}) {
  return (
    <fieldset className={cn("grid font-display uppercase", compact ? "gap-0 text-[13px]" : "gap-2 text-[16px] sm:gap-3 sm:text-[22px]")}>
      <legend className="sr-only">Customer information</legend>
      <LinedInput
        label="Customer Name"
        value={values.customerName}
        error={errors.customerName}
        compact={compact}
        onChange={(value) => onChange("customerName", value)}
      />
      <div className={cn("grid", compact ? "grid-cols-2 gap-3" : "grid-cols-2 gap-2 sm:gap-5")}>
        <LinedInput
          label="Phone"
          value={values.phone}
          error={errors.phone}
          compact={compact}
          onChange={(value) => onChange("phone", value)}
        />
        <LinedInput
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          compact={compact}
          onChange={(value) => onChange("email", value)}
        />
      </div>
      <LinedInput
        label="Shipping Address"
        value={values.address}
        error={errors.address}
        compact={compact}
        onChange={(value) => onChange("address", value)}
      />
      {compact ? (
        <LinedInput
          label="Project Notes"
          value={values.projectNotes}
          error={errors.projectNotes}
          compact
          onChange={(value) => onChange("projectNotes", value)}
        />
      ) : null}
    </fieldset>
  );
}

function LinedInput({
  label,
  value,
  error,
  onChange,
  compact = false,
  type = "text"
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  compact?: boolean;
  type?: string;
}) {
  return (
    <label className={cn("grid grid-cols-[auto_1fr] gap-2 leading-none", compact ? "items-start" : "items-start")}>
      <span className={cn(compact ? "pt-1" : "pt-[7px] sm:pt-[9px]")}>{label}:</span>
      <span className="block min-w-0">
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "w-full border-0 border-b-2 border-kiln-line bg-transparent px-1 text-kiln-ink outline-none focus:border-kiln-teal",
            compact ? "h-5 text-[13px]" : "h-7 text-lg sm:h-9 sm:text-2xl"
          )}
          aria-invalid={Boolean(error)}
        />
        <span
          className={cn(
            "mt-0.5 block h-[12px] whitespace-nowrap font-display normal-case leading-none text-kiln-clay",
            compact ? "text-[11px]" : "text-xs",
            !error && "invisible"
          )}
        >
          {error ?? "No error"}
        </span>
      </span>
    </label>
  );
}

function LinedTextarea({
  label,
  value,
  error,
  onChange,
  compact = false
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  compact?: boolean;
}) {
  return (
    <label className={cn("mt-3 grid gap-2 font-display uppercase", compact ? "text-sm" : "text-[16px] sm:text-[22px]")}>
      <span>{label}:</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={compact ? 2 : 3}
        className="w-full resize-none border-0 border-b-2 border-t-2 border-kiln-line bg-transparent px-1 py-1 text-base outline-none focus:border-kiln-teal"
        aria-invalid={Boolean(error)}
      />
    </label>
  );
}

function DesktopPaymentSelector({
  selected,
  onChange
}: {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="inline-block rounded-[3px] border-2 border-kiln-line bg-kiln-panel px-2 py-1 font-display text-[16px] uppercase leading-none">
        Select Payment Method:
      </legend>
      <div className="mt-2 grid grid-cols-[1fr_.75fr] gap-3 font-display text-[12px] uppercase leading-none">
        {methods.slice(0, 2).map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            className="flex items-center gap-2 text-left"
            aria-pressed={selected === method.id}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-kiln-line bg-kiln-cream">
              {selected === method.id ? <span className="h-2.5 w-2.5 rounded-full bg-kiln-line" /> : null}
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              {method.id === "card" ? <CreditCard className="h-5 w-5" /> : <span className="font-display text-2xl text-kiln-navy">P</span>}
              {method.label}
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function PaymentSelector({
  selected,
  onChange,
  compact = false
}: {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  compact?: boolean;
}) {
  if (!compact) {
    return (
      <fieldset className="mt-4">
        <legend className="inline-block rounded-[3px] border-2 border-kiln-line bg-kiln-panel px-2 py-1 font-display text-[16px] uppercase leading-none sm:text-[22px]">
          Select Payment Method:
        </legend>
        <div className="mt-1">
          <div className="grid grid-cols-4 overflow-hidden rounded-[3px] border-2 border-kiln-line">
            {methods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => onChange(method.id)}
                className={cn(
                  "flex min-h-[68px] flex-col items-center justify-center gap-1 border-r-2 border-kiln-line bg-kiln-paper px-1 py-2 font-display text-[12px] uppercase leading-none transition hover:bg-kiln-panel last:border-r-0 sm:min-h-[96px] sm:text-[18px]",
                  selected === method.id && "bg-kiln-panel"
                )}
                aria-pressed={selected === method.id}
              >
                <span className="flex items-center gap-2">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 border-kiln-line bg-kiln-cream">
                    {selected === method.id ? <span className="h-2 w-2 rounded-full bg-kiln-line" /> : null}
                  </span>
                  {method.icon}
                </span>
                <span>{method.label}</span>
              </button>
            ))}
          </div>
        </div>
      </fieldset>
    );
  }

  return (
    <fieldset className="mt-4">
      <legend
        className="inline-block rounded-[3px] border-2 border-kiln-line bg-kiln-panel px-2 py-1 font-display text-base uppercase leading-none"
      >
        Select Payment Method:
      </legend>
      <div className="mt-2 grid grid-cols-2 gap-0 overflow-hidden rounded-[3px] border-2 border-kiln-line">
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            className={cn(
              "flex min-h-[90px] flex-col items-center justify-center gap-1 border-kiln-line bg-kiln-paper px-2 py-3 font-display uppercase leading-none transition hover:bg-kiln-panel",
              "border-b-2 border-r-2 text-sm odd:border-r-2 even:border-r-0 [&:nth-last-child(-n+2)]:border-b-0",
              selected === method.id && "bg-kiln-panel"
            )}
            aria-pressed={selected === method.id}
          >
            <span className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-kiln-line bg-kiln-cream">
                {selected === method.id ? <span className="h-2.5 w-2.5 rounded-full bg-kiln-line" /> : null}
              </span>
              {method.icon}
            </span>
            <span>{method.label}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function CardBrandLogos() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="rounded-sm border border-kiln-line bg-white px-1.5 py-0.5 font-sans text-[13px] font-black italic leading-none text-kiln-navy">
        VISA
      </span>
      <span className="relative inline-flex h-6 w-10 items-center rounded-sm border border-kiln-line bg-white">
        <span className="absolute left-1.5 h-4 w-4 rounded-full bg-[#d96b31]" />
        <span className="absolute right-1.5 h-4 w-4 rounded-full bg-[#e8b33d] mix-blend-multiply" />
      </span>
    </div>
  );
}

function PaymentDetails({
  paymentMethod,
  values,
  errors,
  onChange,
  compact = false
}: {
  paymentMethod: PaymentMethod;
  values: CheckoutValues;
  errors: CheckoutErrors;
  onChange: (field: keyof CheckoutValues, value: string) => void;
  compact?: boolean;
}) {
  if (paymentMethod !== "card") {
    return (
      <div className="mt-1 bg-kiln-cream px-3 py-2 font-display text-sm uppercase leading-tight">
        {paymentMethod === "paypal" ? "PayPal redirect will be prepared after validation." : null}
        {paymentMethod === "apple-pay" ? "Apple Pay confirmation will open after validation." : null}
        {paymentMethod === "bank-transfer" ? "Bank transfer instructions will be sent by email." : null}
      </div>
    );
  }

  return (
    <div className={cn("bg-kiln-panel", compact ? "mt-2 p-1" : "mt-3 rounded-md border-2 border-kiln-line p-2")}>
      <div className={cn("mb-1 flex items-center gap-2 font-display uppercase", compact && "mb-2")}>
        <span className={cn("grid place-items-center rounded-full border-2 border-kiln-line", compact ? "h-5 w-5" : "h-4 w-4")}>
          <span className={cn("rounded-full bg-kiln-line", compact ? "h-2.5 w-2.5" : "h-2 w-2")} />
        </span>
        {compact ? <CardBrandLogos /> : <span className="text-lg">Credit/Debit Card</span>}
      </div>
      <label className={cn("grid gap-1 font-display uppercase", compact ? "text-[10px]" : "text-xs")}>
        Card Number
        <input
          type="text"
          inputMode="numeric"
          value={values.cardNumber}
          onChange={(event) => onChange("cardNumber", event.target.value)}
          className={cn("h-8 w-full min-w-0 bg-kiln-cream px-2 text-sm outline-none focus:border-kiln-teal", compact ? "h-[25px] border-0 border-b-2 border-kiln-line rounded-none" : "rounded border-2 border-kiln-line")}
          aria-invalid={Boolean(errors.cardNumber)}
        />
        <span className={cn("block h-[10px] whitespace-nowrap normal-case leading-none text-kiln-clay", compact ? "text-[10px]" : "text-xs", !errors.cardNumber && "invisible")}>
          {errors.cardNumber ?? "No error"}
        </span>
      </label>
      <div className="mt-1 grid grid-cols-2 gap-2">
        <label className={cn("grid min-w-0 gap-1 font-display uppercase", compact ? "text-[10px]" : "text-xs")}>
          Expiration
          <input
            type="text"
            placeholder={compact ? "EXPIRATION /" : "MM/YY"}
            value={values.expiration}
            onChange={(event) => onChange("expiration", event.target.value)}
            className={cn("h-8 w-full min-w-0 bg-kiln-cream px-2 text-sm outline-none focus:border-kiln-teal", compact ? "h-[25px] border-0 border-b-2 border-kiln-line rounded-none" : "rounded border-2 border-kiln-line")}
            aria-invalid={Boolean(errors.expiration)}
          />
          <span className={cn("block h-[10px] whitespace-nowrap normal-case leading-none text-kiln-clay", compact ? "text-[10px]" : "text-xs", !errors.expiration && "invisible")}>
            {errors.expiration ?? "No error"}
          </span>
        </label>
        <label className={cn("grid min-w-0 gap-1 font-display uppercase", compact ? "text-[10px]" : "text-xs")}>
          CVV
          <input
            type="text"
            inputMode="numeric"
            placeholder={compact ? "CVV" : undefined}
            value={values.cvv}
            onChange={(event) => onChange("cvv", event.target.value)}
            className={cn("h-8 w-full min-w-0 bg-kiln-cream px-2 text-sm outline-none focus:border-kiln-teal", compact ? "h-[25px] border-0 border-b-2 border-kiln-line rounded-none" : "rounded border-2 border-kiln-line")}
            aria-invalid={Boolean(errors.cvv)}
          />
          <span className={cn("block h-[10px] whitespace-nowrap normal-case leading-none text-kiln-clay", compact ? "text-[10px]" : "text-xs", !errors.cvv && "invisible")}>
            {errors.cvv ?? "No error"}
          </span>
        </label>
      </div>
    </div>
  );
}

function AlternativePaymentButtons({
  selected,
  onChange
}: {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}) {
  return (
    <div className="mt-2 grid grid-cols-2 gap-2">
      {methods.slice(2).map((method) => (
        <button
          key={method.id}
          type="button"
          onClick={() => onChange(method.id)}
          className={cn(
            "flex h-[54px] flex-col items-center justify-center bg-kiln-paper font-display text-[12px] uppercase leading-none transition hover:bg-kiln-panel",
            selected === method.id && "bg-kiln-panel"
          )}
        >
          <span className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-kiln-line bg-kiln-cream">
              {selected === method.id ? <span className="h-3 w-3 rounded-full bg-kiln-line" /> : null}
            </span>
            {method.icon}
          </span>
          <span>{method.label}</span>
        </button>
      ))}
    </div>
  );
}

function SubmitArea({ submitted, mobile = false }: { submitted: boolean; mobile?: boolean }) {
  return (
    <div className="mt-2 grid gap-2 pb-1">
      <button
        type="submit"
        className={cn(
          "rounded-md border-2 border-kiln-line bg-kiln-navy px-4 py-2 font-display uppercase leading-none text-kiln-cream shadow-[2px_2px_0_#111] transition hover:-translate-y-0.5",
          mobile ? "text-2xl" : "text-[21px]"
        )}
      >
        Place Secure Order
      </button>
      {submitted ? (
        <div className="flex items-center justify-center gap-2 font-display uppercase text-kiln-teal">
          <BadgeCheck className="h-5 w-5" aria-hidden="true" />
          Order details validated
        </div>
      ) : null}
    </div>
  );
}
