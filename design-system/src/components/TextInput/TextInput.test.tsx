import React from "react";
import { render, screen } from "@testing-library/react";
import { TextInput } from "./TextInput";

describe("TextInput", () => {
  it("renders label and input", () => {
    render(<TextInput label="Email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("shows error text", () => {
    render(<TextInput label="Email" errorText="Invalid email" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");
  });

  it("marks input as invalid when errorText is set", () => {
    render(<TextInput label="Email" errorText="Required" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("is disabled when disabled prop is set", () => {
    render(<TextInput label="Field" disabled />);
    expect(screen.getByLabelText("Field")).toBeDisabled();
  });

  it("shows help text when no error", () => {
    render(<TextInput label="Name" helpText="Your full name" />);
    expect(screen.getByText("Your full name")).toBeInTheDocument();
  });
});
