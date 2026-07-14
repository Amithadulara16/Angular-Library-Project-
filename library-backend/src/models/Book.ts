import { Schema, model } from 'mongoose';

export interface IBook {
  title: string;
  author: string;
  isbn: string;
  category: string;
  price: number;
  stock: number;
  imageUrl?: string;
}

const bookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, default: 1 },
  imageUrl: { type: String }
}, { timestamps: true });

export const Book = model<IBook>('Book', bookSchema);