// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Product interface
export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    product_name: string;
    short_description: string;
    full_description: string;
    price: number;
    compare_at_price?: number;
    product_images?: Array<{
      url: string;
      imgix_url: string;
    }>;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    volume: string;
    sku: string;
    stock_quantity: number;
    in_stock: boolean;
    collections?: Collection[];
    nutritional_info?: {
      serving_size?: string;
      calories?: number;
      total_fat?: string;
      saturated_fat?: string;
      [key: string]: any;
    };
    ingredients?: string;
    health_benefits?: string;
    certifications?: string[];
    featured?: boolean;
  };
}

// Collection interface
export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    collection_name: string;
    description: string;
    collection_image?: {
      url: string;
      imgix_url: string;
    };
    display_order?: number;
    show_on_homepage?: boolean;
  };
}

// Review interface
export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    product?: Product;
    customer_name: string;
    customer_email: string;
    rating: {
      key: string;
      value: string;
    };
    review_title: string;
    review_comment: string;
    verified_purchase?: boolean;
    review_date: string;
    approved?: boolean;
  };
}

// Featured Banner interface
export interface FeaturedBanner extends CosmicObject {
  type: 'featured-banners';
  metadata: {
    banner_title: string;
    banner_subtitle?: string;
    banner_image?: {
      url: string;
      imgix_url: string;
    };
    cta_text?: string;
    cta_link?: string;
    display_order?: number;
    active?: boolean;
  };
}

// Page interface
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title: string;
    page_content: string;
    meta_description?: string;
    show_in_footer?: boolean;
  };
}

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

// Order interface
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

// Shipping address interface
export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

// Review form data interface
export interface ReviewFormData {
  productId: string;
  productTitle: string;
  customerName: string;
  customerEmail: string;
  rating: string;
  reviewTitle: string;
  reviewComment: string;
  verifiedPurchase: boolean;
}

// Type guards
export function isProduct(obj: CosmicObject): obj is Product {
  return obj.type === 'products';
}

export function isCollection(obj: CosmicObject): obj is Collection {
  return obj.type === 'collections';
}

export function isReview(obj: CosmicObject): obj is Review {
  return obj.type === 'reviews';
}