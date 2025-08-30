import { Schema, model } from "mongoose";

const UserSchema = new Schema({
  fullName: { type: String },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  createdOn: { type: Date, default: new Date().getTime() },
});

export const User = model("User", UserSchema);
