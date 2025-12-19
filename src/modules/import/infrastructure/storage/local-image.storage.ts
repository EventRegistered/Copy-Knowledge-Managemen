// infrastructure/storage/local-image.storage.ts
import fs from "fs/promises";
import path from "path";
import axios from "axios";
import { randomUUID } from "crypto";
import { ImageStorage } from "../../application/ports/image-storage.port";

export class LocalImageStorage implements ImageStorage {
  private baseDir = path.resolve("uploads/imported");

  async saveFromUrl(imageUrl: string, contentId: string) {
    const res = await axios.get(imageUrl, {
      responseType: "arraybuffer",
      timeout: 8000,
    });

    const ext =
      path.extname(imageUrl).split("?")[0] || ".jpg";

    const dir = path.join(this.baseDir, contentId);
    await fs.mkdir(dir, { recursive: true });

    const filename = `${randomUUID()}${ext}`;
    const filepath = path.join(dir, filename);

    await fs.writeFile(filepath, res.data);

    return `/uploads/imported/${contentId}/${filename}`;
  }
}
