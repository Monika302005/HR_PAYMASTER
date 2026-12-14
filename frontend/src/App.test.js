import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders HR PayMaster navigation brand", () => {
  render(<App />);
  const brandElements = screen.getAllByText(/HR PayMaster/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
