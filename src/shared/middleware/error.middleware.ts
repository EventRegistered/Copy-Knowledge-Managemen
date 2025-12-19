import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const status =
    err.name === "NoteNotFoundError" ? 404 :
    err.name === "ZodError" ? 400 :
    500;

  res.status(status).json({
    message: err.message,
    name: err.name,
  });
}
