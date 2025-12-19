import { http } from "@/shared/api/http";
import { Note, Paginated } from "../types";

export interface NotesQueryParams {
  page: number;
  limit: number;
  search?: string;
}

export const notesApi = {
  list: async (params: NotesQueryParams): Promise<Paginated<Note>> => {
    const res = await http.get<Paginated<Note>>("/notes", { params });
    return res.data;
  },

  create: async (data: Pick<Note, "title" | "body">): Promise<Note> => {
    const res = await http.post<Note>("/notes", data);
    return res.data;
  },

  update: async (id: string, data: Partial<Pick<Note, "title" | "body">>): Promise<Note> => {
    const res = await http.put<Note>(`/notes/${id}`, data);
    return res.data;
  },

  delete: async (id: string): Promise<void> => {
    await http.delete(`/notes/${id}`);
  },
};
