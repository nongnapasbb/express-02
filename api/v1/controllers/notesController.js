import { Note } from "../../../models/Note.js";

// createNote
export const createNote = async (req, res, next) => {
  const { title, content, tags = [] } = req.body;
  if (!title || !content) {
    const error = new Error("Title and content are required!");
    error.status = 400;
    return next(error);
  }
  try {
    const note = await Note.create({ title, content, tags });
    res.status(201).json({
      error: false,
      note,
      message: "Note created successfully!",
    })
  } catch (err) {
    next(err)
  }
};

// getNotes
export const getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json({
      error: false,
      notes,
      message: "All Notes retrieved successfully!",
    });
  } catch (err) {
    next(err) 
  }
}

// deleteNote

