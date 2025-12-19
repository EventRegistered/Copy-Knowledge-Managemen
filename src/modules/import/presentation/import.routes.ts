// presentation/import.routes.ts
import { Router } from "express";
import { ImportController } from "./import.controller";

const router = Router();
const controller = new ImportController();

router.post("/", controller.import.bind(controller));

export default router;
