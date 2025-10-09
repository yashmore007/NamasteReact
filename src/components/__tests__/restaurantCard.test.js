import { render, screen } from "@testing-library/react";
import RestaurantCard from "../RestaurantCard";
import MOCK_DATA from "../mocks/restaurantCard.json";
import "@testing-library/jest-dom";

it("should load restaurantCard component with the props data", () => {
  render(<RestaurantCard resData={MOCK_DATA} />);

  const resName = screen.getByText("Burger King");

  expect(resName).toBeInTheDocument();
});
