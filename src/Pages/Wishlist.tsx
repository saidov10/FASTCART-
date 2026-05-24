import React, { useState, useEffect } from 'react'
import WishlistCard from '../components/ui/WishlistCard'
import ForYou from '../components/ForYou'

interface Product {
  id?: string | number
  _id?: string | number
  name: string
  price: number
  oldPrice?: number
  image: string
  discount?: number
}

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([])

  // Загружаем товары из localStorage при монтировании компонента
  useEffect(() => {
    const savedWishlist = localStorage.getItem('greenshop_wishlist')
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist))
      } catch (e) {
        console.error("Error parsing wishlist items from localStorage", e)
      }
    }
  }, [])

  // Удаление отдельной карточки из localStorage и стейта
  const handleRemoveItem = (id: string | number) => {
    const updatedWishlist = wishlistItems.filter(item => (item.id !== id && item._id !== id))
    setWishlistItems(updatedWishlist)
    localStorage.setItem('greenshop_wishlist', JSON.stringify(updatedWishlist))
    
    // Кастомное событие, чтобы шапка/кол-во в navbar тоже обновлялись в реальном времени
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  // Перенос всех товаров в корзину
  const handleMoveAllToBag = () => {
    if (wishlistItems.length === 0) return

    // Достаем текущую корзину
    const savedCart = localStorage.getItem('greenshop_cart')
    let currentCart: Product[] = savedCart ? JSON.parse(savedCart) : []

    // Объединяем корзину и избранное (исключая дубликаты)
    wishlistItems.forEach(wishItem => {
      const wishId = wishItem.id || wishItem._id
      const exists = currentCart.some(cartItem => (cartItem.id === wishId || cartItem._id === wishId))
      if (!exists) {
        currentCart.push(wishItem)
      }
    })

    // Сохраняем обновленную корзину, очищаем избранное
    localStorage.setItem('greenshop_cart', JSON.stringify(currentCart))
    localStorage.setItem('greenshop_wishlist', JSON.stringify([]))
    setWishlistItems([])

    // Триггерим обновления по всему приложению
    window.dispatchEvent(new Event('cartUpdated'))
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  return (
    <>
    <div className="w-full bg-white dark:bg-zinc-950 py-10 md:py-20 transition-colors duration-200 font-sans min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Шапка Списка Желаний */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-black dark:text-white text-xl md:text-2xl font-normal">
            Wishlist ({wishlistItems.length})
          </h2>
          <button
            onClick={handleMoveAllToBag}
            disabled={wishlistItems.length === 0}
            className="border border-neutral-300 dark:border-neutral-800 text-black dark:text-white text-sm md:text-base font-medium px-6 py-3 rounded-[4px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            Move All To Bag
          </button>
        </div>

        {/* Сетка товаров */}
        {wishlistItems.length === 0 ? (
          <div className="w-full text-center py-20 text-neutral-400 dark:text-neutral-500 text-sm">
            Your wishlist is empty.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[30px] gap-y-10">
            {wishlistItems.map((product) => (
              <WishlistCard
                key={product.id || product._id}
                product={product}
                onRemove={handleRemoveItem}
                onAddToCart={(prod) => {
                  // Логика добавления одного товара в корзину
                  const savedCart = localStorage.getItem('greenshop_cart')
                  let currentCart: Product[] = savedCart ? JSON.parse(savedCart) : []
                  const prodId = prod.id || prod._id
                  if (!currentCart.some(item => item.id === prodId || item._id === prodId)) {
                    currentCart.push(prod)
                    localStorage.setItem('greenshop_cart', JSON.stringify(currentCart))
                    window.dispatchEvent(new Event('cartUpdated'))
                  }
                }}
              />
            ))}
          </div>
        )}

      </div>
    </div>
    <ForYou />
    </>
  )
}