import React from "react";
import { render, screen } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders initials", () => {
    render(<Avatar initials="JD" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("derives initials from alt when not provided", () => {
    render(<Avatar alt="John Doe" />);
    expect(screen.getByText("JO")).toBeInTheDocument();
  });

  it("renders image when src is provided", () => {
    render(<Avatar src="https://example.com/avatar.png" alt="User" />);
    expect(screen.getByRole("img")).toHaveAttribute("src", "https://example.com/avatar.png");
  });

  it("applies muted opacity", () => {
    render(<Avatar initials="JD" muted />);
    expect(screen.getByText("JD").closest("span")).toHaveClass("opacity-50");
  });
});
