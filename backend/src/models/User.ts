import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  department: string;
  role: 'employee' | 'manager';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    department: { type: String, default: '' },
    role: { type: String, enum: ['employee', 'manager'], default: 'employee' },
  },
  { timestamps: true }
);

export default model<IUser>('User', UserSchema);
