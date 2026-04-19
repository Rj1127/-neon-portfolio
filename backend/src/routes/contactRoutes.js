// ─── src/routes/contactRoutes.js

import express from "express";
import Joi from "joi";
import { createContact, getAllContacts } from "../controllers/contactController.js";
import { validate } from "../middlewares/validate.js";

const router = express.Router();

/**
 * Validation schema for contact submissions
 */
const contactSchema = Joi.object({
  name: Joi.string().min(3).max(100).required().messages({
    "string.min": "Name must be at least 3 characters",
    "string.max": "Name cannot exceed 100 characters",
    "any.required": "Name is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),
  message: Joi.string().min(10).max(2000).required().messages({
    "string.min": "Message must be at least 10 characters",
    "string.max": "Message cannot exceed 2000 characters",
    "any.required": "Message is required",
  }),
});

router.post("/", validate(contactSchema), createContact);
router.get("/", getAllContacts);

export default router;
