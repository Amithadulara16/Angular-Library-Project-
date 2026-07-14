import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

// 1. User/Admin Register
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, phone } = req.body;

    // check email
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already registered' });

    // Password එක Encrypt (Hash) 
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create new user
    const newUser = new User({ name, email, password: hashedPassword, phone });
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
// 2. User/Admin Login
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, adminSecretKey } = req.body;

    // 1. ඩේටාබේස් එකේ User ඉන්නවාද බැලීම
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid Email or Password' });

    // 2. Password එක පරීක්ෂා කිරීම
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid Email or Password' });

    // 3. 💡 සුපිරි Admin Logic එක:
    // මුලින්ම ඩේටාබේස් එකේ දැනටමත් isAdmin: true ද කියලා බලනවා.
    // එහෙම නැත්නම්, දැන් හරි Secret Key එක ගැහුවොත්, ඩේටාබේස් එකේ ඔහුව සදහටම Admin කෙනෙක් කරනවා!
    let isAdmin = user.isAdmin || false;

    if (adminSecretKey && adminSecretKey === process.env.ADMIN_SECRET_KEY) {
      if (!user.isAdmin) {
        user.isAdmin = true;
        await user.save(); // ඩේටාබේස් එකට සදහටම true කියලා සේව් වෙනවා!
      }
      isAdmin = true;
    }

    // 4. JWT Token එක හැදීම (Token එක ඇතුළට ඩේටාබේස් එකේ තියෙන සැබෑ තත්ත්වය දානවා)
    const token = jwt.sign(
      { id: user._id, isAdmin: isAdmin },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        isAdmin: isAdmin // Frontend එකට true/false හරියටම යනවා
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};