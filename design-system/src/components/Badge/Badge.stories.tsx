import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Primary: Story = { args: { children: "Primary", variant: "primary" } };
export const PrimaryFilled: Story = { args: { children: "Primary Filled", variant: "primaryFilled" } };
export const Positive: Story = { args: { children: "Positive", variant: "positive" } };
export const Negative: Story = { args: { children: "Negative", variant: "negative" } };
export const Warning: Story = { args: { children: "Warning", variant: "warning" } };
export const Secondary: Story = { args: { children: "Secondary", variant: "secondary" } };
export const Featured: Story = { args: { children: "Featured", variant: "featured" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["primary", "primaryFilled", "positive", "negative", "warning", "secondary", "featured"] as const).map(
        (v) => <Badge key={v} variant={v}>{v}</Badge>,
      )}
    </div>
  ),
};
