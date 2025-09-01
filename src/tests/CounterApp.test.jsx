import { render, screen, fireEvent } from "@testing-library/react";
import CounterApp from "../components/CounterApp";
import React from "react";

test("renders heading", () => {
  render(<CounterApp />);
  expect(screen.getByText(/Counter App/i)).toBeInTheDocument();
});

test("initial count is 0", () => {
  render(<CounterApp />);
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});

test("increments count", () => {
  render(<CounterApp />);
  fireEvent.click(screen.getByText("Increment"));
  expect(screen.getByTestId("count")).toHaveTextContent("1");
});

test("decrements count", () => {
  render(<CounterApp />);
  fireEvent.click(screen.getByText("Decrement"));
  expect(screen.getByTestId("count")).toHaveTextContent("-1");
});
