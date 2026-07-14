import { Request, Response } from 'express';
import { Book } from '../models/Book';

// 1. Add new book (Create)
export const addBook = async (req: Request, res: Response) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json({ message: 'Book added successfully!', book: newBook });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get all books (Read - User/Admin දෙන්නටම පුළුවන්)
export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Update book details (Update - Book details change page එකට)
export const updateBook = async (req: Request, res: Response) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedBook) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book updated successfully!', book: updatedBook });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Delete book (Delete)
export const deleteBook = async (req: Request, res: Response) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book deleted successfully!' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};