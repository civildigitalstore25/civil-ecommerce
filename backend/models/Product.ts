import { model, type Document, type FieldDef } from '../db/odm';

interface SubscriptionDuration {
  duration: string;
  price: number;
  priceINR?: number;
  priceUSD?: number;
  trialDays?: number;
}
interface FAQ { question: string; answer: string; }
interface Feature { icon: string; title: string; description: string; }
interface Requirement { icon: string; title: string; description: string; }

export interface IProduct extends Document {
  name: string;
  slug?: string;
  version?: string;
  shortDescription?: string;
  description?: string;
  detailsDescription?: string;
  overallFeatures?: string;
  requirements?: string;
  keyFeatures?: Feature[];
  systemRequirements?: Requirement[];
  category: string;
  company: string;
  brand?: string;
  price1: number;
  price3?: number;
  priceLifetime?: number;
  price1INR?: number;
  price1USD?: number;
  price3INR?: number;
  price3USD?: number;
  priceLifetimeINR?: number;
  priceLifetimeUSD?: number;
  strikethroughPriceINR?: number;
  strikethroughPriceUSD?: number;
  subscriptionDurations?: SubscriptionDuration[];
  subscriptions?: SubscriptionDuration[];
  hasLifetime?: boolean;
  lifetimePrice?: number;
  lifetimePriceINR?: number;
  lifetimePriceUSD?: number;
  hasMembership?: boolean;
  membershipPrice?: number;
  membershipPriceINR?: number;
  membershipPriceUSD?: number;
  image: string;
  imageUrl?: string;
  additionalImages?: string[];
  videoUrl?: string;
  activationVideoUrl?: string;
  instagramReels?: string[];
  driveLink?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  status?: 'active' | 'inactive' | 'draft';
  isBestSeller?: boolean;
  isOutOfStock?: boolean;
  faqs?: FAQ[];
  viewCount?: number;
  isDeal?: boolean;
  dealStartDate?: Date;
  dealEndDate?: Date;
  dealPrice1INR?: number;
  dealPrice1USD?: number;
  dealPrice3INR?: number;
  dealPrice3USD?: number;
  dealPriceLifetimeINR?: number;
  dealPriceLifetimeUSD?: number;
  dealMembershipPriceINR?: number;
  dealMembershipPriceUSD?: number;
  dealSubscriptionDurations?: SubscriptionDuration[];
  dealSubscriptions?: SubscriptionDuration[];
  createdAt: Date;
  updatedAt: Date;
  isFreeProduct?: boolean;
  freeProductStartDate?: Date;
  freeProductEndDate?: Date;
  preFreePricing?: Record<string, unknown>;
}

const subDurFields: Record<string, FieldDef> = {
  duration: { type: 'string', required: true },
  price: { type: 'number', required: true },
  priceINR: { type: 'number' },
  priceUSD: { type: 'number' },
  trialDays: { type: 'number' },
};
const iconBlockFields: Record<string, FieldDef> = {
  icon: { type: 'string', required: true },
  title: { type: 'string', required: true },
  description: { type: 'string', required: true },
};
const faqFields: Record<string, FieldDef> = {
  question: { type: 'string', required: true },
  answer: { type: 'string', required: true },
};
const subDur = (): FieldDef => ({ type: 'subdocs', subId: false, default: () => [], fields: subDurFields });

const Product = model<IProduct>({
  name: 'Product',
  table: 'products',
  timestamps: true,
  fields: {
    name: { type: 'string', required: true },
    slug: { type: 'string', index: true },
    version: { type: 'string' },
    shortDescription: { type: 'string', long: true },
    description: { type: 'string', long: true },
    detailsDescription: { type: 'string', long: true },
    overallFeatures: { type: 'string', long: true },
    requirements: { type: 'string', long: true },
    keyFeatures: { type: 'subdocs', subId: false, default: () => [], fields: iconBlockFields },
    systemRequirements: { type: 'subdocs', subId: false, default: () => [], fields: iconBlockFields },
    category: { type: 'string', required: true, index: true },
    company: { type: 'string', required: true },
    brand: { type: 'string' },
    price1: { type: 'number', required: true },
    price3: { type: 'number' },
    priceLifetime: { type: 'number' },
    price1INR: { type: 'number' },
    price1USD: { type: 'number' },
    price3INR: { type: 'number' },
    price3USD: { type: 'number' },
    priceLifetimeINR: { type: 'number' },
    priceLifetimeUSD: { type: 'number' },
    strikethroughPriceINR: { type: 'number' },
    strikethroughPriceUSD: { type: 'number' },
    subscriptionDurations: subDur(),
    subscriptions: subDur(),
    hasLifetime: { type: 'boolean', default: false },
    lifetimePrice: { type: 'number' },
    lifetimePriceINR: { type: 'number' },
    lifetimePriceUSD: { type: 'number' },
    hasMembership: { type: 'boolean', default: false },
    membershipPrice: { type: 'number' },
    membershipPriceINR: { type: 'number' },
    membershipPriceUSD: { type: 'number' },
    image: { type: 'string', required: true },
    imageUrl: { type: 'string' },
    additionalImages: { type: 'array', of: 'string', default: () => [] },
    videoUrl: { type: 'string' },
    activationVideoUrl: { type: 'string' },
    instagramReels: { type: 'array', of: 'string', default: () => [] },
    driveLink: { type: 'string' },
    seoTitle: { type: 'string' },
    seoDescription: { type: 'string' },
    seoKeywords: { type: 'string' },
    status: { type: 'string', enum: ['active', 'inactive', 'draft'], default: 'active', index: true },
    isBestSeller: { type: 'boolean', default: false },
    isOutOfStock: { type: 'boolean', default: false },
    faqs: { type: 'subdocs', subId: false, default: () => [], fields: faqFields },
    viewCount: { type: 'number', default: 0 },
    isDeal: { type: 'boolean', default: false },
    dealStartDate: { type: 'date' },
    dealEndDate: { type: 'date' },
    dealPrice1INR: { type: 'number' },
    dealPrice1USD: { type: 'number' },
    dealPrice3INR: { type: 'number' },
    dealPrice3USD: { type: 'number' },
    dealPriceLifetimeINR: { type: 'number' },
    dealPriceLifetimeUSD: { type: 'number' },
    dealMembershipPriceINR: { type: 'number' },
    dealMembershipPriceUSD: { type: 'number' },
    dealSubscriptionDurations: subDur(),
    dealSubscriptions: subDur(),
    isFreeProduct: { type: 'boolean', default: false },
    freeProductStartDate: { type: 'date' },
    freeProductEndDate: { type: 'date' },
    preFreePricing: { type: 'mixed' },
  },
});

export default Product;
