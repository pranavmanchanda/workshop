import { render, screen } from "@testing-library/react";

function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}

describe("Greeting", () => {
  it("renders the provided name", () => {
    render(<Greeting name="World" />);
    expect(screen.getByRole("heading")).toHaveTextContent("Hello, World!");
  });
});
