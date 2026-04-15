import { Router, Request, Response } from "express";
import { Blabla, CreateBlablaDto } from "../types/blabla";
import { randomUUID } from "crypto";

const router = Router();

const store: Blabla[] = [];

router.get("/", (_req: Request, res: Response) => {
  res.json(store);
});

router.get("/:id", (req: Request, res: Response) => {
  const item = store.find((b) => b.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(item);
});

router.post("/", (req: Request, res: Response) => {
  const { title, content } = req.body as CreateBlablaDto;
  if (!title || !content) {
    res.status(400).json({ error: "title and content are required" });
    return;
  }
  const newItem: Blabla = {
    id: randomUUID(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  store.push(newItem);
  res.status(201).json(newItem);
});

export default router;
