import { model, type Document } from '../db/odm';

export interface IBanner extends Document {
  title: string;
  description?: string;
  ctaButtonText: string;
  ctaButtonLink?: string;
  startDate: Date;
  endDate: Date;
  position: 'Home Page Only' | 'Product Page' | 'Both';
  bannerType: 'Normal' | 'Festival' | 'Flash Sale' | 'Seasonal';
  priority: number;
  status: 'Active' | 'Inactive' | 'Scheduled';
  backgroundColor?: string;
  textColor?: string;
  createdAt: Date;
  updatedAt: Date;
}

const Banner = model<IBanner>({
  name: 'Banner',
  table: 'banners',
  timestamps: true,
  fields: {
    title: { type: 'string', required: true, trim: true },
    description: { type: 'string', trim: true },
    ctaButtonText: { type: 'string', default: 'Shop Now' },
    ctaButtonLink: { type: 'string', trim: true },
    startDate: { type: 'date', required: true },
    endDate: { type: 'date', required: true },
    position: { type: 'string', enum: ['Home Page Only', 'Product Page', 'Both'], default: 'Home Page Only', required: true },
    bannerType: { type: 'string', enum: ['Normal', 'Festival', 'Flash Sale', 'Seasonal'], default: 'Normal' },
    priority: { type: 'number', default: 1, min: 1, max: 10 },
    status: { type: 'string', enum: ['Active', 'Inactive', 'Scheduled'], default: 'Active' },
    backgroundColor: { type: 'string', default: '#3B82F6' },
    textColor: { type: 'string', default: '#FFFFFF' },
  },
});

export default Banner;
