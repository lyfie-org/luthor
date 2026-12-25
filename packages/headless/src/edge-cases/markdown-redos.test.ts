/**
 * Copyright (c) Luthor Team and contributors.
 * Open source under the MIT License (LICENSE).
 * Fork it. Remix it. Ship it.
 * Build freely. Credit kindly.
 */

import { describe, expect, it } from "vitest";
import { jsonToMarkdown, markdownToJSON } from "../core/markdown";
import {
  FILE_EMBED_MARKDOWN_TRANSFORMER,
  FileEmbedNode,
  SAVED_CARD_MARKDOWN_TRANSFORMER,
  SavedCardNode,
  parseFileEmbedMarkdown,
} from "../extensions/embeds";
import {
  IFRAME_EMBED_MARKDOWN_TRANSFORMER,
  IframeEmbedNode,
} from "../extensions/media/IframeEmbedExtension";
import { IMAGE_MARKDOWN_TRANSFORMER } from "../extensions/media/ImageExtension";
import {
  YOUTUBE_EMBED_MARKDOWN_TRANSFORMER,
  YouTubeEmbedNode,
} from "../extensions/media/YouTubeEmbedExtension";

const OPTIONS = {
  metadataMode: "none" as const,
  extraNodes: [SavedCardNode, YouTubeEmbedNode, IframeEmbedNode, FileEmbedNode],
  extraTransformers: [
    SAVED_CARD_MARKDOWN_TRANSFORMER,
    YOUTUBE_EMBED_MARKDOWN_TRANSFORMER,
    IFRAME_EMBED_MARKDOWN_TRANSFORMER,
    FILE_EMBED_MARKDOWN_TRANSFORMER,
  ],
};

const BUDGET_MS = 500;
const COMMENTS = "<!---->".repeat(27) + "x";
const BACKSLASHES = "\\".repeat(38);

function elapsed(run: () => void): number {
  const start = performance.now();
  run();
  return performance.now() - start;
}

describe("markdown import with hostile input", () => {
  it.each([
    ["image comments", `![a](b)${COMMENTS}`],
    ["image backslashes", `![${BACKSLASHES}](b) x`],
    ["linked image backslashes", `[![${BACKSLASHES}](b)](c) x`],
    ["file embed comments", `![[a.png]]${COMMENTS}`],
    ["saved card comments", `![[card:https://example.com]]${COMMENTS}`],
    ["iframe comments", `![[iframe:https://example.com]]${COMMENTS}`],
    [
      "youtube comments",
      `![[youtube:https://www.youtube.com/watch?v=dQw4w9WgXcQ]]${COMMENTS}`,
    ],
  ])("imports %s without exponential backtracking", (_name, source) => {
    expect(elapsed(() => markdownToJSON(source, OPTIONS))).toBeLessThan(BUDGET_MS);
  });

  it("parses a file embed with many comments without exponential backtracking", () => {
    expect(
      elapsed(() => parseFileEmbedMarkdown(`![[a.png]]${COMMENTS}`)),
    ).toBeLessThan(BUDGET_MS);
  });
});

describe("image markdown grammar", () => {
  it.each([
    [String.raw`![a\](b)`, "a\\", "b"],
    [String.raw`![a\]b](c)`, String.raw`a\]b`, "c"],
    [String.raw`![a\\](b)`, String.raw`a\\`, "b"],
    [String.raw`![a\\](b](c)`, String.raw`a\\`, "b](c"],
    [String.raw`![a\](b](c)`, String.raw`a\](b`, "c"],
    ["![](b)", "", "b"],
  ])("matches %s", (source, alt, src) => {
    const match = IMAGE_MARKDOWN_TRANSFORMER.regExp.exec(source);
    expect(match?.[1]).toBe(alt);
    expect(match?.[2]).toBe(src);
  });

  it.each(["![a]b](c)", "![a](b) x", "![a](b)<!-- align:left", "![a](b)<!-- a:b --> x"])(
    "rejects %s",
    (source) => {
      expect(IMAGE_MARKDOWN_TRANSFORMER.regExp.exec(source)).toBeNull();
    },
  );

  it.each([
    '![a](b.png "cap")',
    "![[a.png]] <!-- align:left --> <!-- caption:Dusk --> <!-- foo:bar -->",
  ])("round-trips %s", (source) => {
    expect(jsonToMarkdown(markdownToJSON(source, OPTIONS), OPTIONS).trim()).toBe(source);
  });
});
