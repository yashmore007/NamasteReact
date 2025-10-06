import { sum } from "../sum";

test("sum function should return a sum of two numbers", () => {
  const result = sum(6, 4);

  //assertion
  expect(result).toBe(10);
});
