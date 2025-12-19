// application/services/image-downloader.service.ts
import cheerio from "cheerio";
import { ImageStorage } from "../ports/image-storage.port";

export class ImageDownloaderService {
  constructor(private storage: ImageStorage) {}

  async processHtml(
    html: string,
    contentId: string
  ): Promise<string> {
    const $ = cheerio.load(html);

    const images = $("img").toArray();

    for (const img of images) {
      const src = $(img).attr("src");
      if (!src || !src.startsWith("http")) continue;

      try {
        const localUrl =
          await this.storage.saveFromUrl(src, contentId);

        $(img).attr("src", localUrl);
      } catch (e) {
        console.warn("Image download failed:", src);
      }
    }

    return $.html();
  }
}
