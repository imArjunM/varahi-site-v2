export type ProductOption = {
  /** e.g. "2 ft", "Small", "Pair" */
  label: string;
  price: number;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  order: number;
  active: boolean;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  images: string[];
  /** Base price. When options exist, the lowest option price is shown as "from". */
  price: number;
  compareAtPrice: number | null;
  /** e.g. "per piece", "per pair", "per mozham" */
  unit: string;
  options: ProductOption[];
  stock: number;
  featured: boolean;
  active: boolean;
  tags: string[];
  updatedAt: string;
};

export type EnquiryStatus = "new" | "contacted" | "confirmed" | "completed" | "cancelled";

export type EnquiryItem = {
  productId: string;
  name: string;
  slug: string;
  option: string | null;
  price: number;
  qty: number;
  image: string;
};

export type Enquiry = {
  id: string;
  code: string;
  items: EnquiryItem[];
  total: number;
  customer: {
    name: string;
    phone: string;
    neededOn: string;
    area: string;
    notes: string;
  };
  status: EnquiryStatus;
  adminNote: string;
  createdAt: string;
};

export type Settings = {
  storeName: string;
  tagline: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  deliveryNote: string;
  announcement: string;
};

export const ENQUIRY_STATUSES: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];
