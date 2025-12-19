import { NoteRepository } from "../../domain/note.repository";
import { Note } from "../../domain/note.entity";

export class CreateNoteUseCase {
  constructor(private repo: NoteRepository) {}

  async execute(data: Omit<Note, "id" | "createdAt">): Promise<Note> {
    return this.repo.create(data);
  }
}
