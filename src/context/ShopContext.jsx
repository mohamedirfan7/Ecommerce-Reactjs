import React, { createContext, useState, useEffect, useContext } from 'react';
import { products } from '../utils/sampleData';

const ShopContext = createContext();

const MOCK_USERS_KEY = 'aura_mock_users';
const ACTIVE_USER_KEY = 'aura_active_user';

export const ShopProvider = ({ children }) => {
  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Recently Viewed state
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('aura_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  // Auth state
  const [user, setUser] = useState(() => {
    const savedLocal = localStorage.getItem(ACTIVE_USER_KEY);
    const savedSession = sessionStorage.getItem(ACTIVE_USER_KEY);
    const saved = savedLocal || savedSession;
    return saved ? JSON.parse(saved) : null;
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('aura_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Toasts state
  const [toasts, setToasts] = useState([]);

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aura_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  }, [orders]);

  // Dynamic Toast utility
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const newQty = newCart[existingItemIndex].quantity + quantity;
        if (newQty > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'error');
          return prevCart;
        }
        newCart[existingItemIndex].quantity = newQty;
        addToast(`Updated ${product.name} quantity in cart!`, 'success');
        return newCart;
      } else {
        if (quantity > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'error');
          return prevCart;
        }
        addToast(`Added ${product.name} to cart!`, 'success');
        return [...prevCart, { product, quantity }];
      }
    });
  };

  const removeFromCart = (productId) => {
    const item = cart.find((i) => i.product.id === productId);
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    if (item) {
      addToast(`Removed ${item.product.name} from cart.`, 'info');
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const item = cart.find((i) => i.product.id === productId);
    if (item && quantity > item.product.stock) {
      addToast(`Only ${item.product.stock} items available in stock.`, 'error');
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isFav = prevWishlist.some((item) => item.id === product.id);
      if (isFav) {
        addToast(`Removed ${product.name} from wishlist.`, 'info');
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        addToast(`Added ${product.name} to wishlist!`, 'success');
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Recently Viewed operations
  const addToRecentlyViewed = (product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  // Coupons
  const applyCoupon = (code) => {
    const normalizedCode = code.toUpperCase().trim();
    if (normalizedCode === 'SAVE10') {
      setAppliedCoupon({ code: 'SAVE10', discountRate: 0.1, message: '10% discount applied!' });
      addToast('Coupon SAVE10 applied!', 'success');
      return { success: true, message: 'Coupon applied successfully!' };
    } else if (normalizedCode === 'AURA20') {
      setAppliedCoupon({ code: 'AURA20', discountRate: 0.2, message: '20% discount applied!' });
      addToast('Coupon AURA20 applied!', 'success');
      return { success: true, message: 'Coupon applied successfully!' };
    } else if (normalizedCode === 'FREESHIP') {
      setAppliedCoupon({ code: 'FREESHIP', discountRate: 0.0, freeShipping: true, message: 'Free shipping applied!' });
      addToast('Free Shipping Coupon applied!', 'success');
      return { success: true, message: 'Free shipping coupon applied!' };
    } else {
      addToast('Invalid coupon code.', 'error');
      return { success: false, message: 'Invalid coupon code.' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed.', 'info');
  };

  // Cart Calculations
  const getSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.freeShipping) return 0;
    return getSubtotal() * appliedCoupon.discountRate;
  };

  const getShippingCost = () => {
    const sub = getSubtotal();
    if (sub === 0) return 0;
    if (appliedCoupon && appliedCoupon.freeShipping) return 0;
    return sub > 200 ? 0 : 15; // Free shipping over $200
  };

  const getTax = () => {
    return (getSubtotal() - getDiscount()) * 0.1; // 10% tax rate
  };

  const getTotal = () => {
    const sub = getSubtotal();
    const disc = getDiscount();
    const ship = getShippingCost();
    const tx = getTax();
    return sub - disc + ship + tx;
  };

  // Auth Operations
  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
    if (users.some((u) => u.email === email)) {
      addToast('User with this email already exists.', 'error');
      return false;
    }
    const newUser = { name, email, password, address: '', phone: '' };
    users.push(newUser);
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
    sessionStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
    addToast(`Welcome to Aura, ${name}!`, 'success');
    return true;
  };

  const login = (email, password, rememberMe = false) => {
    const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
    // Seed default admin/user user if database is empty
    if (users.length === 0) {
      const defaultUser = { name: 'Alex Aura', email: 'alex@aura.com', password: 'password123', address: '123 Fashion Blvd, NY', phone: '+1 234 567 890' };
      users.push(defaultUser);
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
    }

    const matchedUser = users.find((u) => u.email === email && u.password === password);
    if (!matchedUser) {
      addToast('Invalid email or password.', 'error');
      return false;
    }

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(ACTIVE_USER_KEY, JSON.stringify(matchedUser));
    setUser(matchedUser);
    addToast(`Welcome back, ${matchedUser.name}!`, 'success');
    return true;
  };

  const logout = () => {
    localStorage.removeItem(ACTIVE_USER_KEY);
    sessionStorage.removeItem(ACTIVE_USER_KEY);
    setUser(null);
    addToast('Logged out successfully.', 'info');
  };

  const updateProfile = (updatedDetails) => {
    if (!user) return false;
    const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
    const updatedUsers = users.map((u) => (u.email === user.email ? { ...u, ...updatedDetails } : u));
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(updatedUsers));

    const updatedUser = { ...user, ...updatedDetails };
    // Update active user in whichever storage they were stored in
    if (localStorage.getItem(ACTIVE_USER_KEY)) {
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updatedUser));
    } else {
      sessionStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updatedUser));
    }
    setUser(updatedUser);
    addToast('Profile updated successfully!', 'success');
    return true;
  };

  // Orders
  const placeOrder = (shippingDetails, paymentDetails) => {
    const newOrder = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal: getSubtotal(),
      discount: getDiscount(),
      shipping: getShippingCost(),
      tax: getTax(),
      total: getTotal(),
      status: 'Processing',
      shippingDetails,
      paymentDetails: {
        cardName: paymentDetails.cardName,
        cardNumber: '**** **** **** ' + paymentDetails.cardNumber.slice(-4)
      }
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    addToast('Order placed successfully!', 'success');
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        user,
        orders,
        appliedCoupon,
        toasts,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        addToRecentlyViewed,
        applyCoupon,
        removeCoupon,
        getSubtotal,
        getDiscount,
        getShippingCost,
        getTax,
        getTotal,
        login,
        register,
        logout,
        updateProfile,
        placeOrder,
        addToast,
        removeToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
