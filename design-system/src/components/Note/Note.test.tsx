import React from "react";
import { render, screen } from "@testing-library/react";
import { Note } from "./Note";

describe("Note", () => {
  it("renders children", () => {
    render(<Note>Important message</Note>);
    expect(screen.getByText("Important message")).toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(<Note title="Heads up">Content</Note>);
    expect(screen.getByText("Heads up")).toBeInTheDocument();
  });

  it("has note role", () => {
    render(<Note>Content</Note>);
    expect(screen.getByRole("note")).toBeInTheDocument();
  });

  it("applies negative variant styles", () => {
    render(<Note variant="negative">Error</Note>);
    expect(screen.getByRole("note")).toHaveClass("bg-[#fff2f2]");
  });
});
