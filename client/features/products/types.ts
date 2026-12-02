export interface ProductCategory {
  id: number;
  title: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  description: string | null;
  weight: number | null;
  price: string;
  discount_price: string | null;
  image_url: string | null;
  has_discount: boolean;
  rating: string | null;
  is_available: boolean;
  category_id: string | null;
  created_at: string;
  categories: ProductCategory[];
}

export interface ProductFilters {
  category?: number | string;
  href?: string;
  search?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  discount?: boolean;
  available?: boolean;
  sort?:
    | "newest"
    | "oldest"
    | "cheapest"
    | "most_expensive"
    | "highest_rating"
    | "max_discount";
  page?: number;
  limit?: number;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
}