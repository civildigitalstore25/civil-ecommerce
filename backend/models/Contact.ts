import { model, type Document } from '../db/odm';

export interface IContact extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const Contact = model<IContact>({
  name: 'Contact',
  table: 'contacts',
  timestamps: true,
  fields: {
    name: { type: 'string', required: true, trim: true },
    email: { type: 'string', required: true, lowercase: true, trim: true, index: true },
    subject: { type: 'string', required: true, trim: true },
    message: { type: 'string', required: true, trim: true, long: true },
  },
});

export default Contact;
