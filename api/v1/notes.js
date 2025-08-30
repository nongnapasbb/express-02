import express from "express";
import { createNote, getNotes, editNote, deleteNote } from "./controllers/notesController.js";
import { authUser } from "../../middleware/authUser.js";


const router = express.Router();

router.get("/", (req, res, next) => {
  try {
    res.status(200).send("Hello! This is an Express API server for a Notes App built with React.");
  } catch (err) {
    next(err);
  }
});

// CRUD notes routes

router.post("/notes", authUser, createNote)

router.get("/notes", authUser, getNotes)

router.delete("/notes/:id", deleteNote)

router.put("/notes/:id", editNote)

export default router;