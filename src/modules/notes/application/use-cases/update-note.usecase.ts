import { NoteRepository } from "../../domain/note.repository";
import { NoteNotFoundError } from "../../domain/note.errors";
import { Note } from "../../domain/note.entity";
export class UpdateNoteUseCase {
  constructor(private repo: NoteRepository) {}

  async execute(id: string, data: Partial<Omit<Note, "id" | "createdAt">>) {
    const updated = await this.repo.update(id, data);
    if (!updated) throw new NoteNotFoundError(id);
    return updated;
  }
}
