import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "../components/TodoApp";
import React from "react";

test("renders input and button", () => {
  render(<TodoApp />);
  expect(screen.getByPlaceholderText("Enter todo")).toBeInTheDocument();
  expect(screen.getByText("Add")).toBeInTheDocument();
});

test("adding a todo updates list", () => {
  render(<TodoApp />);
  fireEvent.change(screen.getByPlaceholderText("Enter todo"), {
    target: { value: "Learn RTL" },
  });
  fireEvent.click(screen.getByText("Add"));
  expect(screen.getByText("Learn RTL")).toBeInTheDocument();
});

test("deleting removes from list", () => {
  render(<TodoApp />);
  fireEvent.change(screen.getByPlaceholderText("Enter todo"), {
    target: { value: "Learn RTL" },
  });
  fireEvent.click(screen.getByText("Add"));
  fireEvent.click(screen.getByText("Delete"));
  expect(screen.queryByText("Learn RTL")).not.toBeInTheDocument();
});
