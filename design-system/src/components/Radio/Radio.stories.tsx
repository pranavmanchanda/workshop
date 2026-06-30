import type { Meta, StoryObj } from "@storybook/react";
import { Radio } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = { args: { label: "Option A", name: "group" } };
export const Checked: Story = { args: { label: "Option B", name: "group", defaultChecked: true } };
export const Disabled: Story = { args: { label: "Disabled", name: "group", disabled: true } };
export const WithHelp: Story = { args: { label: "Premium", helpText: "Best value plan", name: "plan" } };

export const Group: Story = {
  render: () => (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-[0.875rem] font-medium text-[#111b2b]">Select plan</legend>
      <Radio label="Free" name="plan" value="free" />
      <Radio label="Pro" name="plan" value="pro" />
      <Radio label="Enterprise" name="plan" value="enterprise" />
    </fieldset>
  ),
};
