import { model, type Document, type ObjectId } from '../db/odm';

export interface IMenu extends Document {
  name: string;
  slug: string;
  parentId: ObjectId | null;
  order: number;
  isActive: boolean;
  icon?: string;
  type: 'category' | 'subcategory' | 'brand';
  createdAt: Date;
  updatedAt: Date;
}

const Menu = model<IMenu>({
  name: 'Menu',
  table: 'menus',
  timestamps: true,
  fields: {
    name: { type: 'string', required: true, trim: true },
    slug: { type: 'string', required: true, unique: true, lowercase: true, trim: true },
    parentId: { type: 'objectId', ref: 'Menu', default: null, index: true },
    order: { type: 'number', default: 0 },
    isActive: { type: 'boolean', default: true, index: true },
    icon: { type: 'string', trim: true },
    type: { type: 'string', enum: ['category', 'subcategory', 'brand'], default: 'category' },
  },
});

export default Menu;
