import test from "node:test";
import assert from "node:assert/strict";
import { normalizeAmaraMarkdown } from "../src/lib/amara-markdown.ts";

test("repairs isolated bullet markers", () => {
  assert.equal(
    normalizeAmaraMarkdown("*\nMonday: 08:00"),
    "- Monday: 08:00"
  );
});

test("preserves bold headings", () => {
  assert.equal(
    normalizeAmaraMarkdown("**Operating Hours**"),
    "**Operating Hours**"
  );
});

test("converts unicode bullets", () => {
  assert.equal(
    normalizeAmaraMarkdown("• Agriculture\n• Construction"),
    "- Agriculture\n- Construction"
  );
});

test("removes trailing orphaned bullet", () => {
  assert.equal(
    normalizeAmaraMarkdown("Contact our team.\n*"),
    "Contact our team."
  );
});

test("preserves fenced code", () => {
  const content = "```\n*\n• Example\n```";
  assert.equal(normalizeAmaraMarkdown(content), content);
});
