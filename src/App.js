import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Store, Phone, MapPin, Clock, Menu, X, Plus, Minus, Trash2, Package, CheckCircle } from 'lucide-react';

// Mock data - Replace with Firebase in production
const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Taza Milk', price: 56, unit: '1L', category: 'Dairy', image: '🥛', stock: 20 },
  { id: 2, name: 'Amul Butter', price: 55, unit: '100g', category: 'Dairy', image: '🧈', stock: 15 },
  { id: 3, name: 'Brown Bread', price: 40, unit: '400g', category: 'Bakery', image: '🍞', stock: 10 },
  { id: 4, name: 'Fresh Eggs', price: 84, unit: '12pc', category: 'Dairy', image: '🥚', stock: 25 },
  { id: 5, name: 'Atta (Chakki)', price: 420, unit: '10kg', category: 'Groceries', image: '🌾', stock: 8 },
  { id: 6, name: 'Arhar Dal', price: 150, unit: '1kg', category: 'Groceries', image: '🫘', stock: 12 },
  { id: 7, name: 'Basmati Rice', price: 180, unit: '1kg', category: 'Groceries', image: '🍚', stock: 18 },
  { id: 8, name: 'Fortune Oil', price: 215, unit: '1L', category: 'Groceries', image: '🛢️', stock: 10 },
];

const STORE_INFO = {
  name: "Apni dukan",
  phone: "+91 98765 43210",
  address: "Shop 12, Main Market, Sector 15",
  timings: "7:00 AM - 10:00 PM",
  deliveryRadius: "2 km",
  minOrder: 100,
  deliveryCharge: 20,
  isOpen: true
};

export default function LocalStoreWebsite() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'cod'
  });
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ email: '', password: '', role: 'customer' });
  const [showLogin, setShowLogin] = useState(false);
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    unit: '',
    category: 'Dairy',
    image: '',
    stock: ''
  });

  const categories = ['All', ...new Set(SAMPLE_PRODUCTS.map(p => p.category))];

  const filteredProducts = SAMPLE_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const finalTotal = cartTotal >= STORE_INFO.minOrder ? cartTotal + STORE_INFO.deliveryCharge : 0;

  const handlePlaceOrder = () => {
    if (checkoutData.name && checkoutData.phone && checkoutData.address) {
      setOrderPlaced(true);
      setCart([]);
      setTimeout(() => {
        setCurrentPage('home');
        setOrderPlaced(false);
        setCheckoutData({ name: '', phone: '', address: '', payment: 'cod' });
      }, 3000);
    }
  };
// handle Logout

const handleLogout = () => {
    console.log("User logged out");
  };


  // Header Component
  const Header = () => (
    <header className="bg-green-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Store size={28} />
            <div>
              <h1 className="font-bold text-lg">{STORE_INFO.name}</h1>
              <p className="text-xs opacity-90">{STORE_INFO.isOpen ? '🟢 Open Now' : '🔴 Closed'}</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6">
            <button onClick={() => setCurrentPage('home')} className="hover:text-green-200">Home</button>
            <button onClick={() => setCurrentPage('products')} className="hover:text-green-200">Products</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-green-200">Contact</button>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm">Welcome, {userRole === 'owner' ? 'Owner' : 'Customer'}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Logout  
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700"
              >
                Login
              </button>
            )}
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 hover:bg-green-700 rounded-lg"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden mt-4 pb-2 flex flex-col gap-2">
            <button onClick={() => { setCurrentPage('home'); setMenuOpen(false); }} className="text-left py-2">Home</button>
            <button onClick={() => { setCurrentPage('products'); setMenuOpen(false); }} className="text-left py-2">Products</button>
            <button onClick={() => { setCurrentPage('contact'); setMenuOpen(false); }} className="text-left py-2">Contact</button>
          </nav>
        )}
      </div>
    </header>
  );

  // Home Page
  const HomePage = () => (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-8 mb-8">
        <h2 className="text-3xl font-bold mb-2">Fresh. Fast. Convenient.</h2>
        <p className="text-lg mb-4">Order groceries online, delivered in 30 minutes!</p>
        <button
          onClick={() => setCurrentPage('products')}
          className="bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-green-50"
        >
          Start Shopping
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <Clock className="text-green-600 mb-2" size={32} />
          <h3 className="font-bold mb-1">Quick Delivery</h3>
          <p className="text-sm text-gray-600">30-45 minutes delivery within {STORE_INFO.deliveryRadius}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <Package className="text-green-600 mb-2" size={32} />
          <h3 className="font-bold mb-1">Fresh Products</h3>
          <p className="text-sm text-gray-600">Daily fresh dairy, fruits & vegetables</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <CheckCircle className="text-green-600 mb-2" size={32} />
          <h3 className="font-bold mb-1">Easy Payment</h3>
          <p className="text-sm text-gray-600">COD & UPI both accepted</p>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Shop by Category</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.filter(c => c !== 'All').map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setCurrentPage('products'); }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <p className="text-3xl mb-2">
                {cat === 'Dairy' ? '🥛' : cat === 'Bakery' ? '🍞' : '🛒'}
              </p>
              <p className="font-semibold">{cat}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Products Page
  const ProductsPage = () => (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 border rounded-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gray-100 h-32 flex items-center justify-center text-5xl">
              {product.image}
            </div>
            <div className="p-4">
              <h3 className="font-bold mb-1">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{product.unit}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-green-600">₹{product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add'}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">{product.stock} in stock</p>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No products found
        </div>
      )}
    </div>
  );

  // Cart Page
  const CartPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-md mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-4 border-b last:border-b-0">
                <div className="text-3xl">{item.image}</div>
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.unit}</p>
                  <p className="text-green-600 font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="bg-gray-200 p-1 rounded"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="bg-gray-200 p-1 rounded"
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 ml-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                <div className="font-bold">₹{item.price * item.quantity}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>₹{STORE_INFO.deliveryCharge}</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t pt-2">
                <span>Total</span>
                <span className="text-green-600">₹{finalTotal}</span>
              </div>
            </div>

            {cartTotal < STORE_INFO.minOrder && (
              <p className="text-sm text-orange-600 mb-4">
                Add ₹{STORE_INFO.minOrder - cartTotal} more for minimum order
              </p>
            )}

            <button
              onClick={() => setCurrentPage('checkout')}
              disabled={cartTotal < STORE_INFO.minOrder}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-bold disabled:bg-gray-300"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );

  // Checkout Page
  const CheckoutPage = () => {
    if (orderPlaced) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <CheckCircle size={80} className="text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-4">Your order will be delivered in 30-45 minutes</p>
          <p className="text-sm text-gray-500">Order ID: #{Math.floor(Math.random() * 10000)}</p>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Checkout</h2>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name *</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                value={checkoutData.name}
                onChange={(e) => setCheckoutData({...checkoutData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number *</label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                className="w-full px-4 py-2 border rounded-lg"
                value={checkoutData.phone}
                onChange={(e) => setCheckoutData({...checkoutData, phone: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Delivery Address *</label>
              <textarea
                rows={3}
                className="w-full px-4 py-2 border rounded-lg"
                value={checkoutData.address}
                onChange={(e) => setCheckoutData({...checkoutData, address: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Payment Method</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={checkoutData.payment === 'cod'}
                    onChange={(e) => setCheckoutData({...checkoutData, payment: e.target.value})}
                  />
                  <span>Cash on Delivery</span>
                </label>
                <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={checkoutData.payment === 'upi'}
                    onChange={(e) => setCheckoutData({...checkoutData, payment: e.target.value})}
                  />
                  <span>UPI Payment</span>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="font-bold mb-2">Order Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>{cartCount} items</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>₹{STORE_INFO.deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t pt-2">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={!checkoutData.name || !checkoutData.phone || !checkoutData.address}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 disabled:bg-gray-300"
          >
            Place Order
          </button>
        </div>
      </div>
    );
  };

  // Contact Page
  const ContactPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-bold text-lg mb-4">Store Information</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="text-green-600 mt-1" size={20} />
              <div>
                <p className="font-medium">Address</p>
                <p className="text-sm text-gray-600">{STORE_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="text-green-600 mt-1" size={20} />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-sm text-gray-600">{STORE_INFO.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="text-green-600 mt-1" size={20} />
              <div>
                <p className="font-medium">Timings</p>
                <p className="text-sm text-gray-600">{STORE_INFO.timings}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="block w-full bg-green-600 text-white text-center py-3 rounded-lg font-medium hover:bg-green-700"
            >
              📞 Call Now
            </a>
            <a
              href={`https://wa.me/${STORE_INFO.phone.replace(/\s/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-500 text-white text-center py-3 rounded-lg font-medium hover:bg-green-600"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-bold text-lg mb-4">Delivery Information</h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Delivery Radius</span>
              <span className="font-medium">{STORE_INFO.deliveryRadius}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Delivery Time</span>
              <span className="font-medium">30-45 mins</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Minimum Order</span>
              <span className="font-medium">₹{STORE_INFO.minOrder}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Delivery Charge</span>
              <span className="font-medium">₹{STORE_INFO.deliveryCharge}</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Free Delivery</strong> on first order above ₹500! Use code: <strong>FIRST50</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'cart' && <CartPage />}
      {currentPage === 'checkout' && <CheckoutPage />}
      {currentPage === 'contact' && <ContactPage />}

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 {STORE_INFO.name}. All rights reserved.</p>
          <p className="text-sm text-gray-400">Fresh groceries delivered to your doorstep</p>
        </div>
      </footer>
    </div>
  );
}
