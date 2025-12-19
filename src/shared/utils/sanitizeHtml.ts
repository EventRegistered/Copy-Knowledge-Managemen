// src/shared/utils/sanitizeHtml.ts
import sanitizeHtml from "sanitize-html";

export function sanitizeHtmlContent(html: string) {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img",
      "h1",
      "h2",
      "pre",
      "code",
    ]),
    allowedAttributes: {
      img: ["src", "alt"],
      a: ["href", "target"],
    },
  });
}
