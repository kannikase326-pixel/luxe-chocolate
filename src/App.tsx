import { useState, createContext, useContext, ReactNode } from 'react';
import { ShoppingCart, X, Plus, Minus, Gift, Heart, Star, ChevronRight, Menu, Search, User, CreditCard, Lock, Check, MessageSquare } from 'lucide-react';

// Types
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
}

interface CartItem extends Product {
  quantity: number;
  giftWrap?: boolean;
  message?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  toggleGiftWrap: (id: number) => void;
  setMessage: (id: number, message: string) => void;
  total: number;
  itemCount: number;
}

// Context
const CartContext = createContext<CartContextType | null>(null);

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

// Cart Provider
const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const toggleGiftWrap = (id: number) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, giftWrap: !item.giftWrap } : item
    ));
  };

  const setMessage = (id: number, message: string) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, message } : item
    ));
  };

  const total = cart.reduce((sum, item) => {
    const giftWrapFee = item.giftWrap ? 5 : 0;
    return sum + (item.price + giftWrapFee) * item.quantity;
  }, 0);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, toggleGiftWrap, setMessage, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

// Product Data
const products: Product[] = [
  { id: 1, name: "Midnight Velvet", category: "dark", price: 24, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400", description: "72% single-origin dark chocolate with hints of cherry and tobacco", rating: 4.9, reviews: 128 },
  { id: 2, name: "Noir Intense", category: "dark", price: 28, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400", description: "85% extra dark chocolate for the true connoisseur", rating: 4.8, reviews: 94 },
  { id: 3, name: "Swiss Dreams", category: "milk", price: 22, image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400", description: "Creamy Alpine milk chocolate with caramelized hazelnuts", rating: 4.9, reviews: 156 },
  { id: 4, name: "Caramel Embrace", category: "milk", price: 26, image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400", description: "Silky milk chocolate with sea salt caramel center", rating: 4.7, reviews: 112 },
  { id: 5, name: "Ivory Elegance", category: "white", price: 25, image: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=400", description: "Belgian white chocolate with Madagascar vanilla", rating: 4.6, reviews: 87 },
  { id: 6, name: "Raspberry Blush", category: "white", price: 27, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400", description: "White chocolate infused with freeze-dried raspberries", rating: 4.8, reviews: 103 },
  { id: 7, name: "Champagne Truffle", category: "truffle", price: 32, image: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?w=400", description: "Hand-rolled truffles with Dom Perignon ganache", rating: 5.0, reviews: 201 },
  { id: 8, name: "Espresso Noir", category: "truffle", price: 30, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400", description: "Dark chocolate truffles with Italian espresso heart", rating: 4.9, reviews: 167 },
  { id: 9, name: "Royal Collection", category: "giftbox", price: 85, image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400", description: "24-piece luxury assortment in velvet box", rating: 5.0, reviews: 234 },
  { id: 10, name: "Love Letters", category: "giftbox", price: 65, image: "https://images.unsplash.com/photo-1526081347589-7fa6e18db7aa?w=400", description: "Heart-shaped box with 12 romantic flavors", rating: 4.9, reviews: 189 },
  { id: 11, name: "Corporate Elite", category: "giftbox", price: 120, image: "https://images.unsplash.com/photo-1542843137-8791a6904d14?w=400", description: "Premium 36-piece box with custom branding options", rating: 4.8, reviews: 76 },
  { id: 12, name: "Hazelnut Heaven", category: "truffle", price: 29, image: "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=400", description: "Milk chocolate truffles with roasted Piedmont hazelnuts", rating: 4.7, reviews: 143 },
];

const categories = [
  { id: 'all', name: 'All Collections', icon: '✦' },
  { id: 'dark', name: 'Dark Chocolate', icon: '◆' },
  { id: 'milk', name: 'Milk Chocolate', icon: '◇' },
  { id: 'white', name: 'White Chocolate', icon: '○' },
  { id: 'truffle', name: 'Truffles', icon: '●' },
  { id: 'giftbox', name: 'Gift Boxes', icon: '❖' },
];

const reviews = [
  { id: 1, name: "Alexandra M.", avatar: "A", rating: 5, text: "The Champagne Truffles are absolutely divine. Perfect for our anniversary celebration. The packaging was exquisite!", date: "2 days ago" },
  { id: 2, name: "Jonathan R.", avatar: "J", rating: 5, text: "Ordered the Corporate Elite box for client gifts. Everyone was impressed. Will definitely order again for next quarter.", date: "1 week ago" },
  { id: 3, name: "Sophie L.", avatar: "S", rating: 5, text: "As a chocolate connoisseur, I'm incredibly picky. The Midnight Velvet exceeded all my expectations. Pure perfection.", date: "2 weeks ago" },
  { id: 4, name: "Michael T.", avatar: "M", rating: 5, text: "Surprised my wife with the Love Letters box. She said it was the most romantic gift she's ever received!", date: "3 weeks ago" },
];

// Components
const Header = ({ openCart }: { openCart: () => void }) => {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#1a1210] to-[#1a1210]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-[#F5F0E8] hover:text-[#D4AF37] transition-colors">
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-8">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-serif tracking-[0.3em] text-[#D4AF37]">LUXE</h1>
              <p className="text-[10px] tracking-[0.4em] text-[#F5F0E8]/60 -mt-1">CHOCOLATIER</p>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              {['Collections', 'Our Story', 'Gifts', 'Corporate'].map(item => (
                <a key={item} href="#" className="text-sm tracking-wider text-[#F5F0E8]/80 hover:text-[#D4AF37] transition-colors">{item}</a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-[#F5F0E8]/80 hover:text-[#D4AF37] transition-colors">
              <Search size={20} />
            </button>
            <button className="hidden sm:block text-[#F5F0E8]/80 hover:text-[#D4AF37] transition-colors">
              <User size={20} />
            </button>
            <button className="hidden sm:block text-[#F5F0E8]/80 hover:text-[#D4AF37] transition-colors">
              <Heart size={20} />
            </button>
            <button onClick={openCart} className="relative text-[#F5F0E8] hover:text-[#D4AF37] transition-colors">
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4AF37] text-[#1a1210] text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#1a1210] border-t border-[#D4AF37]/20 py-4">
          {['Collections', 'Our Story', 'Gifts', 'Corporate'].map(item => (
            <a key={item} href="#" className="block px-6 py-3 text-[#F5F0E8]/80 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors">{item}</a>
          ))}
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#1a1210] via-[#2d1f1a] to-[#1a1210]" />
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1920")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1210] via-transparent to-[#1a1210]/50" />

    {/* Decorative elements */}
    <div className="absolute top-20 left-10 w-32 h-32 border border-[#D4AF37]/20 rounded-full animate-pulse" />
    <div className="absolute bottom-20 right-10 w-48 h-48 border border-[#D4AF37]/10 rounded-full" />
    <div className="absolute top-40 right-20 text-[#D4AF37]/20 text-8xl font-serif">✦</div>

    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      {/* Seasonal Promotion Badge */}
      <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-6 py-2 mb-8">
        <span className="text-[#D4AF37] animate-pulse">✦</span>
        <span className="text-sm tracking-wider text-[#D4AF37]">VALENTINE'S COLLECTION NOW AVAILABLE</span>
        <span className="text-[#D4AF37] animate-pulse">✦</span>
      </div>

      <h2 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-[#F5F0E8] mb-6 leading-tight">
        Indulge in<br />
        <span className="text-[#D4AF37] italic">Exquisite</span> Chocolate
      </h2>
      <p className="text-lg sm:text-xl text-[#F5F0E8]/70 mb-10 max-w-2xl mx-auto leading-relaxed">
        Handcrafted artisan chocolates made with the finest single-origin cacao.
        Each piece tells a story of passion, precision, and pure indulgence.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#collection" className="group inline-flex items-center gap-3 bg-[#D4AF37] text-[#1a1210] px-8 py-4 text-sm tracking-wider font-medium hover:bg-[#F5F0E8] transition-all duration-300">
          EXPLORE COLLECTION
          <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <a href="#gifts" className="inline-flex items-center gap-3 border border-[#D4AF37] text-[#D4AF37] px-8 py-4 text-sm tracking-wider hover:bg-[#D4AF37]/10 transition-all duration-300">
          <Gift size={18} />
          SEND A GIFT
        </a>
      </div>
    </div>
  </section>
);

const SeasonalPromo = () => (
  <section className="bg-gradient-to-r from-[#2d1f1a] via-[#3d2a22] to-[#2d1f1a] py-6">
    <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 text-center">
      <div className="flex items-center gap-3">
        <Gift className="text-[#D4AF37]" size={20} />
        <span className="text-[#F5F0E8]/80 text-sm">Free Gift Wrapping on Orders $50+</span>
      </div>
      <div className="hidden sm:block w-px h-6 bg-[#D4AF37]/30" />
      <div className="flex items-center gap-3">
        <span className="text-[#D4AF37]">✦</span>
        <span className="text-[#F5F0E8]/80 text-sm">Use Code <span className="text-[#D4AF37] font-semibold">LOVE20</span> for 20% Off</span>
      </div>
      <div className="hidden sm:block w-px h-6 bg-[#D4AF37]/30" />
      <div className="flex items-center gap-3">
        <Lock className="text-[#D4AF37]" size={18} />
        <span className="text-[#F5F0E8]/80 text-sm">Secure Checkout</span>
      </div>
    </div>
  </section>
);

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-gradient-to-b from-[#2d1f1a] to-[#1a1210] rounded-lg overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1210] via-transparent to-transparent opacity-60" />

        {/* Quick Actions */}
        <div className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <button className="w-10 h-10 bg-[#1a1210]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#F5F0E8] hover:bg-[#D4AF37] hover:text-[#1a1210] transition-all">
            <Heart size={18} />
          </button>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-[#1a1210]/80 backdrop-blur-sm rounded-full px-3 py-1">
          <Star size={14} className="text-[#D4AF37] fill-[#D4AF37]" />
          <span className="text-sm text-[#F5F0E8]">{product.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs tracking-wider text-[#D4AF37]/80 uppercase mb-2">{product.category}</p>
        <h3 className="text-xl font-serif text-[#F5F0E8] mb-2">{product.name}</h3>
        <p className="text-sm text-[#F5F0E8]/60 mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-serif text-[#D4AF37]">${product.price}</span>
            <span className="text-xs text-[#F5F0E8]/40 ml-1">USD</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 bg-[#D4AF37] text-[#1a1210] px-4 py-2 text-sm font-medium hover:bg-[#F5F0E8] transition-colors rounded"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="collection" className="py-20 bg-[#1a1210]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-sm tracking-[0.3em]">HANDCRAFTED EXCELLENCE</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#F5F0E8] mt-4">Our Collections</h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 text-sm tracking-wider transition-all duration-300 rounded-full ${
                activeCategory === cat.id
                  ? 'bg-[#D4AF37] text-[#1a1210]'
                  : 'bg-[#2d1f1a] text-[#F5F0E8]/70 hover:bg-[#D4AF37]/20 hover:text-[#D4AF37]'
              }`}
            >
              <span>{cat.icon}</span>
              <span className="hidden sm:inline">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GiftSection = () => (
  <section id="gifts" className="py-20 bg-gradient-to-b from-[#2d1f1a] to-[#1a1210]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[#D4AF37] text-sm tracking-[0.3em]">PERFECT FOR ANY OCCASION</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#F5F0E8] mt-4 mb-6">
            The Art of<br /><span className="text-[#D4AF37] italic">Gifting</span>
          </h2>
          <p className="text-[#F5F0E8]/70 mb-8 leading-relaxed">
            Every LUXE gift tells a story. From romantic gestures to corporate appreciation,
            our bespoke packaging and personalized message cards transform each box into
            an unforgettable experience.
          </p>

          <div className="space-y-6">
            {[
              { icon: Gift, title: 'Premium Gift Wrapping', desc: 'Velvet boxes with silk ribbons in signature gold and cream' },
              { icon: MessageSquare, title: 'Custom Message Cards', desc: 'Handwritten calligraphy cards with your personal message' },
              { icon: CreditCard, title: 'Corporate Solutions', desc: 'Bulk orders with custom branding for business gifting' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-[#D4AF37]" size={22} />
                </div>
                <div>
                  <h3 className="text-[#F5F0E8] font-medium mb-1">{item.title}</h3>
                  <p className="text-[#F5F0E8]/60 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1526081347589-7fa6e18db7aa?w=400" alt="Gift Box" className="rounded-lg shadow-2xl transform translate-y-8" />
            <img src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400" alt="Luxury Chocolates" className="rounded-lg shadow-2xl" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ReviewsSection = () => (
  <section className="py-20 bg-[#1a1210]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="text-[#D4AF37] text-sm tracking-[0.3em]">TESTIMONIALS</span>
        <h2 className="text-4xl sm:text-5xl font-serif text-[#F5F0E8] mt-4">What Our Clients Say</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviews.map(review => (
          <div key={review.id} className="bg-gradient-to-b from-[#2d1f1a] to-[#1a1210] p-6 rounded-lg border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#1a1210] font-serif text-lg">
                {review.avatar}
              </div>
              <div>
                <h4 className="text-[#F5F0E8] font-medium">{review.name}</h4>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={12} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[#F5F0E8]/70 text-sm leading-relaxed mb-4">"{review.text}"</p>
            <p className="text-xs text-[#D4AF37]/60">{review.date}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-4 bg-[#2d1f1a] px-8 py-4 rounded-full">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />
            ))}
          </div>
          <span className="text-[#F5F0E8]">4.9/5 from 2,847 reviews</span>
        </div>
      </div>
    </div>
  </section>
);

const CartSidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { cart, removeFromCart, updateQuantity, toggleGiftWrap, setMessage, total } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-[#1a1210] border-l border-[#D4AF37]/20 overflow-auto">
        <div className="sticky top-0 bg-[#1a1210] border-b border-[#D4AF37]/20 p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-serif text-[#F5F0E8]">{showCheckout ? 'Checkout' : 'Your Cart'}</h2>
          <button onClick={onClose} className="text-[#F5F0E8]/60 hover:text-[#F5F0E8]">
            <X size={24} />
          </button>
        </div>

        {!showCheckout ? (
          <>
            {cart.length === 0 ? (
              <div className="p-12 text-center">
                <ShoppingCart size={64} className="text-[#D4AF37]/30 mx-auto mb-6" />
                <p className="text-[#F5F0E8]/60 mb-4">Your cart is empty</p>
                <button onClick={onClose} className="text-[#D4AF37] hover:underline">
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="p-6 space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="bg-[#2d1f1a] rounded-lg p-4 border border-[#D4AF37]/10">
                      <div className="flex gap-4">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h3 className="text-[#F5F0E8] font-medium">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-[#F5F0E8]/40 hover:text-red-400">
                              <X size={18} />
                            </button>
                          </div>
                          <p className="text-[#D4AF37]">${item.price}</p>

                          <div className="flex items-center gap-3 mt-3">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-[#1a1210] rounded flex items-center justify-center text-[#F5F0E8] hover:bg-[#D4AF37] hover:text-[#1a1210]">
                              <Minus size={14} />
                            </button>
                            <span className="text-[#F5F0E8] w-8 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-[#1a1210] rounded flex items-center justify-center text-[#F5F0E8] hover:bg-[#D4AF37] hover:text-[#1a1210]">
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Gift Options */}
                      <div className="mt-4 pt-4 border-t border-[#D4AF37]/10 space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <div className={`w-5 h-5 rounded border ${item.giftWrap ? 'bg-[#D4AF37] border-[#D4AF37]' : 'border-[#D4AF37]/40'} flex items-center justify-center`}
                            onClick={() => toggleGiftWrap(item.id)}>
                            {item.giftWrap && <Check size={12} className="text-[#1a1210]" />}
                          </div>
                          <Gift size={16} className="text-[#D4AF37]" />
                          <span className="text-sm text-[#F5F0E8]/70">Add Gift Wrap (+$5)</span>
                        </label>

                        {item.giftWrap && (
                          <div className="pl-8">
                            <textarea
                              placeholder="Add a personal message..."
                              value={item.message || ''}
                              onChange={(e) => setMessage(item.id, e.target.value)}
                              className="w-full bg-[#1a1210] border border-[#D4AF37]/20 rounded p-3 text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
                              rows={2}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code */}
                <div className="px-6 pb-6">
                  <div className="flex gap-2">
                    <input type="text" placeholder="Promo code" className="flex-1 bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
                    <button className="bg-[#2d1f1a] border border-[#D4AF37] text-[#D4AF37] px-6 rounded hover:bg-[#D4AF37] hover:text-[#1a1210] transition-colors">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="sticky bottom-0 bg-[#1a1210] border-t border-[#D4AF37]/20 p-6">
                  <div className="flex justify-between text-[#F5F0E8] mb-4">
                    <span>Subtotal</span>
                    <span className="font-serif text-xl text-[#D4AF37]">${total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-[#D4AF37] text-[#1a1210] py-4 font-medium tracking-wider hover:bg-[#F5F0E8] transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock size={18} />
                    SECURE CHECKOUT
                  </button>
                  <p className="text-center text-xs text-[#F5F0E8]/40 mt-3">
                    Free shipping on orders over $75
                  </p>
                </div>
              </>
            )}
          </>
        ) : (
          <CheckoutForm onBack={() => setShowCheckout(false)} />
        )}
      </div>
    </div>
  );
};

const CheckoutForm = ({ onBack }: { onBack: () => void }) => {
  const { total } = useCart();
  const [step, setStep] = useState(1);

  return (
    <div className="p-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= s ? 'bg-[#D4AF37] text-[#1a1210]' : 'bg-[#2d1f1a] text-[#F5F0E8]/40'}`}>
              {s}
            </div>
            {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-[#D4AF37]' : 'bg-[#2d1f1a]'}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-serif text-[#F5F0E8] mb-4">Shipping Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
            <input type="text" placeholder="Last Name" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          </div>
          <input type="email" placeholder="Email Address" className="w-full bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          <input type="text" placeholder="Address" className="w-full bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          <div className="grid grid-cols-3 gap-4">
            <input type="text" placeholder="City" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
            <input type="text" placeholder="State" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
            <input type="text" placeholder="ZIP" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          </div>
          <button onClick={() => setStep(2)} className="w-full bg-[#D4AF37] text-[#1a1210] py-4 font-medium tracking-wider hover:bg-[#F5F0E8] transition-colors mt-4">
            CONTINUE TO PAYMENT
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-serif text-[#F5F0E8] mb-4">Payment Details</h3>
          <div className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded p-4 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <Lock size={18} className="text-[#D4AF37]" />
              <span className="text-sm text-[#F5F0E8]/70">Secure 256-bit SSL Encryption</span>
            </div>
            <div className="flex gap-2 mb-4">
              {['VISA', 'MC', 'AMEX', 'DISCOVER'].map(card => (
                <div key={card} className="bg-[#1a1210] px-3 py-2 rounded text-xs text-[#F5F0E8]/60">{card}</div>
              ))}
            </div>
          </div>
          <input type="text" placeholder="Card Number" className="w-full bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="MM/YY" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
            <input type="text" placeholder="CVV" className="bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          </div>
          <input type="text" placeholder="Name on Card" className="w-full bg-[#2d1f1a] border border-[#D4AF37]/20 rounded px-4 py-3 text-[#F5F0E8] placeholder-[#F5F0E8]/30 focus:border-[#D4AF37] focus:outline-none" />
          <div className="flex gap-4 mt-4">
            <button onClick={() => setStep(1)} className="flex-1 border border-[#D4AF37] text-[#D4AF37] py-4 font-medium tracking-wider hover:bg-[#D4AF37]/10 transition-colors">
              BACK
            </button>
            <button onClick={() => setStep(3)} className="flex-1 bg-[#D4AF37] text-[#1a1210] py-4 font-medium tracking-wider hover:bg-[#F5F0E8] transition-colors">
              REVIEW ORDER
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <h3 className="text-lg font-serif text-[#F5F0E8] mb-4">Order Summary</h3>
          <div className="bg-[#2d1f1a] rounded-lg p-4 border border-[#D4AF37]/10">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#F5F0E8]/70">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#F5F0E8]/70">
                <span>Shipping</span>
                <span>{total >= 75 ? 'FREE' : '$8.99'}</span>
              </div>
              <div className="flex justify-between text-[#F5F0E8]/70">
                <span>Tax</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-[#D4AF37]/20 pt-3 flex justify-between text-[#F5F0E8]">
                <span className="font-medium">Total</span>
                <span className="text-xl font-serif text-[#D4AF37]">
                  ${(total + (total >= 75 ? 0 : 8.99) + total * 0.08).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setStep(2)} className="flex-1 border border-[#D4AF37] text-[#D4AF37] py-4 font-medium tracking-wider hover:bg-[#D4AF37]/10 transition-colors">
              BACK
            </button>
            <button className="flex-1 bg-[#D4AF37] text-[#1a1210] py-4 font-medium tracking-wider hover:bg-[#F5F0E8] transition-colors flex items-center justify-center gap-2">
              <CreditCard size={18} />
              PLACE ORDER
            </button>
          </div>
        </div>
      )}

      <button onClick={onBack} className="w-full text-center text-[#D4AF37]/60 hover:text-[#D4AF37] mt-6 text-sm">
        ← Return to Cart
      </button>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-[#0f0a09] border-t border-[#D4AF37]/20 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-2xl font-serif tracking-[0.2em] text-[#D4AF37] mb-4">LUXE</h3>
          <p className="text-sm text-[#F5F0E8]/60 leading-relaxed">
            Crafting moments of pure chocolate indulgence since 1987.
          </p>
        </div>
        <div>
          <h4 className="text-sm tracking-wider text-[#F5F0E8] mb-4">SHOP</h4>
          <ul className="space-y-2">
            {['All Collections', 'Dark Chocolate', 'Milk Chocolate', 'Truffles', 'Gift Boxes'].map(item => (
              <li key={item}><a href="#" className="text-sm text-[#F5F0E8]/60 hover:text-[#D4AF37] transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm tracking-wider text-[#F5F0E8] mb-4">COMPANY</h4>
          <ul className="space-y-2">
            {['Our Story', 'Sustainability', 'Careers', 'Press', 'Contact'].map(item => (
              <li key={item}><a href="#" className="text-sm text-[#F5F0E8]/60 hover:text-[#D4AF37] transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm tracking-wider text-[#F5F0E8] mb-4">SUPPORT</h4>
          <ul className="space-y-2">
            {['FAQs', 'Shipping', 'Returns', 'Track Order', 'Corporate Gifts'].map(item => (
              <li key={item}><a href="#" className="text-sm text-[#F5F0E8]/60 hover:text-[#D4AF37] transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#D4AF37]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#F5F0E8]/40">© 2026 LUXE Chocolatier. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Lock size={14} className="text-[#D4AF37]" />
          <span className="text-xs text-[#F5F0E8]/40">Secure Payments</span>
          <div className="flex gap-2">
            {['VISA', 'MC', 'AMEX', 'PAYPAL'].map(card => (
              <span key={card} className="text-xs text-[#F5F0E8]/30 bg-[#1a1210] px-2 py-1 rounded">{card}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// Main App
function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#1a1210] text-[#F5F0E8]">
        <Header openCart={() => setCartOpen(true)} />
        <main className="pt-20">
          <Hero />
          <SeasonalPromo />
          <ProductSection />
          <GiftSection />
          <ReviewsSection />
        </main>
        <Footer />
        <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  );
}

export default App;
