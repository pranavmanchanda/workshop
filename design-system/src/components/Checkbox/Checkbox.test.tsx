import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("renders label", () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText("Accept terms")).toBeInTheDocument();
  });

  it("is checkable", async () => {
    render(<Checkbox label="Check me" />);
    const cb = screen.getByLabelText("Check me");
    expect(cb).not.toBeChecked();
    await userEvent.click(cb);
    expect(cb).toBeChecked();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Checkbox label="Locked" disabled />);
    expect(screen.getByLabelText("Locked")).toBeDisabled();
  });
});
