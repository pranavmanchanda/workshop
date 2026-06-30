import React from "react";
import { render, screen } from "@testing-library/react";
import { Select } from "./Select";

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

describe("Select", () => {
  it("renders label and select", () => {
    render(<Select label="Pick one" options={options} />);
    expect(screen.getByLabelText("Pick one")).toBeInTheDocument();
  });

  it("shows error text", () => {
    render(<Select label="Pick one" options={options} errorText="Required" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });

  it("is disabled when disabled prop is set", () => {
    render(<Select label="Pick one" options={options} disabled />);
    expect(screen.getByLabelText("Pick one")).toBeDisabled();
  });

  it("renders all options", () => {
    render(<Select label="Pick one" options={options} />);
    expect(screen.getByRole("option", { name: "Alpha" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Beta" })).toBeInTheDocument();
  });
});
