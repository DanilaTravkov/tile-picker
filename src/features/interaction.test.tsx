import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/app/store";
import { ShoppingCart } from "@/features/cart/ShoppingCart";
import { CheckoutForm } from "@/features/checkout/CheckoutForm";
import { DesignTool } from "@/features/design/DesignTool";

function renderWithStore(ui: React.ReactElement): AppStore {
  const store = makeStore();
  render(<Provider store={store}>{ui}</Provider>);
  return store;
}

describe("interactive UI wiring", () => {
  it("updates quantity and removes cart rows from the Shopping Cart UI", () => {
    const store = renderWithStore(<ShoppingCart />);

    fireEvent.click(screen.getAllByLabelText("Decrease quantity")[0]);
    expect(store.getState().cart.items[0].quantity).toBe(149);

    fireEvent.click(screen.getAllByLabelText("Increase quantity")[0]);
    expect(store.getState().cart.items[0].quantity).toBe(150);

    fireEvent.change(screen.getAllByLabelText("Quantity")[0], { target: { value: "33" } });
    expect(store.getState().cart.items[0].quantity).toBe(33);

    fireEvent.click(screen.getByLabelText("Remove Ocean Wave from cart"));
    expect(store.getState().cart.items.map((tile) => tile.id)).not.toContain("ocean-wave");
  });

  it("selects palette tiles and places them on the Design Tool grid", () => {
    const store = renderWithStore(<DesignTool />);

    fireEvent.click(screen.getAllByTitle("Select Forest Fern")[0]);
    fireEvent.click(screen.getByLabelText("Design grid cell 1"));

    expect(store.getState().design.selectedTileId).toBe("forest-fern");
    expect(store.getState().design.grid[0]).toBe("forest-fern");

    fireEvent.doubleClick(screen.getByLabelText("Design grid cell 1"));
    expect(store.getState().design.grid[0]).toBeNull();
  });

  it("keeps mobile checkout to payment selection without card detail fields", () => {
    renderWithStore(<CheckoutForm variant="mobile" />);

    const paypalButton = screen.getByRole("button", { name: /paypal/i });
    fireEvent.click(paypalButton);

    expect(paypalButton.getAttribute("aria-pressed")).toBe("true");
    expect(screen.queryByText("Card Number")).toBeNull();
  });

  it("validates submitted checkout fields", () => {
    renderWithStore(<CheckoutForm variant="desktop" />);

    fireEvent.click(screen.getByText("Place Secure Order"));

    expect(screen.getAllByText("Required").length).toBeGreaterThan(0);
    expect(screen.getByText("Valid email required")).toBeTruthy();
    expect(screen.getByText("CVV required")).toBeTruthy();
  });
});
