import { useRef, useState } from "react";
import { useNotes } from "../hooks/useNotes";
import { useNoteMutations } from "../hooks/useNoteMutations";
import { useDebounce } from "../hooks/useDebounce";
import { Note } from "../types";

export function NotesList() {
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useNotes(debounced);
  const { create, update, remove } = useNoteMutations();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  const observer = useRef<IntersectionObserver | null>(null);

  const lastRef = (node: HTMLDivElement | null) => {
    if (!node || !hasNextPage) return;
    observer.current?.disconnect();
    observer.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) fetchNextPage();
    });
    observer.current.observe(node);
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditBody(note.body);
  };

  const saveEdit = () => {
    if (!editingId) return;
    update.mutate({ id: editingId, data: { title: editTitle, body: editBody } });
    setEditingId(null);
  };

  return (
    <div>
      <h2>Notes</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        onClick={() =>
          create.mutate({ title: "New Note", body: "<p>Hello World</p>" })
        }
      >
        Create
      </button>

      {data?.pages.map((page, pi) =>
        page.data.map((note, ni) => {
          const isLast = pi === data.pages.length - 1 && ni === page.data.length - 1;
          const isEditing = editingId === note.id;
          return (
            <div
              key={note.id}
              ref={isLast ? lastRef : undefined}
              style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}
            >
              {isEditing ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <textarea
                    value={editBody}
                    onChange={(e) => setEditBody(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <h3>{note.title}</h3>
                  <div dangerouslySetInnerHTML={{ __html: note.body }} />
                  <button onClick={() => startEdit(note)}>Edit</button>
                  <button onClick={() => remove.mutate(note.id)}>Delete</button>
                </>
              )}
            </div>
          );
        })
      )}

      {isFetchingNextPage && <p>Loading more...</p>}
    </div>
  );
}
