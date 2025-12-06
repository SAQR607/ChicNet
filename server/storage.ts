import { 
  type User, type InsertUser,
  type Product, type InsertProduct,
  type Category, type InsertCategory,
  type CartItem, type InsertCartItem,
  type Review, type InsertReview,
  type CartItemWithProduct
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // Cart
  getCartItems(sessionId: string): Promise<CartItemWithProduct[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
  
  // Reviews
  getReviewsByProduct(productId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private categories: Map<string, Category>;
  private cartItems: Map<string, CartItem>;
  private reviews: Map<string, Review>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.categories = new Map();
    this.cartItems = new Map();
    this.reviews = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Categories
    const categories: InsertCategory[] = [
      { name: "Fashion", slug: "fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop", description: "Trending styles for every occasion" },
      { name: "Home & Living", slug: "home-living", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop", description: "Transform your living space" },
      { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=600&h=400&fit=crop", description: "Complete your look" },
      { name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=400&fit=crop", description: "Latest tech and gadgets" },
      { name: "Beauty", slug: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop", description: "Premium skincare and cosmetics" },
      { name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop", description: "Gear up for your goals" },
    ];
    
    categories.forEach(cat => {
      const id = randomUUID();
      this.categories.set(id, { ...cat, id });
    });

    // Sample Products
    const products: InsertProduct[] = [
      {
        name: "Premium Cashmere Sweater",
        brand: "Luxe Knits",
        description: "Experience unparalleled comfort with our Premium Cashmere Sweater. Crafted from the finest Grade-A Mongolian cashmere, this sweater offers exceptional softness and warmth. The classic crew neck design and relaxed fit make it perfect for any occasion.",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop",
        images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop"],
        category: "fashion",
        rating: 4.8,
        reviewCount: 124,
        inStock: true,
        featured: true,
      },
      {
        name: "Minimalist Desk Lamp",
        brand: "LightCraft",
        description: "Illuminate your workspace with the Minimalist Desk Lamp from LightCraft. This sleek, modern lamp features adjustable LED lighting with three brightness levels and a touch-sensitive control.",
        price: 59.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
        images: [],
        category: "home-living",
        rating: 4.5,
        reviewCount: 89,
        inStock: true,
        featured: false,
      },
      {
        name: "Leather Crossbody Bag",
        brand: "Milano",
        description: "The Milano Leather Crossbody Bag combines Italian craftsmanship with modern functionality. Made from full-grain leather that develops a beautiful patina over time.",
        price: 189.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
        images: [],
        category: "accessories",
        rating: 4.9,
        reviewCount: 256,
        inStock: true,
        featured: true,
      },
      {
        name: "Wireless Noise-Canceling Headphones",
        brand: "SoundWave",
        description: "Immerse yourself in pure audio bliss with SoundWave's Wireless Noise-Canceling Headphones. Features advanced active noise cancellation technology, 40mm custom drivers for rich sound, and up to 30 hours of battery life.",
        price: 299.99,
        originalPrice: 349.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        images: [],
        category: "electronics",
        rating: 4.7,
        reviewCount: 512,
        inStock: true,
        featured: true,
      },
      {
        name: "Organic Skincare Set",
        brand: "Pure Glow",
        description: "Transform your skincare routine with Pure Glow's Organic Skincare Set. This comprehensive set includes a gentle cleanser, vitamin C serum, hyaluronic acid moisturizer, and nourishing night cream.",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop",
        images: [],
        category: "beauty",
        rating: 4.6,
        reviewCount: 178,
        inStock: true,
        featured: false,
      },
      {
        name: "Yoga Mat Pro",
        brand: "FlexFit",
        description: "Take your practice to the next level with the FlexFit Yoga Mat Pro. Extra thick 6mm cushioning protects joints while the textured non-slip surface ensures stability in any pose.",
        price: 49.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        images: [],
        category: "sports",
        rating: 4.4,
        reviewCount: 67,
        inStock: true,
        featured: false,
      },
      {
        name: "Silk Scarf Collection",
        brand: "Elegance",
        description: "Add a touch of sophistication with our hand-painted silk scarves. Each piece is a unique work of art, featuring intricate patterns inspired by nature.",
        price: 89.99,
        originalPrice: 129.99,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop",
        images: [],
        category: "accessories",
        rating: 4.8,
        reviewCount: 92,
        inStock: true,
        featured: false,
      },
      {
        name: "Smart Watch Elite",
        brand: "TechWear",
        description: "Stay connected and track your fitness with the TechWear Smart Watch Elite. Features include heart rate monitoring, GPS tracking, sleep analysis, and smart notifications.",
        price: 249.99,
        originalPrice: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        images: [],
        category: "electronics",
        rating: 4.5,
        reviewCount: 341,
        inStock: true,
        featured: true,
      },
      {
        name: "Cotton Linen Blazer",
        brand: "ClassicStyle",
        description: "The perfect summer blazer crafted from a breathable cotton-linen blend. Features a relaxed fit with patch pockets and subtle texture.",
        price: 149.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop",
        images: [],
        category: "fashion",
        rating: 4.3,
        reviewCount: 45,
        inStock: true,
        featured: false,
      },
      {
        name: "Ceramic Vase Set",
        brand: "ArtHome",
        description: "Handcrafted ceramic vases in complementary earth tones. Set of 3 includes small, medium, and large sizes. Each piece features unique glazing patterns.",
        price: 69.99,
        originalPrice: 89.99,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500&h=500&fit=crop",
        images: [],
        category: "home-living",
        rating: 4.7,
        reviewCount: 78,
        inStock: true,
        featured: false,
      },
      {
        name: "Running Shoes Ultra",
        brand: "SprintPro",
        description: "Engineered for performance, the SprintPro Running Shoes Ultra feature responsive cushioning and a lightweight design. The breathable mesh upper keeps feet cool.",
        price: 159.99,
        originalPrice: 189.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        images: [],
        category: "sports",
        rating: 4.6,
        reviewCount: 234,
        inStock: true,
        featured: true,
      },
      {
        name: "Premium Face Serum",
        brand: "GlowLab",
        description: "Brighten and revitalize your complexion with GlowLab's Premium Face Serum. Formulated with 15% vitamin C, hyaluronic acid, and niacinamide.",
        price: 45.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop",
        images: [],
        category: "beauty",
        rating: 4.8,
        reviewCount: 156,
        inStock: true,
        featured: false,
      },
    ];
    
    products.forEach(prod => {
      const id = randomUUID();
      this.products.set(id, { ...prod, id });
    });

    // Sample Reviews (for first product)
    const productIds = Array.from(this.products.keys());
    if (productIds.length > 0) {
      const firstProductId = productIds[0];
      const reviews: InsertReview[] = [
        { productId: firstProductId, userName: "Sarah M.", rating: 5, comment: "Absolutely love this sweater! The cashmere is incredibly soft and the fit is perfect. Worth every penny.", helpful: 24 },
        { productId: firstProductId, userName: "James K.", rating: 4, comment: "Great quality cashmere. I sized up for a relaxed fit and it looks fantastic. Only minor issue is the sleeves are a bit long for me.", helpful: 12 },
        { productId: firstProductId, userName: "Emily R.", rating: 5, comment: "This is my third purchase from this brand. Consistent quality and the color is exactly as shown. Highly recommend!", helpful: 18 },
      ];
      
      reviews.forEach(rev => {
        const id = randomUUID();
        this.reviews.set(id, { ...rev, id });
      });
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Product methods
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.category === category);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.featured);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.brand.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(c => c.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  // Cart methods
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    const itemsWithProducts: CartItemWithProduct[] = [];
    
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists
    const existingItems = Array.from(this.cartItems.values()).filter(
      item => item.sessionId === insertItem.sessionId && item.productId === insertItem.productId
    );
    
    if (existingItems.length > 0) {
      const existing = existingItems[0];
      existing.quantity += insertItem.quantity;
      return existing;
    }
    
    const id = randomUUID();
    const item: CartItem = { ...insertItem, id };
    this.cartItems.set(id, item);
    return item;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const items = Array.from(this.cartItems.entries()).filter(([_, item]) => item.sessionId === sessionId);
    items.forEach(([id]) => this.cartItems.delete(id));
    return true;
  }

  // Review methods
  async getReviewsByProduct(productId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(r => r.productId === productId);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { ...insertReview, id };
    this.reviews.set(id, review);
    return review;
  }
}

export const storage = new MemStorage();
