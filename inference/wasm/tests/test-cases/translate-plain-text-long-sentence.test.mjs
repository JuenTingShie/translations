/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { describe, it, expect } from "vitest";
import { TranslationsEngine } from "./engine/translations-engine.mjs";

/**
 * This file tests that a sentence that is longer than `max-length-break` is
 * wrapped into several segments and that every one of them is translated.
 */
describe("Plain-Text Long Sentence", () => {
  it("(en -> es): Translate a sentence of about 300 words without a full stop", async () => {
    const translator = new TranslationsEngine("en", "es");
    try {
      // The commas keep the sentence segmenter from splitting the text, so the
      // whole text is one sentence of far more than the 128 tokens that are
      // configured as max-length-break.
      const sourceText = `Yesterday ${"the quick brown fox jumps over the lazy dog, ".repeat(34)}and finally the elephant`;

      const translatedText = await translator.translate(sourceText, false);

      // The last segment is the one that is lost when the sentence is not wrapped.
      expect(translatedText).toContain("elefante");
    } finally {
      translator.terminate();
    }
  });
});
