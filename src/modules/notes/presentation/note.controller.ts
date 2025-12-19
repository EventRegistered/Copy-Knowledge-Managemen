import { Request, Response } from "express";
import { noteRepository } from "../infrastructure/note.provider";
import {
  ListNotesUseCase,
  CreateNoteUseCase,
  GetNoteUseCase,
  UpdateNoteUseCase,
  DeleteNoteUseCase,
} from "../application/use-cases";
import {
  createNoteSchema,
  updateNoteSchema,
} from "../application/use-cases/validators";

export class NoteController {
  async list(req: Request, res: Response) {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const search = req.query.search?.toString();
    const sortBy =
      req.query.sortBy === "title" ? "title" : "createdAt";
    const sortDir =
      req.query.sortDir === "asc" ? "asc" : "desc";

    const result = await new ListNotesUseCase(
      noteRepository
    ).execute({
      page,
      limit,
      search,
      sortBy,
      sortDir,
    });

    res.json(result);
  }

  async create(req: Request, res: Response) {
    const parsed = createNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        errors: parsed.error.issues,
      });
    }

    const note = await new CreateNoteUseCase(
      noteRepository
    ).execute(parsed.data);

    res.status(201).json(note);
  }

  async get(req: Request, res: Response) {
    const note = await new GetNoteUseCase(
      noteRepository
    ).execute(req.params.id);

    res.json(note);
  }

  async update(req: Request, res: Response) {
    const parsed = updateNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        errors: parsed.error.issues,
      });
    }

    const note = await new UpdateNoteUseCase(
      noteRepository
    ).execute(req.params.id, parsed.data);

    res.json(note);
  }

  async delete(req: Request, res: Response) {
    await new DeleteNoteUseCase(
      noteRepository
    ).execute(req.params.id);

    res.json({ success: true });
  }
}
