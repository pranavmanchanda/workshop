import type { Meta, StoryObj } from "@storybook/react";
import { TextLink } from "./TextLink";

const meta: Meta<typeof TextLink> = {
  title: "Components/TextLink",
  component: TextLink,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof TextLink>;

export const Primary: Story = { args: { children: "Primary link", variant: "primary", href: "#" } };
export const Secondary: Story = { args: { children: "Secondary link", variant: "secondary", href: "#" } };
export const Positive: Story = { args: { children: "Positive link", variant: "positive", href: "#" } };
export const Negative: Story = { args: { children: "Negative link", variant: "negative", href: "#" } };
export const Muted: Story = { args: { children: "Muted link", variant: "muted", href: "#" } };
export const Highlight: Story = { args: { children: "Highlight link", variant: "highlight", href: "#" } };
