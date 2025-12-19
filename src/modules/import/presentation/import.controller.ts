// presentation/import.controller.ts
import { Request, Response } from "express";
import { ImportContentUseCase } from "../application/use-cases/import-content.usecase";
import { z } from "zod";

const schema = z.object({
  url: z.string().url(),
});

export class ImportController {
  async import(req: Request, res: Response) {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json(parsed.error);

    const note = await new ImportContentUseCase().execute(
      parsed.data.url
    );

    res.status(201).json(note);
  }
}
