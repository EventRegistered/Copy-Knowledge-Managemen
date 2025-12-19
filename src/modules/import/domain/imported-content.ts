// domain/imported-content.ts
export type ImportedContentType =
  | "tweet"
  | "post"
  | "article";

export interface ImportedContent {
  title: string;
  body: string;
  images: string[];
  sourceUrl: string;
  type: ImportedContentType;
}

