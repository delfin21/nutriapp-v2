import assert from "node:assert/strict";
import test from "node:test";
import { cn } from "../src/lib/utils.ts";

test("cn combines conditional classes", () => {
  assert.equal(cn("rounded", { "text-sm": true, hidden: false }, undefined), "rounded text-sm");
});

test("cn resolves conflicting Tailwind utility classes", () => {
  assert.equal(cn("p-2", "p-4", "text-sm", "text-lg"), "p-4 text-lg");
});
