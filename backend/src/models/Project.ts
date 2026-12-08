import { Schema, model } from "mongoose";

/** One document per project. `order` is the position on the Projects page. */
const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    order: { type: Number, required: true, default: 0 },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true, minimize: false },
);

export const Project = model("Project", projectSchema);
