import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio } from "./Radio";

describe("Radio", () => {
  it("renders label", () => {
    render(<Radio label="Option A" name="group" />);
    expect(screen.getByLabelText("Option A")).toBeInTheDocument();
  });

  it("is selectable", async () => {
    render(<Radio label="Select me" name="group" />);
    const radio = screen.getByLabelText("Select me");
    expect(radio).not.toBeChecked();
    await userEvent.click(radio);
    expect(radio).toBeChecked();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Radio label="Locked" name="group" disabled />);
    expect(screen.getByLabelText("Locked")).toBeDisabled();
  });
});
