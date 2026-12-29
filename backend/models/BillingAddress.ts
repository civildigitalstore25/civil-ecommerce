import { model, type Document, type ObjectId } from '../db/odm';

export interface IBillingAddress extends Document {
  userId: ObjectId;
  name: string;
  email: string;
  whatsapp: string;
  countryCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const BillingAddress = model<IBillingAddress>({
  name: 'BillingAddress',
  table: 'billingaddresses',
  timestamps: true,
  fields: {
    userId: { type: 'objectId', ref: 'User', required: true, index: true },
    name: { type: 'string', required: true, trim: true },
    email: { type: 'string', required: true, trim: true, lowercase: true },
    whatsapp: { type: 'string', required: true, trim: true },
    countryCode: { type: 'string', required: true, default: '+91' },
  },
});

export default BillingAddress;
