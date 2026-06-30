import type { Meta, StoryObj } from "@storybook/react";
import { Pill } from "./Pill";

const meta: Meta<typeof Pill> = {
  title: "Components/Pill",
  component: Pill,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Pill>;

export const Default: Story = { args: { children: "Label" } };
export const WithClose: Story = { args: { children: "Label", onClose: () => {} } };
export const Draggable: Story = { args: { children: "Draggable", draggable: true } };
export const Deleted: Story = { args: { children: "Deleted", deleted: true } };
