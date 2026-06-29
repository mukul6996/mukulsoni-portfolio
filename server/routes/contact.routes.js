import { Router } from "express";
import { submitContact } from "../controllers/contact.controller.js";
import { validateContact } from "../middleware/validation.js";

const router = Router();

router.post("/", validateContact, submitContact);

export default router;
