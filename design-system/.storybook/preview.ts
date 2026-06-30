import type { Preview } from "@storybook/react";
import "../src/tokens/tokens.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "neutral", value: "#f7f9fa" },
        { name: "dark", value: "#111b2b" },
      ],
    },
    controls: { matchers: { date: /Date$/ } },
  },
};

export default preview;
