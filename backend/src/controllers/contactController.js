// ─── src/controllers/contactController.js

import Contact from "../models/Contact.js";

/**
 * Handle new contact form submissions.
 * @route POST /api/contact
 */
export const createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    const contact = new Contact({
      name,
      email,
      message,
    });

    const savedContact = await contact.save();

    res.status(201).json({
      success: true,
      message: "Message sent.",
      data: savedContact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Retrieve all contact form submissions.
 * @route GET /api/contact
 */
export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};
