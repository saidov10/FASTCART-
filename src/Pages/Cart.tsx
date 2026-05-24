import React, { useState, useEffect } from 'react';
import { X, Trash2, RotateCw, ChevronUp, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);

  const checkCart = () => {
    const savedCart = localStorage.getItem('cartItems');
    setCartItems(savedCart ? JSON.parse(savedCart) : []);
  };

  useEffect(() => {
    checkCart();
    window.addEventListener('cartUpdated', checkCart);
    return () => window.removeEventListener('cartUpdated', checkCart);
  }, []);

  const updateQuantity = (id: string | number, newQuantity: number) => {
    if (newQuantity <= 0) return;
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeFromCart = (id: string | number) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const clearCart = () => {
    localStorage.setItem('cartItems', JSON.stringify([]));
    setCartItems([]);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const activePrice = item.discountPrice && item.discountPrice < item.price ? item.discountPrice : item.price;
    return acc + activePrice * item.quantity;
  }, 0);

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const handleQtyChange = (id: string | number, currentQty: number, delta: number) => {
    const newQty = currentQty + delta;
    updateQuantity(id, newQty);
  };

  const navigate = useNavigate();

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-10 transition-colors duration-200 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        <nav className="text-sm text-black/50 dark:text-white/50 mb-16 max-md:mb-8 text-left">
          <span>Home</span> / <span className="text-black dark:text-white">Cart</span>
        </nav>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-medium mb-4">Your Cart is empty</h2>
            <p className="text-gray-400">Add some products to see them here.</p>
          </div>
        ) : (
          <>
            {/* ================= DESKTOP VERSION ================= */}
            <div className="hidden md:block w-full mb-6">
              <div className="grid grid-cols-[2.5fr_1fr_1fr_1fr] bg-white dark:bg-zinc-900 shadow-sm border border-neutral-100 dark:border-zinc-800 rounded-[4px] py-6 px-10 font-normal text-base mb-10 text-left">
                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div className="text-right">Subtotal</div>
              </div>

              <div className="flex flex-col gap-10">
                {cartItems.map((item) => {
                  const currentPrice = item.discountPrice || item.price;
                  return (
                    <div 
                      key={item.id} 
                      className="grid grid-cols-[2.5fr_1fr_1fr_1fr] items-center bg-white dark:bg-zinc-900 shadow-sm border border-neutral-100 dark:border-zinc-800 rounded-[4px] py-6 px-10 group text-left"
                    >
                      <div className="flex items-center gap-5 relative">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="absolute -top-2 -left-2 bg-[#DB4444] text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={12} />
                        </button>
                        <div className="w-14 h-14 flex items-center justify-center p-1 bg-neutral-50 dark:bg-zinc-800 rounded">
                          <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                        </div>
                        <span className="font-normal text-base truncate max-w-[200px]">{item.name}</span>
                      </div>

                      <div className="text-base font-normal">${currentPrice}</div>

                      <div className="relative w-[72px] h-11 border border-black/40 dark:border-white/40 rounded-[4px] flex items-center justify-between px-3">
                        <span className="text-base font-normal">{String(item.quantity).padStart(2, '0')}</span>
                        <div className="flex flex-col justify-between h-full py-1">
                          <button onClick={() => handleQtyChange(item.id, item.quantity, 1)} className="hover:text-[#DB4444]">
                            <ChevronUp size={14} />
                          </button>
                          <button onClick={() => handleQtyChange(item.id, item.quantity, -1)} className="hover:text-[#DB4444]">
                            <ChevronDown size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="text-base font-normal text-right">${currentPrice * item.quantity}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ================= MOBILE VERSION ================= */}
            <div className="block md:hidden flex flex-col gap-4 mb-6">
              {cartItems.map((item) => {
                const currentPrice = item.discountPrice || item.price;
                return (
                  <div 
                    key={item.id} 
                    className="relative w-full bg-white dark:bg-zinc-900 shadow-md border border-neutral-100 dark:border-zinc-800 rounded-[4px] p-6 flex flex-col gap-3 text-left"
                  >
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="absolute bottom-6 right-6 text-[#DB4444]"
                    >
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-red-500/20">
                        <X size={14} />
                      </span>
                    </button>

                    <div className="flex items-center justify-between">
                      <div className="w-16 h-16 flex items-center justify-center p-2 bg-neutral-50 dark:bg-zinc-800 rounded">
                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      
                      <div className="relative w-[72px] h-11 border border-black/40 dark:border-white/40 rounded-[4px] flex items-center justify-between px-3">
                        <span className="text-base font-normal">{String(item.quantity).padStart(2, '0')}</span>
                        <div className="flex flex-col justify-between h-full py-1">
                          <button onClick={() => handleQtyChange(item.id, item.quantity, 1)}>
                            <ChevronUp size={14} />
                          </button>
                          <button onClick={() => handleQtyChange(item.id, item.quantity, -1)}>
                            <ChevronDown size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-normal text-base truncate max-w-[80%]">{item.name}</h3>
                      <p className="font-normal text-base text-black/60 dark:text-white/60">${currentPrice}</p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-neutral-100 dark:border-zinc-800 font-bold text-base mt-1">
                      <span>Subtotal:</span>
                      <span>${currentPrice * item.quantity}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center mt-6 mb-20 max-md:mb-10">
              <button onClick={() => navigate('/')} className="border border-black/50 dark:border-white/30 text-black dark:text-white px-12 py-4 rounded-[4px] font-medium text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors max-md:px-4 max-md:py-3">
                Return To Shop
              </button>
              
              <div className="flex items-center gap-4">
                <button className="md:hidden text-black dark:text-white p-2 border border-neutral-200 dark:border-zinc-800 rounded-[4px]">
                  <RotateCw size={20} />
                </button>
                <button 
                  onClick={clearCart}
                  className="border border-black/50 dark:border-white/30 text-black dark:text-white px-12 py-4 rounded-[4px] font-medium text-sm hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-colors max-md:p-2 max-md:border-red-500/30 max-md:text-[#DB4444]"
                >
                  <span className="hidden md:inline">Remove all</span>
                  <Trash2 size={20} className="md:hidden" />
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="flex gap-4 w-full md:w-auto max-md:flex-col">
                <input 
                  type="text" 
                  placeholder="Coupon Code" 
                  className="border border-black dark:border-zinc-700 dark:bg-zinc-900 rounded-[4px] px-6 py-4 text-base w-full md:w-[300px] outline-none"
                />
                <button className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-sm hover:bg-[#c33d3d] transition-colors w-full md:w-auto">
                  Apply
                </button>
              </div>

              <div className="border-[1.5px] border-black dark:border-white/40 rounded-[4px] p-8 w-full md:w-[470px] text-left">
                <h3 className="text-xl font-medium mb-6">Cart Total</h3>
                
                <div className="flex justify-between pb-4 border-b border-black/40 dark:border-white/20 text-base">
                  <span>Subtotal:</span>
                  <span>${subtotal}</span>
                </div>
                
                <div className="flex justify-between py-4 border-b border-black/40 dark:border-white/20 text-base">
                  <span>Shipping:</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
                
                <div className="flex justify-between pt-4 pb-6 text-base font-medium">
                  <span>Total:</span>
                  <span className="font-bold">${total}</span>
                </div>

                <div className="text-center">
                  <button onClick={() => navigate('/checkout')}className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-sm hover:bg-[#c33d3d] transition-colors w-full mx-auto">
                    Procees to checkout
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}