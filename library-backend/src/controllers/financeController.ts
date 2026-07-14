import { Request, Response } from 'express';
import { Finance } from '../models/Finance';

// 1. Add Custom Income/Expense (Admin ට විතරක් වියදම් හෝ ආදායම් ඇතුළත් කිරීමට)
export const addRecord = async (req: Request, res: Response) => {
  try {
    const newRecord = new Finance(req.body);
    await newRecord.save();
    res.status(201).json({ message: 'Financial record added!', record: newRecord });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get Daily and Monthly Profit & Loss Report
export const getProfitLossReport = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // MongoDB Aggregation එකකින් අද දින සහ මේ මාසයේ ආදායම්/වියදම් වෙන වෙනම සෙවීම
    const financialSummary = await Finance.aggregate([
      {
        $facet: {
          daily: [
            { $match: { date: { $gte: today } } },
            { $group: { _id: '$type', total: { $sum: '$amount' } } }
          ],
          monthly: [
            { $match: { date: { $gte: firstDayOfMonth } } },
            { $group: { _id: '$type', total: { $sum: '$amount' } } }
          ]
        }
      }
    ]);

    // Data ටික ලස්සනට Format කිරීම
    const formatData = (dataArray: any[]) => {
      let income = 0;
      let expense = 0;
      dataArray.forEach(item => {
        if (item._id === 'Income') income = item.total;
        if (item._id === 'Expense') expense = item.total;
      });
      return { income, expense, netProfit: income - expense };
    };

    const dailyReport = formatData(financialSummary[0].daily);
    const monthlyReport = formatData(financialSummary[0].monthly);

    res.status(200).json({
      daily: dailyReport,
      monthly: monthlyReport
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};