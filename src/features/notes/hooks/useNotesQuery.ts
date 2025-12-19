import { useQuery } from "@tanstack/react-query";
import { notesApi } from "../api/notes.api";
import { notesKeys } from "../api/notes.keys";
import type { Paginated, Note } from "../types";

export function useNotesQuery(
  page: number,
  limit: number,
  search?: string
) {
  return useQuery<Paginated<Note>, Error>({
    queryKey: notesKeys.list({ page, limit, search }),
    queryFn: () => notesApi.list({ page, limit, search }),
    placeholderData: (prev) => prev,
  });
}
