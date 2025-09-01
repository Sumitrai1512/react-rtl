import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "../components/LoginForm";
import React from "react";

test("renders form correctly", () => {
  render(<LoginForm />);
  expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  expect(screen.getByText("Login")).toBeInTheDocument();
});

test("typing works in email input", () => {
  render(<LoginForm />);
  fireEvent.change(screen.getByPlaceholderText("Email"), {
    target: { value: "test@example.com" },
  });
  expect(screen.getByPlaceholderText("Email").value).toBe("test@example.com");
});

test("submitting shows welcome message", () => {
  render(<LoginForm />);
  fireEvent.change(screen.getByPlaceholderText("Email"), {
    target: { value: "test@example.com" },
  });
  fireEvent.click(screen.getByText("Login"));
  expect(screen.getByText("Welcome, test@example.com")).toBeInTheDocument();
});
