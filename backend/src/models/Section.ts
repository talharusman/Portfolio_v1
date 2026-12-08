import { Schema, model } from "mongoose";

/**
 * One document per editable site section (profile, home, about, …). `data`
 * holds the section exactly as the site renders it; it is validated with the
 * zod schemas in schemas.ts before every write.
 */
const sectionSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true, minimize: false },
);

export const Section = model("Section", sectionSchema);
