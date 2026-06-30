import type { Meta, StoryObj } from "@storybook/react";
import { TextInput } from "./TextInput";

const meta: Meta<typeof TextInput> = {
  title: "Components/TextInput",
  component: TextInput,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof TextInput>;

export const Default: Story = { args: { label: "Email", placeholder: "Enter your email" } };
export const WithHelp: Story = { args: { label: "Username", helpText: "Must be unique", placeholder: "username" } };
export const WithError: Story = { args: { label: "Email", errorText: "Invalid email", defaultValue: "bad" } };
export const Invalid: Story = { args: { label: "Name", invalid: true, placeholder: "Your name" } };
export const Disabled: Story = { args: { label: "Field", disabled: true, defaultValue: "Locked value" } };
export const Small: Story = { args: { label: "Small", size: "small", placeholder: "Small input" } };
