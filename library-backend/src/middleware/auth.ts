import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: any;
}

export const adminAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'Access Denied. No token provided.' });
    }

    // Token එක Decode කරලා බැලීම
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.user = decoded;

    // Token එක ඇතුළේ isAdmin: true ද කියලා බලනවා
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Access Denied. Admins only!' });
    }

    next(); // Admin නම් විතරක් ඊළඟ පියවරට (CRUD එකට) යන්න දෙනවා
  } catch (error) {
    res.status(400).json({ message: 'Invalid token.' });
  }
};