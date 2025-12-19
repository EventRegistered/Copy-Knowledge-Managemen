// extractor.factory.ts
import { TwitterExtractor } from "./twitter.extractor";
import { ReadabilityExtractor } from "./readability.extractor";
import { ContentExtractor } from "../../application/ports/content-extractor.port";

export class ExtractorFactory {
  private static extractors: ContentExtractor[] = [
    new TwitterExtractor(),
    new ReadabilityExtractor(),
  ];

  static getExtractor(url: string): ContentExtractor {
    const extractor = this.extractors.find(e =>
      e.supports(url)
    );

    if (!extractor)
      throw new Error("No extractor found for URL");

    return extractor;
  }
}
