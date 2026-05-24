import React, { useEffect, useState } from 'react';

interface CartItem {
  id: string | number;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  quantity: number;
}

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'cod'>('cod');
  const [saveInfo, setSaveInfo] = useState(true);

  // Состояния для полей формы
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    streetAddress: '',
    apartment: '',
    townCity: '',
    phoneNumber: '',
    emailAddress: '',
  });

  // Загрузка актуальной корзины
  const loadCart = () => {
    const savedCart = localStorage.getItem('cartItems');
    setCartItems(savedCart ? JSON.parse(savedCart) : []);
  };

  useEffect(() => {
    loadCart();
    window.addEventListener('cartUpdated', loadCart);
    return () => window.removeEventListener('cartUpdated', loadCart);
  }, []);

  // Расчет стоимости
  const subtotal = cartItems.reduce((acc, item) => {
    const activePrice = item.discountPrice && item.discountPrice < item.price ? item.discountPrice : item.price;
    return acc + activePrice * item.quantity;
  }, 0);

  const shipping = 'Free';
  const total = subtotal;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Логика отправки заказа на бэкенд
    console.log('Order Data:', {
      billingDetails: formData,
      items: cartItems,
      paymentMethod,
      total,
      saveInfo,
    });
    alert('Order placed successfully!');
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-10 transition-colors duration-200 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Хлебные крошки */}
        <nav className="text-sm text-black/50 dark:text-white/50 mb-16 max-md:mb-8 text-left">
          <span>Product</span> / <span>View Cart</span> / <span className="text-black dark:text-white">CheckOut</span>
        </nav>

        <h1 className="text-[36px] font-medium tracking-wide mb-12 text-left max-md:text-2xl max-md:mb-6">
          Billing Details
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row justify-between items-start gap-12 xl:gap-[100px]">
          
          {/* ================= ЛЕВАЯ ЧАСТЬ: ФОРМА БИЛЛИНГА ================= */}
          <div className="w-full lg:max-w-[610px] flex flex-col gap-8 text-left">
            
            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">First Name<span className="text-[#DB4444]">*</span></label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Street Address<span className="text-[#DB4444]">*</span></label>
              <input
                type="text"
                name="streetAddress"
                required
                value={formData.streetAddress}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Apartment, floor, etc. (optional)</label>
              <input
                type="text"
                name="apartment"
                value={formData.apartment}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Town/City<span className="text-[#DB4444]">*</span></label>
              <input
                type="text"
                name="townCity"
                required
                value={formData.townCity}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Phone Number<span className="text-[#DB4444]">*</span></label>
              <input
                type="tel"
                name="phoneNumber"
                required
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black/40 dark:text-white/40 text-base">Email Address<span className="text-[#DB4444]">*</span></label>
              <input
                type="email"
                name="emailAddress"
                required
                value={formData.emailAddress}
                onChange={handleInputChange}
                className="w-full bg-[#F5F5F5] dark:bg-zinc-900 border border-transparent focus:border-black/20 dark:focus:border-white/20 rounded-[4px] px-4 py-4 text-base outline-none transition-colors"
              />
            </div>

            {/* Чекбокс сохранения информации */}
            <label className="flex items-center gap-4 mt-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="accent-[#DB4444] w-6 h-6 rounded-[4px] cursor-pointer"
              />
              <span className="text-base font-normal text-black dark:text-white">
                Save this information for faster check-out next time
              </span>
            </label>
          </div>

          {/* ================= ПРАВАЯ ЧАСТЬ: ИТОГИ ЗАКАЗА ================= */}
          <div className="w-full lg:max-w-[527px] flex flex-col gap-8 mt-10 lg:mt-0">
            
            {/* Список товаров в чекауте */}
            <div className="flex flex-col gap-8">
              {cartItems.map((item) => {
                const currentPrice = item.discountPrice || item.price;
                return (
                  <div key={item.id} className="flex items-center justify-between text-base">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 flex items-center justify-center p-1 bg-neutral-50 dark:bg-zinc-900 rounded">
                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <span className="font-normal truncate max-w-[180px] md:max-w-[240px]">
                        {item.name} {item.quantity > 1 && `(x${item.quantity})`}
                      </span>
                    </div>
                    <span className="font-normal">${currentPrice * item.quantity}</span>
                  </div>
                );
              })}
              
              {cartItems.length === 0 && (
                <p className="text-left text-gray-400">No items inside your cart.</p>
              )}
            </div>

            {/* Расчет финальной стоимости */}
            <div className="flex flex-col gap-4 border-b border-black/40 dark:border-white/20 pb-4 text-left">
              <div className="flex justify-between text-base font-normal">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              <div className="w-full h-[1px] bg-black/40 dark:bg-white/10" />
              <div className="flex justify-between text-base font-normal">
                <span>Shipping:</span>
                <span>{shipping}</span>
              </div>
            </div>

            <div className="flex justify-between text-base font-medium text-left">
              <span>Total:</span>
              <span className="font-bold">${total}</span>
            </div>

            {/* Выбор метода оплаты */}
            <div className="flex flex-col gap-4 text-left mt-2">
              {/* Банковская карта */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-4 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="accent-black dark:accent-white w-6 h-6 cursor-pointer"
                  />
                  <span className="text-base font-normal">Bank</span>
                </label>
                {/* Логотипы платежных систем */}
                <div className="flex items-center gap-2 opacity-80 dark:invert-0 dark:brightness-100">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-3 object-contain" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg" alt="Mastercard" className="h-5 object-contain" />
                </div>
              </div>

              {/* Наложенный платеж (Наличные) */}
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-black dark:accent-white w-6 h-6 cursor-pointer"
                />
                <span className="text-base font-normal">Cash on delivery</span>
              </label>
            </div>

            {/* Купонная система */}
            <div className="flex flex-col sm:flex-row gap-4 w-full mt-2">
              <input
                type="text"
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="border border-black dark:border-zinc-700 dark:bg-zinc-900 rounded-[4px] px-6 py-4 text-base w-full sm:max-w-[300px] outline-none"
              />
              <button
                type="button"
                className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-sm hover:bg-[#c33d3d] transition-colors w-full sm:w-auto"
              >
                Apply
              </button>
            </div>

            {/* Кнопка отправки заказа */}
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-base hover:bg-[#c33d3d] transition-colors w-full sm:max-w-[210px] text-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Place Order
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}