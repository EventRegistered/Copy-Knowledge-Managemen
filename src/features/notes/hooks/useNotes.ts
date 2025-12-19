import { useInfiniteQuery } from "@tanstack/react-query";
import { notesApi } from "../api/notes.api";
import { notesKeys } from "../api/notes.keys";
import type { Paginated, Note } from "../types";

export function useNotes(search?: string) {
  return useInfiniteQuery<Paginated<Note>, Error>({
    queryKey: notesKeys.infinite({ search }),
    queryFn: ({ pageParam = 1 }) =>
      notesApi.list({ page: pageParam as number, limit: 5, search }),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce(
        (sum, page) => sum + page.data.length,
        0
      );
      return loaded < lastPage.total
        ? allPages.length + 1
        : undefined;
    },
    initialPageParam: 1,
  });
}
