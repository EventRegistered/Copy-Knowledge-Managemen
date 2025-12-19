import { NoteRepository } from "../../domain/note.repository";
import { NoteNotFoundError } from "../../domain/note.errors";

export class GetNoteUseCase {
  constructor(private repo: NoteRepository) {}

  async execute(id: string) {
    const note = await this.repo.findById(id);
    if (!note) throw new NoteNotFoundError(id);
    return note;
  }
}
