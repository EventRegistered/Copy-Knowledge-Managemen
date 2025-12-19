// infrastructure/extractors/readability.extractor.ts
import axios from "axios";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import { ContentExtractor } from "../../application/ports/content-extractor.port";
import { ImportedContent } from "../../domain/imported-content";

export class ReadabilityExtractor implements ContentExtractor {
  supports(): boolean {
    return true;
  }

  async extract(url: string): Promise<ImportedContent> {
    const { data: html } = await axios.get(url, {
      timeout: 8000,
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    const dom = new JSDOM(html, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();

    if (!article)
      throw new Error("Unable to extract readable content");

    return {
      title: article.title ?? "Imported Article",
      body: article.content ?? "",
      images: [],
      sourceUrl: url,
      type: "article", // ✅ literal type
    };
  }
}
