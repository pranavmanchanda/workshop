import React from "react";
import { render, screen } from "@testing-library/react";
import { TextLink } from "./TextLink";

describe("TextLink", () => {
  it("renders as anchor", () => {
    render(<TextLink href="#">Click here</TextLink>);
    expect(screen.getByRole("link", { name: "Click here" })).toBeInTheDocument();
  });

  it("applies primary variant by default", () => {
    render(<TextLink href="#">Link</TextLink>);
    expect(screen.getByRole("link")).toHaveClass("text-[#036fe3]");
  });

  it("passes href correctly", () => {
    render(<TextLink href="/about">About</TextLink>);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/about");
  });
});
