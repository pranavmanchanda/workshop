import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = { args: { alt: "John Doe" } };
export const WithInitials: Story = { args: { initials: "JD" } };
export const Tiny: Story = { args: { initials: "JD", size: "tiny" } };
export const Small: Story = { args: { initials: "JD", size: "small" } };
export const Large: Story = { args: { initials: "JD", size: "large" } };
export const Muted: Story = { args: { initials: "JD", muted: true } };

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["default", "blue", "orchid", "orange", "olive", "purple", "ocean", "strawberry", "gold", "green"] as const).map(
        (c) => <Avatar key={c} initials={c.slice(0, 2).toUpperCase()} color={c} />,
      )}
    </div>
  ),
};
