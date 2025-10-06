import { render, screen } from "@testing-library/react";
import ContactUs from "../ContactUs";
import "@testing-library/jest-dom";

describe("contact us page test cases", () => {
  test("should load contact us page", () => {
    render(<ContactUs />);

    const heading = screen.getByRole("heading");

    expect(heading).toBeInTheDocument();
  });

  test("should load button inside contact us page", () => {
    render(<ContactUs />);

    const button = screen.getByText("Submit");

    expect(button).toBeInTheDocument();
  });

  test("Should load input with placeholder Enter your full name in contact us component", () => {
    render(<ContactUs />);

    const input = screen.getByPlaceholderText("Enter your full name");

    expect(input).toBeInTheDocument();
  });

  test("should load 3 input boxes in contact us page", () => {
    render(<ContactUs />);
    const inputBoxes = screen.getAllByRole("textbox");
    expect(inputBoxes.length).toBe(3);
  });
});
