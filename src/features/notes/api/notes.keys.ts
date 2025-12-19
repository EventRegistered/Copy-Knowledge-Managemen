export interface NotesListParams {
  page: number;
  limit: number;
  search?: string;
}

export const notesKeys = {
  all: ["notes"] as const,

  lists: () => [...notesKeys.all, "list"] as const,

  list: (params: NotesListParams) =>
    [...notesKeys.lists(), params] as const,

  infinite: (params: { search?: string }) =>
    [...notesKeys.all, "infinite", params] as const,
};
