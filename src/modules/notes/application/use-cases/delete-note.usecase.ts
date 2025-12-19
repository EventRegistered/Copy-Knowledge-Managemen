import { NoteRepository } from "../../domain/note.repository";
import { NoteNotFoundError } from "../../domain/note.errors";

export class DeleteNoteUseCase {
  constructor(private repo: NoteRepository) {}

  async execute(id: string) {
    const deleted = await this.repo.delete(id);
    if (!deleted) throw new NoteNotFoundError(id);
    return true;
  }
}
