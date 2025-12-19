import { randomUUID } from "crypto";
import { ConnectionPool } from "mssql";
import { getDbPool } from "../../../../shared/database/db";
import {
  NoteRepository,
  FindNotesOptions,
} from "../../domain/note.repository";
import { Note } from "../../domain/note.entity";

const SORT_COLUMNS: Record<string, string> = {
  createdAt: "createdAt",
  title: "title",
};

const SORT_DIRECTIONS: Record<string, string> = {
  asc: "ASC",
  desc: "DESC",
};

export class MsSqlNoteRepository implements NoteRepository {
  async create(
    data: Omit<Note, "id" | "createdAt">
  ): Promise<Note> {
    const db = (await getDbPool()) as ConnectionPool;
    const id = randomUUID();

    const res = await db
      .request()
      .input("id", id)
      .input("title", data.title)
      .input("body", data.body)
      .input("category", data.category)
      .query(`
        INSERT INTO notes(id, title, body, category)
        OUTPUT INSERTED.*
        VALUES (@id, @title, @body, @category)
      `);

    return res.recordset[0];
  }

  async findById(id: string): Promise<Note | null> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db
      .request()
      .input("id", id)
      .query(`SELECT * FROM notes WHERE id=@id`);

    return res.recordset[0] ?? null;
  }

  async update(
    id: string,
    data: Partial<Omit<Note, "id" | "createdAt">>
  ): Promise<Note | null> {
    const db = (await getDbPool()) as ConnectionPool;

    const res = await db
      .request()
      .input("id", id)
      .input("title", data.title)
      .input("body", data.body)
      .input("category", data.category)
      .query(`
        UPDATE notes SET
          title = ISNULL(@title, title),
          body = ISNULL(@body, body),
          category = ISNULL(@category, category)
        OUTPUT INSERTED.*
        WHERE id=@id
      `);

    return res.recordset[0] ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db
      .request()
      .input("id", id)
      .query(`DELETE FROM notes WHERE id=@id`);

    return res.rowsAffected[0] > 0;
  }

  async find({
    offset,
    limit,
    search,
    sortBy = "createdAt",
    sortDir = "desc",
  }: FindNotesOptions): Promise<Note[]> {
    const db = (await getDbPool()) as ConnectionPool;

    const orderBy = SORT_COLUMNS[sortBy];
    const direction = SORT_DIRECTIONS[sortDir];

    const where = search
      ? `
        WHERE
          title LIKE CONCAT('%', @search, '%')
          OR category LIKE CONCAT('%', @search, '%')
          OR CONTAINS(body, @search)
      `
      : "";

    const res = await db
      .request()
      .input("search", search ?? "")
      .input("offset", offset)
      .input("limit", limit)
      .query(`
        SELECT *
        FROM notes
        ${where}
        ORDER BY ${orderBy} ${direction}
        OFFSET @offset ROWS
        FETCH NEXT @limit ROWS ONLY
      `);

    return res.recordset;
  }

  async count(search?: string): Promise<number> {
    const db = (await getDbPool()) as ConnectionPool;

    const where = search
      ? `
        WHERE
          title LIKE CONCAT('%', @search, '%')
          OR category LIKE CONCAT('%', @search, '%')
          OR CONTAINS(body, @search)
      `
      : "";

    const res = await db
      .request()
      .input("search", search ?? "")
      .query(`
        SELECT COUNT(*) as total
        FROM notes
        ${where}
      `);

    return res.recordset[0].total;
  }
}
