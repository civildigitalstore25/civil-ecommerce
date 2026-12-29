import { model, type Document, type ObjectId } from '../db/odm';

export interface IEnquiry extends Document {
  user: ObjectId;
  product?: ObjectId;
  productName?: string;
  productImage?: string;
  subject: string;
  message: string;
  status: 'pending' | 'replied' | 'closed';
  adminReply?: string;
  repliedBy?: ObjectId;
  repliedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const Enquiry = model<IEnquiry>({
  name: 'Enquiry',
  table: 'enquiries',
  timestamps: true,
  fields: {
    user: { type: 'objectId', ref: 'User', required: true, index: true },
    product: { type: 'objectId', ref: 'Product' },
    productName: { type: 'string' },
    productImage: { type: 'string' },
    subject: { type: 'string', required: true, trim: true },
    message: { type: 'string', required: true, long: true },
    status: { type: 'string', enum: ['pending', 'replied', 'closed'], default: 'pending', index: true },
    adminReply: { type: 'string', long: true },
    repliedBy: { type: 'objectId', ref: 'User' },
    repliedAt: { type: 'date' },
  },
});

export default Enquiry;
