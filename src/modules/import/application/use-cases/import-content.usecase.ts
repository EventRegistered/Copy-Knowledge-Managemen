// application/use-cases/import-content.usecase.ts
import { ExtractorFactory } from "../../infrastructure/extractors/extractor.factory";
import { CreateNoteUseCase } from "@/modules/notes/application/use-cases";
import { noteRepository } from "@/modules/notes/infrastructure/note.provider";
import { sanitizeHtmlContent } from "@/shared/utils/sanitizeHtml";
import { ImageDownloaderService } from "../services/image-downloader.service";
import { LocalImageStorage } from "../../infrastructure/storage/local-image.storage";
import { randomUUID } from "crypto";

export class ImportContentUseCase {
  async execute(url: string) {
    const extractor = ExtractorFactory.getExtractor(url);
    const content = await extractor.extract(url);

    const contentId = randomUUID();

    const imageService = new ImageDownloaderService(
      new LocalImageStorage()
    );

    const htmlWithLocalImages =
      await imageService.processHtml(
        content.body,
        contentId
      );

    return new CreateNoteUseCase(noteRepository).execute({
      title: content.title,
      body: sanitizeHtmlContent(htmlWithLocalImages),
      category: content.type,
    });
  }
}
