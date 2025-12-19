// application/ports/content-extractor.port.ts
import { ImportedContent } from "../../domain/imported-content";

export interface ContentExtractor {
  supports(url: string): boolean;
  extract(url: string): Promise<ImportedContent>;
}
