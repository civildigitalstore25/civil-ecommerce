import { connect, ensureTables, type Model } from '../db/odm';
import User from '../models/User';
import Product from '../models/Product';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Coupon from '../models/Coupon';
import Review from '../models/Review';
import Banner from '../models/Banner';
import Blog from '../models/Blog';
import Menu from '../models/Menu';
import Contact from '../models/Contact';
import Lead from '../models/Lead';
import BillingAddress from '../models/BillingAddress';
import Enquiry from '../models/Enquiry';
import BackInStockAlert from '../models/BackInStockAlert';

export const ALL_MODELS: Array<Model<any>> = [
  User, Product, Order, Cart, Coupon, Review, Banner, Blog,
  Menu, Contact, Lead, BillingAddress, Enquiry, BackInStockAlert,
];

/** Connect to MySQL and ensure all tables/indexes exist. */
export const initDb = async (url: string): Promise<void> => {
  await connect(url);
  await ensureTables(ALL_MODELS);
};
