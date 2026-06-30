import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabList, Tab, TabPanel } from "./Tabs";

function TestTabs() {
  return (
    <Tabs defaultTab="a">
      <TabList>
        <Tab id="a">Alpha</Tab>
        <Tab id="b">Beta</Tab>
        <Tab id="c" disabled>Gamma</Tab>
      </TabList>
      <TabPanel id="a">Alpha content</TabPanel>
      <TabPanel id="b">Beta content</TabPanel>
      <TabPanel id="c">Gamma content</TabPanel>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("renders default tab panel", () => {
    render(<TestTabs />);
    expect(screen.getByText("Alpha content")).toBeInTheDocument();
    expect(screen.queryByText("Beta content")).not.toBeInTheDocument();
  });

  it("switches panel on tab click", async () => {
    render(<TestTabs />);
    await userEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByText("Beta content")).toBeInTheDocument();
    expect(screen.queryByText("Alpha content")).not.toBeInTheDocument();
  });

  it("does not switch when disabled tab is clicked", async () => {
    render(<TestTabs />);
    await userEvent.click(screen.getByRole("tab", { name: "Gamma" }));
    expect(screen.getByText("Alpha content")).toBeInTheDocument();
  });
});
