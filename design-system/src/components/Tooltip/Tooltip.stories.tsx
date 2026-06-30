import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./Tooltip";
import { Button } from "../Button/Button";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  render: () => (
    <Tooltip content="Tooltip text" placement="top">
      <Button variant="secondary">Hover me (top)</Button>
    </Tooltip>
  ),
};
export const Bottom: Story = {
  render: () => (
    <Tooltip content="Tooltip text" placement="bottom">
      <Button variant="secondary">Hover me (bottom)</Button>
    </Tooltip>
  ),
};
export const Left: Story = {
  render: () => (
    <Tooltip content="Tooltip text" placement="left">
      <Button variant="secondary">Hover me (left)</Button>
    </Tooltip>
  ),
};
export const Right: Story = {
  render: () => (
    <Tooltip content="Tooltip text" placement="right">
      <Button variant="secondary">Hover me (right)</Button>
    </Tooltip>
  ),
};
