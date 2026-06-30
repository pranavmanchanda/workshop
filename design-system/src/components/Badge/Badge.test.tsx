import React from "react";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Beta</Badge>);
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("applies secondary variant by default", () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText("Default")).toHaveClass("bg-[#e7ebee]");
  });

  it("applies negative variant styles", () => {
    render(<Badge variant="negative">Error</Badge>);
    expect(screen.getByText("Error")).toHaveClass("bg-[#ffe0e0]", "text-[#bd002a]");
  });
});
