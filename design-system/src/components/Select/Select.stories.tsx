import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const options = [
  { value: "opt1", label: "Option 1" },
  { value: "opt2", label: "Option 2" },
  { value: "opt3", label: "Option 3", disabled: true },
];

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = { args: { label: "Choose option", options, placeholder: "Select…" } };
export const WithError: Story = { args: { label: "Choose option", options, errorText: "This field is required" } };
export const Disabled: Story = { args: { label: "Choose option", options, disabled: true } };
export const Small: Story = { args: { label: "Small", options, size: "small" } };
