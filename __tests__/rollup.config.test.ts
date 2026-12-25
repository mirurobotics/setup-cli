import { isBuiltin } from "node:module";

import { expect, test } from "@jest/globals";
import { rollup } from "rollup";

import config from "../rollup.config.js";

test("the bundled action needs nothing but Node", async () => {
  const bundle = await rollup(config);
  const { output } = await bundle.generate(config.output);
  await bundle.close();

  const imports = output.flatMap((file) =>
    file.type === "chunk" ? [...file.imports, ...file.dynamicImports] : [],
  );
  expect(imports.filter((name) => !isBuiltin(name))).toEqual([]);
});
