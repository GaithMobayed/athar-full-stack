import mongoose, { Document, Model, Schema } from "mongoose";

export interface IBook extends Document {
  title: string;
  description: string;
  author: string;
  category: string;
  coverFileName?: string;
  coverStorageName?: string;
  coverContentType?: string;
  pdfFileName: string;
  pdfStorageName: string;
  pdfSize: number;
  downloadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 10000 },
    author: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true, maxlength: 100 },
    coverFileName: { type: String },
    coverStorageName: { type: String },
    coverContentType: { type: String },
    pdfFileName: { type: String, required: true },
    pdfStorageName: { type: String, required: true },
    pdfSize: { type: Number, required: true, min: 1 },
    downloadCount: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true },
);

BookSchema.index({ createdAt: -1 });

const Book: Model<IBook> =
  (mongoose.models.Book as Model<IBook>) ||
  mongoose.model<IBook>("Book", BookSchema);

export default Book;
