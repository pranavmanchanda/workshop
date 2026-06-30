import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabList, Tab, TabPanel } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultTab="tab1">
      <TabList>
        <Tab id="tab1">Overview</Tab>
        <Tab id="tab2">Details</Tab>
        <Tab id="tab3" disabled>Disabled</Tab>
      </TabList>
      <TabPanel id="tab1"><p>Overview content</p></TabPanel>
      <TabPanel id="tab2"><p>Details content</p></TabPanel>
    </Tabs>
  ),
};

export const NoDivider: Story = {
  render: () => (
    <Tabs defaultTab="tab1" divider="none">
      <TabList>
        <Tab id="tab1">Tab 1</Tab>
        <Tab id="tab2">Tab 2</Tab>
      </TabList>
      <TabPanel id="tab1"><p>Content 1</p></TabPanel>
      <TabPanel id="tab2"><p>Content 2</p></TabPanel>
    </Tabs>
  ),
};
