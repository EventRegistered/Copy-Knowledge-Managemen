import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { notesApi } from "../api/notes.api";
import { notesKeys } from "../api/notes.keys";

export function useNoteMutations() {
  const qc = useQueryClient();

  const invalidateAll = () =>
    qc.invalidateQueries({ queryKey: notesKeys.all });

  const create = useMutation({
    mutationFn: notesApi.create,
    onSuccess: () => {
      toast.success("Note created");
      invalidateAll();
    },
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      notesApi.update(id, data),
    onSuccess: () => {
      toast.success("Note updated");
      invalidateAll();
    },
  });

  const remove = useMutation({
    mutationFn: notesApi.delete,
    onSuccess: () => {
      toast.success("Note deleted");
      invalidateAll();
    },
  });

  return { create, update, remove };
}
