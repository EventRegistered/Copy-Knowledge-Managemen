import { Note } from "./note.entity";

export interface FindNotesOptions {
  offset: number;
  limit: number;
  search?: string;
  sortBy?: "createdAt" | "title";
  sortDir?: "asc" | "desc";
}

export interface NoteRepository {
  create(data: Omit<Note, "id" | "createdAt">): Promise<Note>;
  findById(id: string): Promise<Note | null>;
  update(
    id: string,
    data: Partial<Omit<Note, "id" | "createdAt">>
  ): Promise<Note | null>;
  delete(id: string): Promise<boolean>;

  find(options: FindNotesOptions): Promise<Note[]>;
  count(search?: string): Promise<number>;
}
