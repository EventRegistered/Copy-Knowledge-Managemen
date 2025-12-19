import { NoteRepository } from "../domain/note.repository";
import { MsSqlNoteRepository } from "./repositories/note.mssql.repository";

export const noteRepository: NoteRepository = new MsSqlNoteRepository();
