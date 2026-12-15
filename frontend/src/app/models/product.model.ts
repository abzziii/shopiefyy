export interface Product {
_id: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
isNewArrival?: boolean;
isBestSeller?: boolean;
  description?: string;
  category?: string;
  specialtag?: string | null;
}
