import { Schema, model } from 'mongoose';

export interface IFinance {
  type: 'Income' | 'Expense';
  amount: number;
  description: string;
  category: 'Book Sale' | 'Fine' | 'Book Purchase' | 'Maintenance';
  date: Date;
}

const financeSchema = new Schema<IFinance>({
  type: { type: String, enum: ['Income', 'Expense'], required: true },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Book Sale', 'Fine', 'Book Purchase', 'Maintenance'], required: true },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export const Finance = model<IFinance>('Finance', financeSchema);