import { model, type Document, type ObjectId } from '../db/odm';

export interface IOrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  discount?: number;
  image?: string;
  imageUrl?: string;
  version?: string;
  pricingPlan?: string;
  planDurationLabel?: string;
  planDurationMinutes?: number;
  planType?: string;
  driveLink?: string;
}

export interface IShippingAddress {
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface IOrder extends Document {
  userId?: ObjectId;
  customerEmail?: string;
  orderId: string;
  orderNumber: number;
  items: IOrderItem[];
  subtotal: number;
  discount: number;
  shippingCharges: number;
  totalAmount: number;
  shippingAddress: IShippingAddress;
  couponCode?: string;
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'processing' | 'delivered' | 'cancelled';
  cashfreeOrderId?: string;
  paymentSessionId?: string;
  cashfreePaymentId?: string;
  adminNotificationSent?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** Normalize legacy `shipped` documents for API/business rules */
export const coerceLegacyOrderStatus = (
  status: string | undefined | null
): 'pending' | 'processing' | 'delivered' | 'cancelled' => {
  const s = (status || '').toLowerCase();
  if (s === 'shipped') return 'processing';
  if (s === 'pending' || s === 'processing' || s === 'delivered' || s === 'cancelled') {
    return s;
  }
  return 'pending';
};

const Order = model<IOrder>({
  name: 'Order',
  table: 'orders',
  timestamps: true,
  fields: {
    userId: { type: 'objectId', ref: 'User' },
    customerEmail: { type: 'string', trim: true, lowercase: true },
    orderId: { type: 'string', required: true, unique: true },
    orderNumber: { type: 'number', required: true, unique: true },
    items: {
      type: 'subdocs',
      subId: true,
      default: () => [],
      fields: {
        productId: { type: 'string', required: true },
        name: { type: 'string', required: true },
        quantity: { type: 'number', required: true, min: 1 },
        price: { type: 'number', required: true, min: 0 },
        discount: { type: 'number', default: 0, min: 0 },
        image: { type: 'string' },
        imageUrl: { type: 'string' },
        version: { type: 'string' },
        pricingPlan: { type: 'string' },
        planDurationLabel: { type: 'string' },
        planDurationMinutes: { type: 'number' },
        planType: { type: 'string' },
        driveLink: { type: 'string' },
      },
    },
    subtotal: { type: 'number', required: true, min: 0 },
    discount: { type: 'number', default: 0, min: 0 },
    shippingCharges: { type: 'number', default: 0, min: 0 },
    totalAmount: { type: 'number', required: true, min: 0 },
    shippingAddress: {
      type: 'object',
      default: () => ({}),
      fields: {
        fullName: { type: 'string', default: '' },
        phoneNumber: { type: 'string', default: '' },
        addressLine1: { type: 'string', default: '' },
        addressLine2: { type: 'string' },
        city: { type: 'string', default: '' },
        state: { type: 'string', default: '' },
        pincode: { type: 'string', default: '' },
        country: { type: 'string', default: 'India' },
      },
    },
    couponCode: { type: 'string' },
    notes: { type: 'string', long: true },
    paymentStatus: { type: 'string', enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    orderStatus: { type: 'string', enum: ['pending', 'processing', 'delivered', 'cancelled', 'shipped'], default: 'pending' },
    cashfreeOrderId: { type: 'string', index: true },
    paymentSessionId: { type: 'string' },
    cashfreePaymentId: { type: 'string' },
    adminNotificationSent: { type: 'boolean', default: false },
  },
  indexes: [{ columns: ['userId'] }],
  preSave: (doc: any) => {
    if (doc.orderStatus === 'shipped') doc.orderStatus = 'processing';
  },
});

export default Order;
