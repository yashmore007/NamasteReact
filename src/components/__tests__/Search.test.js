import { fireEvent, render, screen } from "@testing-library/react";
import Body from "../Body";
import MOCK_DATA_RES from "../mocks/ResListMockData.json";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_DATA_RES);
    },
  });
});

it("should load render a body component with search button", async () => {
  render(
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
      }}
    >
      <Body />
    </BrowserRouter>
  );

  const searchBtn = await screen.findByRole("button", { name: "Search" });

  const searchInput = await screen.findByTestId("searchInput");

  fireEvent.change(searchInput, { target: { value: "burger" } });

  fireEvent.click(searchBtn);

  const cards = await screen.findAllByTestId("resCard");

  expect(cards.length).toBe(2);
});

it("should filter top rated restautrant", async () => {
  render(
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
      }}
    >
      <Body />
    </BrowserRouter>
  );

  const topRatedResFilterBtn = await screen.findByRole("button", {
    name: "Top Rated Restaurants",
  });

  fireEvent.click(topRatedResFilterBtn);

  const cards = await screen.findAllByTestId("resCard");
});
