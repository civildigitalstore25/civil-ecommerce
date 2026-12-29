import { model, type Document } from '../db/odm';

export interface IUser extends Document {
  email: string;
  password?: string;
  fullName: string;
  phoneNumber?: string;
  avatarUrl?: string;
  role: 'superadmin' | 'admin' | 'user';
  permissions?: string[];
  googleId?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const User = model<IUser>({
  name: 'User',
  table: 'users',
  timestamps: true,
  fields: {
    email: { type: 'string', required: true, unique: true, lowercase: true, trim: true },
    password: { type: 'string', minlength: 6 },
    fullName: { type: 'string', required: true, trim: true },
    phoneNumber: { type: 'string', trim: true },
    avatarUrl: { type: 'string', trim: true },
    role: { type: 'string', enum: ['superadmin', 'admin', 'user'], default: 'user' },
    permissions: { type: 'array', of: 'string', default: () => [] },
    googleId: { type: 'string', index: true },
    resetPasswordToken: { type: 'string', index: true },
    resetPasswordExpires: { type: 'date' },
  },
});

export default User;
