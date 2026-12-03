import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import App from "./App";

jest.mock("axios", () => ({ get: jest.fn() }));

test("renders the hotel home page and its booking link", () => {
  render(<MemoryRouter><App /></MemoryRouter>);

  expect(screen.getByRole("heading", { name: /where luxury meets tranquility/i }))
    .toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Booking" })).toHaveAttribute("href", "/booking");
});

test("shows a room catalog error when the API returns an unexpected response", async () => {
  axios.get.mockResolvedValueOnce({ data: "<html>Unavailable</html>" });
  render(<MemoryRouter initialEntries={["/rooms"]}><App /></MemoryRouter>);

  expect(await screen.findByRole("alert")).toHaveTextContent("Unable to load rooms");
});

test("calculates the total for a selected room with a numeric ID", async () => {
  axios.get.mockResolvedValueOnce({
    data: [{ roomTypeId: 7, roomType: "Deluxe", price: 1500 }],
  });
  render(<MemoryRouter initialEntries={["/booking"]}><App /></MemoryRouter>);

  await screen.findByRole("option", { name: /Deluxe/i });
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "7" } });
  fireEvent.change(screen.getByLabelText(/check-in/i), { target: { value: "2099-01-01" } });
  fireEvent.change(screen.getByLabelText(/check-out/i), { target: { value: "2099-01-03" } });

  expect(screen.getByLabelText(/total price/i)).toHaveValue(3000);
});
