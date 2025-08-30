import { Schema, model } from "mongoose";

const noteSchema = new Schema({
  userId: {type: String, required: true},
  title: { type: String, required: true },
  content: { type: String, required: true },
  tags: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export const Note = model("Note", noteSchema);

