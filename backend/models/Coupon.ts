import { model, type Document } from '../db/odm';

export interface ICoupon extends Document {
  code: string;
  name: string;
  description?: string;
  discountType: 'Percentage' | 'Fixed';
  discountValue: number;
  validFrom: Date;
  validTo: Date;
  usageLimit: number;
  usedCount: number;
  status: 'Active' | 'Inactive';
  applicableProductIds?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const Coupon = model<ICoupon>({
  name: 'Coupon',
  table: 'coupons',
  timestamps: true,
  fields: {
    code: { type: 'string', required: true, unique: true },
    name: { type: 'string', required: true },
    description: { type: 'string' },
    discountType: { type: 'string', enum: ['Percentage', 'Fixed'], required: true },
    discountValue: { type: 'number', required: true },
    validFrom: { type: 'date', required: true },
    validTo: { type: 'date', required: true },
    usageLimit: { type: 'number', required: true, default: 1, min: 1 },
    usedCount: { type: 'number', default: 0, min: 0 },
    status: { type: 'string', enum: ['Active', 'Inactive'], default: 'Active' },
    applicableProductIds: { type: 'array', of: 'string', default: () => [] },
  },
});

export default Coupon;
