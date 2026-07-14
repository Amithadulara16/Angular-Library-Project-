import { Response } from 'express';
import { UserAuthRequest } from '../middleware/userAuth';
import { Book } from '../models/Book';
import { Borrow } from '../models/Borrow';

// 1. Borrow a Book (පොතක් ලබාගැනීම)
export const borrowBook = async (req: UserAuthRequest, res: Response) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    // පොතක් තියෙනවාද සහ Stock තියෙනවාද බලන්න
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.stock <= 0) return res.status(400).json({ message: 'Book is out of stock' });

    // බාරදිය යුතු දිනය දින 14කට පස්සේ සකස් කිරීම
    const borrowDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(borrowDate.getDate() + 14);

    const newBorrow = new Borrow({
      userId,
      bookId,
      borrowDate,
      returnDate
    });

    await newBorrow.save();

    // පොතේ Stock එක 1කින් අඩු කිරීම
    book.stock -= 1;
    await book.save();

    res.status(201).json({ message: 'Book borrowed successfully!', borrowDetails: newBorrow });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Return a Book (පොතක් ආපසු බාරදීම සහ දඩ හැදීම)
export const returnBook = async (req: UserAuthRequest, res: Response) => {
  try {
    const { borrowId } = req.body;

    const borrowRecord = await Borrow.findById(borrowId);
    if (!borrowRecord || borrowRecord.status === 'Returned') {
      return res.status(400).json({ message: 'Invalid borrow record or book already returned' });
    }

    const actualReturnDate = new Date();
    const expectedReturnDate = new Date(borrowRecord.returnDate);
    let fine = 0;

    // දින පැනලා නම් දඩය සෑදීම (දවසකට රු. 20 බැගින්)
    if (actualReturnDate > expectedReturnDate) {
      const diffTime = Math.abs(actualReturnDate.getTime() - expectedReturnDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      fine = diffDays * 20; 
    }

    borrowRecord.actualReturnDate = actualReturnDate;
    borrowRecord.fine = fine;
    borrowRecord.status = 'Returned';
    await borrowRecord.save();

    // පොතේ Stock එක නැවත 1කින් වැඩි කිරීම
    const book = await Book.findById(borrowRecord.bookId);
    if (book) {
      book.stock += 1;
      await book.save();
    }

    res.status(200).json({ 
      message: 'Book returned successfully!', 
      fineAmount: fine, 
      fineMessage: fine > 0 ? `Please pay the fine of Rs.${fine}` : 'No fine charges.' 
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};