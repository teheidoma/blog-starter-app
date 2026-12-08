import { describe, expect, it } from "vitest";
import markdownToHtml from "../markdownToHtml";

// Smoke test to confirm the test tooling is wired up.
// Replace or expand it as part of the workshop exercises.
describe("markdownToHtml", () => {
  it("converts a heading", async () => {
    const html = await markdownToHtml("# Hello");
    expect(html).toContain("<h1>Hello</h1>");
  });
});
