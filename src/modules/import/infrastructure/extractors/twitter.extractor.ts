// infrastructure/extractors/twitter.extractor.ts
import axios from "axios";
import cheerio from "cheerio";
import { ContentExtractor } from "../../application/ports/content-extractor.port";
import { ImportedContent } from "../../domain/imported-content";

export class TwitterExtractor implements ContentExtractor {
  supports(url: string): boolean {
    return url.includes("twitter.com") || url.includes("x.com");
  }

  async extract(url: string): Promise<ImportedContent> {
    const { data: html } = await axios.get(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      timeout: 5000,
    });

    const $ = cheerio.load(html);

    const text =
      $('meta[property="og:description"]').attr("content") ?? "";

    const image =
      $('meta[property="og:image"]').attr("content");

    return {
      title: "Tweet",
      body: `<p>${text}</p>`,
      images: image ? [image] : [],
      sourceUrl: url,
      type: "tweet", // ✅ literal type
    };
  }
}
