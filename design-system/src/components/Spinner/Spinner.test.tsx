import React from "react";
import { render, screen } from "@testing-library/react";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("has status role", () => {
    render(<Spinner />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows accessible label", () => {
    render(<Spinner label="Please wait" />);
    expect(screen.getByRole("status", { name: "Please wait" })).toBeInTheDocument();
  });
});
