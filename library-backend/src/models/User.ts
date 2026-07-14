import { Schema, model } from 'mongoose';

// 1. 💡 Interface එකට isAdmin එකතු කළා (නැත්නම් TypeScript වලට මේක අඳුරගන්න බැහැ)
export interface IUser {
  name: string;
  email: string;
  password: string;
  phone: string;
  isAdmin?: boolean; // optional හෝ boolean ලෙස දැමිය හැක
}

// 2. Schema එක දැන් කිසිම Error එකක් නැතුව ලස්සනට වැඩ කරයි
const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  isAdmin: { type: Boolean, default: false }, // 💡 දැන් TypeScript මේක 'known property' එකක් විදිහට පිළිගන්නවා
}, { timestamps: true });

export const User = model<IUser>('User', userSchema);