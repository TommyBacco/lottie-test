import type { Story } from "@ladle/react";
import { MyComponent } from "./MyComponent";

export default {
  title: "MyComponent",
};

export const Default: Story = () => <MyComponent />;

export const WithCustomLabel: Story = () => (
  <MyComponent label="Custom label!" />
);
