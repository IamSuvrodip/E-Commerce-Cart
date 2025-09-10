import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Plus, Minus, Package } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const ProductCard = ({ product, onCardClick, isCompactView, showDiscountedPrice }) => {
  const [quantity, setQuantity] = useState(product.quantity);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuElement = useRef(null);
  const buttonElement = useRef(null);

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  const handleIncrease = (e) => {
    e.stopPropagation();
    setQuantity(prev => prev + 1);
  };

  const handleDecrease = (e) => {
    e.stopPropagation();
    setQuantity(prev => Math.max(1, prev - 1));
  };
  
  const currentPrice = hasDiscount ? product.discountPrice : product.price;
  const totalPrice = currentPrice * quantity;

  const toggleMenu = (e) => {
    e.stopPropagation();
    setMenuVisible(!menuVisible);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuElement.current &&
        !menuElement.current.contains(event.target) &&
        buttonElement.current &&
        !buttonElement.current.contains(event.target)
      ) {
        setMenuVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const containerClasses = isCompactView
    ? `bg-[#181D31] text-white p-4 rounded-xl shadow-lg border border-gray-700 w-full cursor-pointer transition-all duration-300 transform hover:shadow-cyan-500/50 hover:shadow-2xl relative`
    : `bg-[#181D31] text-white p-4 rounded-xl shadow-lg border border-gray-700 w-full cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-cyan-500/50 hover:shadow-2xl relative`;

  return (
    <div
      className={containerClasses}
      onClick={() => onCardClick(product)}
    >
      {/* Header section */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <img src={product.image} alt={product.name} className="w-8 h-8 rounded-lg object-cover" />
          <h2 className="text-sm font-semibold">{window.innerWidth <= 640 ? product.name.slice(0, 5) : product.name}</h2>
        </div>
        <div className="relative">
          <button
            ref={buttonElement}
            onClick={toggleMenu}
            className="p-1 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="More options"
          >
            <MoreHorizontal size={16} />
          </button>
          {menuVisible && (
            <div
              ref={menuElement}
              className="absolute right-0 top-full mt-2 w-40 rounded-md bg-slate-900 shadow-lg ring-1 ring-white/10 focus:outline-none z-50"
              role="menu"
              aria-orientation="vertical"
            >
              <div className="py-1">
                <div className="w-full flex items-center justify-between px-4 py-2 text-sm text-slate-200">
                  <span className="flex items-center gap-2">
                    <Package size={16} />
                    Stock
                  </span>
                  <span>{product.stock}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Price and Quantity display */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center my-3 gap-2 sm:gap-0">
        <div className="flex flex-col">
          {hasDiscount && (
            <span className="text-xs line-through text-red-400">Original: ₹{formatPrice(product.price)}</span>
          )}
          <span className={`text-xl font-bold ${hasDiscount ? 'text-green-400' : 'text-white'}`}>
            {hasDiscount ? `Discount: ₹${formatPrice(product.discountPrice)}` : `Price: ₹${formatPrice(product.price)}`}
          </span>
          <span className="text-xs text-gray-400 mt-1">Total Price: ₹{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleDecrease} className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition">
            <Minus size={16} />
          </button>
          <span className="text-sm">{quantity}</span>
          <button onClick={handleIncrease} className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition">
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;