import { model, type Document, type ObjectId } from '../db/odm';

export interface IBlog extends Document {
  title?: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  author?: string;
  authorId?: ObjectId;
  category?: string;
  tags: string[];
  featuredImage?: string;
  youtubeVideoUrl?: string;
  status: 'draft' | 'published';
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  viewCount: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const Blog = model<IBlog>({
  name: 'Blog',
  table: 'blogs',
  timestamps: true,
  fields: {
    title: { type: 'string', trim: true },
    slug: { type: 'string', unique: true, lowercase: true, trim: true },
    content: { type: 'string', long: true },
    excerpt: { type: 'string', trim: true, maxlength: 300 },
    author: { type: 'string', trim: true },
    authorId: { type: 'objectId', ref: 'User' },
    category: { type: 'string', trim: true, index: true },
    tags: { type: 'array', of: 'string', default: () => [] },
    featuredImage: { type: 'string' },
    youtubeVideoUrl: { type: 'string', trim: true },
    status: { type: 'string', enum: ['draft', 'published'], default: 'draft', index: true },
    metaTitle: { type: 'string', trim: true },
    metaDescription: { type: 'string', trim: true },
    metaKeywords: { type: 'array', of: 'string', default: () => [] },
    viewCount: { type: 'number', default: 0 },
    publishedAt: { type: 'date' },
  },
  preSave: (doc) => {
    if (doc.status === 'published' && !doc.publishedAt) {
      doc.publishedAt = new Date();
    }
  },
});

export default Blog;
