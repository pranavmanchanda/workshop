import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = { args: { label: "Accept terms" } };
export const Checked: Story = { args: { label: "Checked", defaultChecked: true } };
export const Indeterminate: Story = { args: { label: "Indeterminate", indeterminate: true } };
export const Disabled: Story = { args: { label: "Disabled", disabled: true } };
export const WithHelp: Story = { args: { label: "Newsletter", helpText: "Receive updates via email" } };
