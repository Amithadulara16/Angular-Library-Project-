import { Schema, model, Types } from 'mongoose';

export interface IBorrow {
  userId: Types.ObjectId;
  bookId: Types.ObjectId;
  borrowDate: Date;
  returnDate: Date;
  actualReturnDate?: Date;
  fine: number;
  status: 'Borrowed' | 'Returned';
}

const borrowSchema = new Schema<IBorrow>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  borrowDate: { type: Date, default: Date.now },
  returnDate: { type: Date, required: true }, // දින 14කින් වගේ කාලයක්
  actualReturnDate: { type: Date },
  fine: { type: Number, default: 0 },
  status: { type: String, enum: ['Borrowed', 'Returned'], default: 'Borrowed' }
}, { timestamps: true });

export const Borrow = model<IBorrow>('Borrow', borrowSchema);