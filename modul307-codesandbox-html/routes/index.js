
import { Router } from "express";
import { getAllFeedback } from "../store.js";
const router = Router();

router.get("/", async (req, res) => {
  const all = await getAllFeedback();
  res.render("index", { title: "Modul 307 – Starter", count: all.length });
});

export default router;
