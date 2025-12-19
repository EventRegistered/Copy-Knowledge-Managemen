// إنشاء خدمة الصور
import fs from "fs";
import path from "path";
import axios from "axios";
import sharp from "sharp";

export class ImageHandlerService {
  static async downloadAndOptimize(
    url: string,
    outputDir: string,
    options?: { width?: number; height?: number; quality?: number }
  ): Promise<string> {
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    const response = await axios.get(url, { responseType: "arraybuffer" });
    const buffer = Buffer.from(response.data, "binary");

    const fileName = Date.now() + path.extname(url.split("?")[0] || ".jpg");
    const tempPath = path.join(outputDir, fileName);

    fs.writeFileSync(tempPath, buffer);

    const optimizedName = path.basename(fileName, path.extname(fileName)) + ".webp";
    const optimizedPath = path.join(outputDir, optimizedName);

    const { width, height, quality = 80 } = options || {};

    await sharp(tempPath)
      .resize(width, height, { fit: "inside", withoutEnlargement: true })
      .webp({ quality })
      .toFile(optimizedPath);

    fs.unlinkSync(tempPath);

    return optimizedPath;
  }

  static async handleMultiple(
    urls: string[],
    outputDir: string,
    options?: { width?: number; height?: number; quality?: number }
  ): Promise<string[]> {
    const promises = urls.map(url => this.downloadAndOptimize(url, outputDir, options));
    return Promise.all(promises);
  }
}
