// @vitest-environment jsdom

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import JsonFormatter from "./JsonFormatter";

describe("JsonFormatter", () => {
  it("should render both textareas and all action buttons", () => {
    render(<JsonFormatter />);
    expect(
      screen.getByRole("textbox", { name: "Input JSON" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Output JSON" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Format JSON" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Minify" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Validate" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
  });
  it("should format valid json", async () => {
    const user = userEvent.setup();
    render(<JsonFormatter />);
    const inputElement = screen.getByRole("textbox", { name: "Input JSON" });
    const formatButton = screen.getByRole("button", { name: "Format JSON" });
    await user.click(inputElement);
    await user.paste('{"name":"Anitha","role":"Developer"}');
    await user.click(formatButton);
    expect(screen.getByRole("textbox", { name: "Output JSON" })).toHaveValue(`{
  "name": "Anitha",
  "role": "Developer"
}`);
    expect(screen.getByText("JSON formatted successfully")).toBeInTheDocument();
  });

  it("should minify valid json", async () => {
    const user = userEvent.setup();
    render(<JsonFormatter />);
    const inputElement = screen.getByRole("textbox", { name: "Input JSON" });
    const minifyButton = screen.getByRole("button", { name: "Minify" });
    await user.click(inputElement);
    await user.paste('{"name":"Anitha","role":"Developer"}');
    await user.click(minifyButton);
    expect(screen.getByRole("textbox", { name: "Output JSON" })).toHaveValue(
      `{"name":"Anitha","role":"Developer"}`,
    );
    expect(screen.getByText("JSON minified successfully")).toBeInTheDocument();
  });

  it("should validate json successfully", async () => {
    const user = userEvent.setup();
    render(<JsonFormatter />);
    const inputElement = screen.getByRole("textbox", { name: "Input JSON" });
    const validateBtn = screen.getByRole("button", { name: "Validate" });
    await user.click(inputElement);
    await user.paste('{"name":"Anitha","role":"Developer"}');
    await user.click(validateBtn);
    expect(screen.getByRole("textbox", { name: "Output JSON" })).toHaveValue(
      "",
    );
    expect(screen.getByText("Valid JSON")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy" })).toBeDisabled();
  });

  it("should display error for invalid json", async () => {
    const user = userEvent.setup();
    render(<JsonFormatter />);
    const inputElement = screen.getByRole("textbox", { name: "Input JSON" });
    const validateBtn = screen.getByRole("button", { name: "Validate" });
    await user.click(inputElement);
    await user.paste("hello");
    await user.click(validateBtn);
    expect(screen.getByRole("textbox", { name: "Output JSON" })).toHaveValue(
      "",
    );
    expect(
      screen.getByText("Invalid JSON", { exact: false }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy" })).toBeDisabled();
  });
});
