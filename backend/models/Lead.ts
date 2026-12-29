import { model, type Document } from '../db/odm';

export interface ILead extends Document {
  name: string;
  email: string;
  whatsappNumber: string;
  discountCode: string;
  couponUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const Lead = model<ILead>({
  name: 'Lead',
  table: 'leads',
  timestamps: true,
  fields: {
    name: { type: 'string', required: true, trim: true },
    email: { type: 'string', required: true, lowercase: true, trim: true, index: true },
    whatsappNumber: { type: 'string', required: true, trim: true },
    discountCode: { type: 'string', required: true, unique: true },
    couponUsed: { type: 'boolean', default: false },
  },
});

export default Lead;
