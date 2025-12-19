// إنشاء خدمة لمعالجة الصور
import sharp from "sharp";
import path from "path";
import fs from "fs";

interface OptimizeOptions {
  width?: number;
  height?: number;
  quality?: number; // 0-100
}

export class ImageOptimizerService {
  static async optimize(
    inputPath: string,
    outputDir: string,
    options: OptimizeOptions = {}
  ): Promise<string> {
    const { width, height, quality = 80 } = options;

    // تأكد أن المجلد موجود
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    const fileName = path.basename(inputPath, path.extname(inputPath));
    const outputPath = path.join(outputDir, `${fileName}.webp`);

    await sharp(inputPath)
      .resize(width, height, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality })
      .toFile(outputPath);

    return outputPath;
  }
}
