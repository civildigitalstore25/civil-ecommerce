import { model, type Document, type ObjectId } from '../db/odm';

export interface IBackInStockAlert extends Document {
  product: ObjectId;
  productName: string;
  productSlug?: string;
  name: string;
  email: string;
  notified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BackInStockAlert = model<IBackInStockAlert>({
  name: 'BackInStockAlert',
  table: 'backinstockalerts',
  timestamps: true,
  fields: {
    product: { type: 'objectId', ref: 'Product', required: true, index: true },
    productName: { type: 'string', required: true, trim: true },
    productSlug: { type: 'string', trim: true },
    name: { type: 'string', required: true, trim: true },
    email: { type: 'string', required: true, trim: true, lowercase: true },
    notified: { type: 'boolean', default: false },
  },
  indexes: [{ columns: ['product', 'email'], unique: true }],
});

export default BackInStockAlert;
