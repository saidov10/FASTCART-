import React, { useState, useEffect } from 'react'
import { Heart, Eye, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { ProductItem } from '../../reducer/ProductSlice'

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  const targetId = product.id;
  const navigate = useNavigate();
  
  const [isInWishlist, setIsInWishlist] = useState<boolean>(false)
  const [isInCart, setIsInCart] = useState<boolean>(false)

  const checkWishlist = () => {
    const savedWishlist = localStorage.getItem('greenshop_wishlist')
    const currentWishlist: any[] = savedWishlist ? JSON.parse(savedWishlist) : []
    setIsInWishlist(currentWishlist.some(item => (item.id === targetId || item._id === targetId)))
  }

  const checkCart = () => {
    const savedCart = localStorage.getItem('cartItems')
    const currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    setIsInCart(currentCart.some(item => item.id === targetId))
  }

  useEffect(() => {
    checkWishlist()
    checkCart()

    window.addEventListener('wishlistUpdated', checkWishlist)
    window.addEventListener('cartUpdated', checkCart)
    
    return () => {
      window.removeEventListener('wishlistUpdated', checkWishlist)
      window.removeEventListener('cartUpdated', checkCart)
    }
  }, [targetId])

  const discountPercent = product.hasDiscount 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const BASE_URL = import.meta.env.VITE_API_URL 
  const imageUrl = product.image.startsWith('http')
    ? product.image
    : `${BASE_URL}/images/${product.image}`;

  // Клик по самой карточке переводит на страницу деталей
  const handleCardClick = () => {
    navigate(`/product/${targetId}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleWishlistItem = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation() // Остановка всплытия, чтобы не активировать переход на Detail
    const savedWishlist = localStorage.getItem('greenshop_wishlist')
    let currentWishlist: any[] = savedWishlist ? JSON.parse(savedWishlist) : []
    const itemIndex = currentWishlist.findIndex(item => (item.id === targetId || item._id === targetId))

    if (itemIndex > -1) {
      currentWishlist.splice(itemIndex, 1)
    } else {
      currentWishlist.push(product)
    }

    localStorage.setItem('greenshop_wishlist', JSON.stringify(currentWishlist))
    setIsInWishlist(itemIndex === -1)
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation() // Остановка всплытия, чтобы не активировать переход на Detail
    const savedCart = localStorage.getItem('cartItems')
    let currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    const existingItem = currentCart.find(item => item.id === targetId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      currentCart.push({
        id: targetId,
        name: product.productName,
        price: product.price,
        discountPrice: product.hasDiscount ? product.discountPrice : undefined,
        image: imageUrl,
        quantity: 1
      })
    }

    localStorage.setItem('cartItems', JSON.stringify(currentCart))
    setIsInCart(true)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  return (
    <div 
      onClick={handleCardClick}
      className="w-full flex flex-col bg-white dark:bg-zinc-950 select-none group font-sans text-left transition-colors duration-200 cursor-pointer"
    >
      <div className="relative w-full aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-[4px] flex items-center justify-center overflow-hidden p-4">
        
        {product.hasDiscount && (
          <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs font-normal px-3 py-1 rounded-[4px] z-10">
            -{discountPercent}%
          </div>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button 
            onClick={toggleWishlistItem} 
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm bg-white dark:bg-zinc-800 
              ${isInWishlist 
                ? 'text-white bg-[#DB4444] ' 
                : 'text-black dark:text-white hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444]'
              }`}
          >
            <Heart size={16} fill={isInWishlist ? "red" : "none"} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); handleCardClick(); }}
            className="w-8 h-8 rounded-full bg-white dark:bg-zinc-800 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-colors shadow-sm"
          >
            <Eye size={16} />
          </button>
        </div>

        <img 
          src={imageUrl} 
          alt={product.productName} 
          className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-normal transform group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
          }}
        />

        <button 
          onClick={handleAddToCart}
          className={`absolute bottom-0 left-0 w-full py-2.5 text-xs font-medium text-center transition-all duration-200 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 max-md:opacity-100 max-md:translate-y-0
            ${isInCart 
              ? 'bg-[#DB4444] text-white dark:bg-[#DB4444] dark:text-white' 
              : 'bg-black text-white dark:bg-white dark:text-black'
            }`}
        >
          {isInCart ? 'Added To Cart' : 'Add To Cart'}
        </button>
      </div>

      <div className="pt-4 flex flex-col gap-1.5">
        <h3 className="font-bold text-base text-black dark:text-gray-100 truncate group-hover:text-[#DB4444] transition-colors">
          {product.productName}
        </h3>

        <div className="flex items-center gap-3 font-medium text-base">
          <span className="text-[#DB4444]">
            ${product.hasDiscount ? product.discountPrice : product.price}
          </span>
          {product.hasDiscount && (
            <span className="text-gray-400 dark:text-neutral-500 line-through">
              ${product.price}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center text-[#FFAD33]">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                fill={i < product.rating ? "#FFAD33" : "none"} 
                className={i < product.rating ? "text-[#FFAD33]" : "text-gray-300 dark:text-neutral-700"}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-gray-400 dark:text-neutral-500 pt-0.5">
            ({product.quantity})
          </span>
        </div>
      </div>
    </div>
  )
}