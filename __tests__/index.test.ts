import { expect, jest, test } from "@jest/globals";

const run = jest.fn();
jest.unstable_mockModule("../src/main.js", () => ({ run }));

test("the entrypoint runs the action once", async () => {
  await import("../src/index.js");
  expect(run).toHaveBeenCalledTimes(1);
});
