import { model, type Document, type ObjectId } from '../db/odm';

export interface ICartItem {
  product: ObjectId;
  licenseType: '1year' | '3year' | 'lifetime';
  quantity: number;
  price: number;
  totalPrice: number;
  subscriptionPlan?: { planId?: string; planLabel?: string; planType?: string };
}

export interface ICart extends Document {
  user: ObjectId;
  items: ICartItem[];
  summary: { subtotal: number; discount: number; total: number; itemCount: number };
  createdAt: Date;
  updatedAt: Date;
}

const Cart = model<ICart>({
  name: 'Cart',
  table: 'carts',
  timestamps: true,
  fields: {
    user: { type: 'objectId', ref: 'User', required: true, unique: true },
    items: {
      type: 'subdocs',
      subId: true,
      default: () => [],
      fields: {
        product: { type: 'objectId', ref: 'Product', required: true },
        licenseType: { type: 'string', enum: ['1year', '3year', 'lifetime'], required: true },
        quantity: { type: 'number', required: true, min: 1 },
        price: { type: 'number', required: true },
        totalPrice: { type: 'number', required: true },
        subscriptionPlan: {
          type: 'object',
          fields: {
            planId: { type: 'string' },
            planLabel: { type: 'string' },
            planType: { type: 'string' },
          },
        },
      },
    },
    summary: {
      type: 'object',
      default: () => ({ subtotal: 0, discount: 0, total: 0, itemCount: 0 }),
      fields: {
        subtotal: { type: 'number', default: 0 },
        discount: { type: 'number', default: 0 },
        total: { type: 'number', default: 0 },
        itemCount: { type: 'number', default: 0 },
      },
    },
  },
  preSave: (doc: any) => {
    const items: ICartItem[] = doc.items || [];
    const subtotal = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
    const discount = 0;
    const total = subtotal - discount;
    const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
    doc.summary = {
      subtotal: Math.round(subtotal * 100) / 100,
      discount: Math.round(discount * 100) / 100,
      total: Math.round(total * 100) / 100,
      itemCount,
    };
  },
});

export default Cart;
