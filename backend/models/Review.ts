import { model, type Document, type ObjectId } from '../db/odm';

export interface IReply {
  _id?: ObjectId;
  user: ObjectId | null;
  comment: string;
  isAnonymous: boolean;
  anonymousName?: string;
  createdBy?: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReview extends Document {
  product: ObjectId;
  user: ObjectId | null;
  rating: number;
  comment: string;
  isAnonymous: boolean;
  anonymousName?: string;
  createdBy?: ObjectId;
  replies: IReply[];
  createdAt: Date;
  updatedAt: Date;
}

const Review = model<IReview>({
  name: 'Review',
  table: 'reviews',
  timestamps: false,
  fields: {
    product: { type: 'objectId', ref: 'Product', required: true, index: true },
    user: { type: 'objectId', ref: 'User', default: null },
    rating: { type: 'number', required: true, min: 1, max: 5 },
    comment: { type: 'string', required: true, trim: true, long: true },
    isAnonymous: { type: 'boolean', default: false },
    anonymousName: { type: 'string', trim: true },
    createdBy: { type: 'objectId', ref: 'User' },
    replies: {
      type: 'subdocs',
      subId: true,
      default: () => [],
      fields: {
        user: { type: 'objectId', ref: 'User', default: null },
        comment: { type: 'string', required: true, trim: true },
        isAnonymous: { type: 'boolean', default: false },
        anonymousName: { type: 'string', trim: true },
        createdBy: { type: 'objectId', ref: 'User' },
        createdAt: { type: 'date', default: () => new Date() },
        updatedAt: { type: 'date', default: () => new Date() },
      },
    },
    createdAt: { type: 'date', default: () => new Date() },
    updatedAt: { type: 'date', default: () => new Date() },
  },
  preSave: (doc: any) => {
    doc.updatedAt = new Date();
  },
});

export default Review;
