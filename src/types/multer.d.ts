declare module "multer" {
  import { RequestHandler } from "express";

  export interface File {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    size: number;
    destination: string;
    filename: string;
    path: string;
    buffer: Buffer;
  }

  export interface MulterRequest extends Express.Request {
    file?: File;
    files?: { [fieldname: string]: File[] };
  }

  export interface StorageEngine {}

  export interface DiskStorageOptions {
    destination: string | ((req: Express.Request, file: File, cb: (error: any, destination: string) => void) => void);
    filename: (req: Express.Request, file: File, cb: (error: any, filename: string) => void) => void;
  }

  export function diskStorage(opts: DiskStorageOptions): StorageEngine;

  export interface Multer {
    single(fieldname: string): RequestHandler;
    array(fieldname: string, maxCount?: number): RequestHandler;
    fields(fields: { name: string; maxCount?: number }[]): RequestHandler;
    any(): RequestHandler;
  }

  function multer(options?: { storage?: StorageEngine }): Multer;
  export = multer;
}
