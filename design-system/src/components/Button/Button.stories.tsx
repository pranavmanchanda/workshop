import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "positive", "negative", "transparent"],
    },
    size: { control: "radio", options: ["small", "medium"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { children: "Primary Button", variant: "primary" } };
export const Secondary: Story = { args: { children: "Secondary Button", variant: "secondary" } };
export const Positive: Story = { args: { children: "Positive Button", variant: "positive" } };
export const Negative: Story = { args: { children: "Negative Button", variant: "negative" } };
export const Transparent: Story = { args: { children: "Transparent Button", variant: "transparent" } };
export const Small: Story = { args: { children: "Small", size: "small" } };
export const Loading: Story = { args: { children: "Loading", loading: true } };
export const Disabled: Story = { args: { children: "Disabled", disabled: true } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["primary", "secondary", "positive", "negative", "transparent"] as const).map((v) => (
        <Button key={v} variant={v}>{v}</Button>
      ))}
    </div>
  ),
};
