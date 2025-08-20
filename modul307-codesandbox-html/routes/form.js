
import { Router } from "express";
import { body, validationResult } from "express-validator";
import { addFeedback } from "../store.js";

const router = Router();

router.get("/", (req, res) => {
  res.render("form", { title: "Feedback geben" });
});

router.post("/submit",
  body("name").trim().isLength({ min: 2 }).withMessage("Name zu kurz (min. 2 Zeichen)."),
  body("email").trim().isEmail().withMessage("Gültige E-Mail erforderlich."),
  body("message").trim().isLength({ min: 10 }).withMessage("Nachricht zu kurz (min. 10 Zeichen)."),
  async (req, res) => {
    const errors = validationResult(req);
    const { name, email, message } = req.body;

    if (!errors.isEmpty()) {
      return res.status(400).render("form", {
        title: "Feedback geben",
        errors: errors.array(),
        values: { name, email, message }
      });
    }

    await addFeedback({ name, email, message });

    res.render("result", { title: "Danke!", success: true, name });
  }
);

export default router;
