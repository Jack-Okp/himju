import React, { useState, createContext, useContext } from 'react';
import { ShoppingCart, Heart, Search, ArrowLeft, Plus, Minus, Package, Truck, CheckCircle, User, Home, Menu, Star, Filter } from 'lucide-react';

// =============================================================================
// DATA LAYER
// =============================================================================
const mockProducts = [
  {
    id: 1,
    name: 'Moroccan Black Soap',
    category: 'cosmetics',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
    description: 'The Moroccan black soap is made from natural rich ingredients that help to radiate the skin, soften pores and make the skin glow',
    featured: true,
    new: true
  },
  {
    id: 2,
    name: 'Rose Water',
    category: 'cosmetics',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=300&h=300&fit=crop',
    description: 'Pure rose water for natural skin hydration and refreshing',
    featured: true,
    new: true
  },
  {
    id: 3,
    name: 'Lime Water Plant',
    category: 'food',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
    description: 'Fresh lime water plant for natural refreshment',
    featured: false,
    new: false
  },
  {
    id: 4,
    name: 'Red Rose Plant',
    category: 'household',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=300&fit=crop',
    description: 'Beautiful red rose plant for your garden',
    featured: false,
    new: false
  },
  {
    id: 5,
    name: 'Blue Tomatoes',
    category: 'food',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop',
    description: 'Exotic blue tomatoes - rare and delicious',
    featured: true,
    new: false
  },
  {
    id: 6,
    name: 'Organic Honey',
    category: 'food',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&h=300&fit=crop',
    description: 'Pure organic honey from local beekeepers',
    featured: true,
    new: true
  },
  {
    id: 7,
    name: 'Johnsons Baby Bath 300ml',
    category: 'cosmetics',
    price: 3.89,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop',
    description: 'Gentle baby bath for delicate skin',
    featured: false,
    new: true
  },
  {
    id: 8,
    name: 'Rubber Bands 300pcs Black',
    category: 'household',
    price: 1.29,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=300&fit=crop',
    description: 'Pack of 300 black rubber bands for ponytails',
    featured: false,
    new: true
  },
  {
    id: 9,
    name: 'Jamaican Black Castor Oil 118ml',
    category: 'cosmetics',
    price: 7.49,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop',
    description: 'Original pure Jamaican black castor oil for hair and skin',
    featured: true,
    new: true
  }
];

const categories = [
  { id: 'all', name: 'All', icon: '🛍️' },
  { id: 'new', name: 'New Listed', icon: '🆕' },
  { id: 'cosmetics', name: 'Cosmetics', icon: '💄' },
  { id: 'food', name: 'Food', icon: '🍯' },
  { id: 'household', name: 'Household', icon: '🏠' },
  { id: 'top', name: 'Top Items', icon: '⭐' },
  { id: 'favorites', name: 'Favourites', icon: '❤️' }
];

// =============================================================================
// CONTEXT & STATE MANAGEMENT
// =============================================================================
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const [trackingOrder, setTrackingOrder] = useState(null);

  const value = {
    // State
    currentPage, setCurrentPage,
    selectedProduct, setSelectedProduct,
    cart, setCart,
    orders, setOrders,
    selectedCategory, setSelectedCategory,
    searchQuery, setSearchQuery,
    favorites, setFavorites,
    trackingOrder, setTrackingOrder,
    
    // Data
    products: mockProducts,
    categories
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

// =============================================================================
// CUSTOM HOOKS
// =============================================================================
const useCart = () => {
  const { cart, setCart } = useAppContext();

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId));
    } else {
      setCart(prev => 
        prev.map(item => 
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  return {
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    getCartItemCount,
    clearCart
  };
};

const useFavorites = () => {
  const { favorites, setFavorites } = useAppContext();

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const isFavorite = (productId) => {
    return favorites.has(productId);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
};

const useProducts = () => {
  const { products, selectedCategory, searchQuery, favorites } = useAppContext();

  const getFilteredProducts = () => {
    let filtered = products;

    if (selectedCategory === 'new') {
      filtered = filtered.filter(product => product.new);
    } else if (selectedCategory === 'top') {
      filtered = filtered.filter(product => product.featured);
    } else if (selectedCategory === 'favorites') {
      filtered = filtered.filter(product => favorites.has(product.id));
    } else if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return {
    products,
    filteredProducts: getFilteredProducts()
  };
};

const useOrders = () => {
  const { orders, setOrders, setTrackingOrder } = useAppContext();
  const { getCartTotal, clearCart } = useCart();

  const createOrder = (customerInfo, items) => {
    const newOrder = {
      id: `ORD${Date.now()}`,
      items: [...items],
      customerInfo,
      total: getCartTotal(),
      status: 'packaging',
      date: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    setOrders(prev => [...prev, newOrder]);
    clearCart();
    return newOrder;
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  return {
    orders,
    createOrder,
    getOrderById
  };
};

// =============================================================================
// UI COMPONENTS
// =============================================================================
const Header = ({ title, showBack = false, showCart = true }) => {
  const { setCurrentPage } = useAppContext();
  const { getCartItemCount } = useCart();

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center">
        {showBack && (
          <button 
            onClick={() => setCurrentPage('home')} 
            className="mr-3 p-1"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
        )}
        <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
      </div>
      <div className="flex items-center space-x-3">
        {showCart && (
          <button 
            onClick={() => setCurrentPage('cart')}
            className="relative p-2"
          >
            <ShoppingCart size={24} className="text-gray-700" />
            {getCartItemCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getCartItemCount()}
              </span>
            )}
          </button>
        )}
        <button className="p-2">
          <User size={24} className="text-gray-700" />
        </button>
      </div>
    </div>
  );
};

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useAppContext();

  return (
    <div className="p-4 bg-gray-50">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="What Are You Buying Today?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
    </div>
  );
};

const CategoryFilter = () => {
  const { categories, selectedCategory, setSelectedCategory } = useAppContext();

  return (
    <div className="p-4">
      <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { setSelectedProduct, setCurrentPage } = useAppContext();
  const { toggleFavorite, isFavorite } = useFavorites();

  const handleProductSelect = () => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-32 object-cover"
        />
        <button 
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-sm"
        >
          <Heart 
            size={16} 
            className={isFavorite(product.id) ? 'text-red-500 fill-current' : 'text-gray-400'}
          />
        </button>
        {product.outOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-xs font-medium">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-medium text-gray-800 text-sm mb-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2 capitalize">{product.category}</p>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-800">€{product.price.toFixed(2)}</span>
          <button 
            onClick={handleProductSelect}
            disabled={product.outOfStock}
            className={`p-1 rounded ${
              product.outOfStock 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = ({ products, title }) => {
  return (
    <div className="px-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <button className="text-orange-500 text-sm font-medium">View All →</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {products.map(product => (
          // ...existing code...
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
};

const BottomNavigation = () => {
  const { currentPage, setCurrentPage } = useAppContext();
  const { getCartItemCount } = useCart();

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'categories', icon: Menu, label: 'Categories' },
    { id: 'cart', icon: ShoppingCart, label: 'Cart', badge: getCartItemCount() },
    { id: 'orders', icon: Package, label: 'Orders' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
      <div className="flex justify-around">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button 
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center relative ${
                currentPage === item.id ? 'text-orange-500' : 'text-gray-400'
              }`}
            >
              <Icon size={24} />
              {item.badge > 0 && (
                <span className="absolute -top-1 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================================
// PAGE COMPONENTS
// =============================================================================
const HomePage = () => {
  const { selectedCategory, categories } = useAppContext();
  const { filteredProducts } = useProducts();

  const sectionTitle = selectedCategory === 'all' 
    ? 'New Listed' 
    : categories.find(c => c.id === selectedCategory)?.name || 'Products';

  return (
    <div className="pb-20">
      <Header title="Tokio Express" showBack={false} />
      <SearchBar />
      <CategoryFilter />
      <ProductGrid 
        products={filteredProducts.slice(0, 6)} 
        title={sectionTitle}
      />
      <BottomNavigation />
    </div>
  );
};

const ProductPage = () => {
  const { selectedProduct } = useAppContext();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { setCurrentPage } = useAppContext();
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    // Could add toast notification here
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity);
    setCurrentPage('checkout');
  };

  return (
    <div className="pb-20">
      <Header title={selectedProduct.name} showBack={true} />
      
      <div className="p-4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
          <img 
            src={selectedProduct.image} 
            alt={selectedProduct.name}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-semibold text-gray-800">{selectedProduct.name}</h1>
              <button 
                onClick={() => toggleFavorite(selectedProduct.id)}
                className="p-2"
              >
                <Heart 
                  size={24} 
                  className={isFavorite(selectedProduct.id) ? 'text-red-500 fill-current' : 'text-gray-400'}
                />
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>
                <span className="text-lg font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-600">Total Price</span>
          <span className="text-xl font-semibold text-gray-800">
            €{(selectedProduct.price * quantity).toFixed(2)}
          </span>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-gray-100 text-gray-800 py-3 rounded-lg font-medium"
          >
            Add to Cart
          </button>
          <button 
            onClick={handleBuyNow}
            className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-medium"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

const CartPage = () => {
  const { setCurrentPage } = useAppContext();
  const { cart, updateCartQuantity, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pb-20">
        <Header title="Your Cart" showBack={true} />
        <div className="p-4">
          <div className="text-center py-12">
            <ShoppingCart size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Your cart is empty</p>
            <button 
              onClick={() => setCurrentPage('home')}
              className="bg-orange-500 text-white px-6 py-2 rounded-lg"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <Header title="Your Cart" showBack={true} />
      
      <div className="p-4">
        {cart.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4">
            <div className="flex items-center space-x-4">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500 capitalize">{item.category}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <button 
                onClick={() => updateCartQuantity(item.id, 0)}
                className="text-orange-500 text-sm"
              >
                Remove
              </button>
              <span className="font-semibold text-gray-800">
                €{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
        
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold">Total: €{getCartTotal().toFixed(2)}</span>
            <button 
              onClick={() => setCurrentPage('checkout')}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-medium"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CategoriesPage = () => {
  const { categories, setSelectedCategory, setCurrentPage } = useAppContext();

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage('home');
  };

  return (
    <div className="pb-20">
      <Header title="Categories" showBack={true} />
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {categories.map(category => (
            <button 
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 aspect-square"
            >
              <span className="text-4xl mb-2">{category.icon}</span>
              <span className="font-medium text-gray-700">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

const CheckoutPage = () => {
  const { getCartTotal, cart } = useCart();
  const { createOrder } = useOrders();
  const { setCurrentPage, setTrackingOrder } = useAppContext();
  const [customerInfo, setCustomerInfo] = useState({ name: '', address: '', phone: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    if (!customerInfo.name || !customerInfo.address || !customerInfo.phone) {
      alert('Please fill in all fields');
      return;
    }
    const newOrder = createOrder(customerInfo, cart);
    setTrackingOrder(newOrder);
    setCurrentPage('orderTracking');
  };

  return (
    <div className="pb-20">
      <Header title="Checkout" showBack={true} />
      <div className="p-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4">
          <h3 className="font-semibold mb-2">Shipping Information</h3>
          <input name="name" value={customerInfo.name} onChange={handleInputChange} placeholder="Full Name" className="w-full p-2 border rounded mb-2" />
          <input name="address" value={customerInfo.address} onChange={handleInputChange} placeholder="Address" className="w-full p-2 border rounded mb-2" />
          <input name="phone" value={customerInfo.phone} onChange={handleInputChange} placeholder="Phone Number" className="w-full p-2 border rounded" />
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold mb-2">Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between text-sm mb-1">
              <span>{item.name} x {item.quantity}</span>
              <span>€{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t my-2"></div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>€{getCartTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button 
          onClick={handlePlaceOrder}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

const OrdersPage = () => {
  const { orders } = useOrders();
  const { setCurrentPage, setTrackingOrder } = useAppContext();

  const viewOrderDetails = (order) => {
    setTrackingOrder(order);
    setCurrentPage('orderTracking');
  };

  return (
    <div className="pb-20">
      <Header title="My Orders" showBack={true} />
      <div className="p-4">
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">You have no orders yet.</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{order.id}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <span className="text-sm font-medium capitalize bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{order.status}</span>
              </div>
              <div className="border-t my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">{order.items.length} items</span>
                <span className="font-semibold">€{order.total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => viewOrderDetails(order)}
                className="w-full mt-3 bg-gray-100 text-gray-800 py-2 rounded-lg font-medium text-sm"
              >
                Track Order
              </button>
            </div>
          ))
        )}
      </div>
      <BottomNavigation />
    </div>
  );
};

const OrderTrackingPage = () => {
  const { trackingOrder } = useAppContext();

  if (!trackingOrder) {
    return (
      <div>
        <Header title="Track Order" showBack={true} />
        <p className="p-4 text-center">No order selected for tracking.</p>
      </div>
    );
  }

  const trackingSteps = [
    { status: 'packaging', label: 'Packaging', icon: Package },
    { status: 'shipping', label: 'Shipping', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: CheckCircle },
  ];
  
  const currentStepIndex = trackingSteps.findIndex(step => step.status === trackingOrder.status);

  return (
    <div>
      <Header title={`Order ${trackingOrder.id}`} showBack={true} />
      <div className="p-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4">
          <p className="mb-2"><strong>Estimated Delivery:</strong> {new Date(trackingOrder.estimatedDelivery).toLocaleDateString()}</p>
          <div className="flex justify-between items-center">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= currentStepIndex;
              return (
                <div key={step.status} className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isActive ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    <Icon size={24} />
                  </div>
                  <span className={`mt-2 text-sm ${isActive ? 'font-semibold' : ''}`}>{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold mb-2">Items</h3>
          {trackingOrder.items.map(item => (
            <div key={item.id} className="flex justify-between text-sm mb-1">
              <span>{item.name} x {item.quantity}</span>
              <span>€{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// MAIN APP
// =============================================================================
const TokioExpressApp = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

const AppContent = () => {
  const { currentPage } = useAppContext();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'product':
        return <ProductPage />;
      case 'cart':
        return <CartPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'orders':
        return <OrdersPage />;
      case 'orderTracking':
        return <OrderTrackingPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}
    </div>
  );
};

export default TokioExpressApp;
