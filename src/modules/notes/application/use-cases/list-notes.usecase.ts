import { NoteRepository } from "../../domain/note.repository";
import { Note } from "../../domain/note.entity";

interface Params {
  page: number;
  limit: number;
  search?: string;
  sortBy?: "createdAt" | "title";
  sortDir?: "asc" | "desc";
}

export class ListNotesUseCase {
  constructor(private repo: NoteRepository) {}

  async execute(params: Params): Promise<{
    data: Note[];
    total: number;
  }> {
    const offset = (params.page - 1) * params.limit;

    const [data, total] = await Promise.all([
      this.repo.find({
        offset,
        limit: params.limit,
        search: params.search,
        sortBy: params.sortBy,
        sortDir: params.sortDir,
      }),
      this.repo.count(params.search),
    ]);

    return { data, total };
  }
}
