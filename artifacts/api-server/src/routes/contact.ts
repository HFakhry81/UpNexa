import { Router } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { insertContactMessageSchema } from "@workspace/db";

const router = Router();

router.post("/contact", async (req, res) => {
  const parsed = insertContactMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  await db.insert(contactMessagesTable).values(parsed.data);
  res.status(201).json({ ok: true });
});

export default router;
