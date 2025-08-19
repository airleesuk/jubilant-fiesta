
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  brand?: string;
  rating?: number;
  reviewCount?: number;
  specifications?: { name: string; value: string; }[];
  longDescription?: string;
  faqs?: { question: string; answer: string; }[];
}
