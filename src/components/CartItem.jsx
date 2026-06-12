import React from 'react';
import { Link } from 'react-router-dom';
import { Trash, Plus, Minus } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useShop();
  const { product, quantity } = item;

  return (
    <div className="cart-item">
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="cart-item-img"
        />
      </Link>

      {/* Product Details */}
      <div className="cart-item-info">
        <Link to={`/product/${product.id}`}>
          <h4 className="cart-item-title">{product.name}</h4>
        </Link>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
          {product.category}
        </span>
        <span className="cart-item-price">${product.price}</span>
      </div>

      {/* Quantity Controls & Remove */}
      <div className="cart-item-controls">
        <div className="qty-selector" style={{ height: '36px' }}>
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="qty-btn"
            style={{ width: '32px' }}
            aria-label="Decrease quantity"
          >
            <Minus size={12} />
          </button>
          <span className="qty-input" style={{ width: '30px', fontSize: '0.9rem' }}>
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="qty-btn"
            style={{ width: '32px' }}
            aria-label="Increase quantity"
          >
            <Plus size={12} />
          </button>
        </div>

        {/* Subtotal */}
        <span style={{ fontWeight: 700, fontSize: '1.05rem', minWidth: '60px', textAlign: 'right' }}>
          ${product.price * quantity}
        </span>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(product.id)}
          className="cart-item-remove"
          title="Remove Item"
          aria-label="Remove item"
        >
          <Trash size={18} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
