import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pill } from "./Pill";

describe("Pill", () => {
  it("renders children", () => {
    render(<Pill>Tag</Pill>);
    expect(screen.getByText("Tag")).toBeInTheDocument();
  });

  it("renders close button when onClose is provided", () => {
    render(<Pill onClose={() => {}}>Tag</Pill>);
    expect(screen.getByRole("button", { name: "Remove" })).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const onClose = jest.fn();
    render(<Pill onClose={onClose}>Tag</Pill>);
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("applies deleted styles", () => {
    render(<Pill deleted>Tag</Pill>);
    expect(screen.getByText("Tag").closest("span")).toHaveClass("line-through");
  });
});
