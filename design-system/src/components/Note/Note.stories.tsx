import type { Meta, StoryObj } from "@storybook/react";
import { Note } from "./Note";

const meta: Meta<typeof Note> = {
  title: "Components/Note",
  component: Note,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Note>;

export const Neutral: Story = { args: { variant: "neutral", children: "This is a neutral note." } };
export const Primary: Story = { args: { variant: "primary", title: "Info", children: "This is a primary note." } };
export const Positive: Story = { args: { variant: "positive", title: "Success", children: "Operation completed." } };
export const Warning: Story = { args: { variant: "warning", title: "Warning", children: "Please review this." } };
export const Negative: Story = { args: { variant: "negative", title: "Error", children: "Something went wrong." } };
export const Highlight: Story = { args: { variant: "highlight", title: "Note", children: "This is highlighted." } };
