import React, { useState, useRef, useEffect } from 'react'
import { ShoppingCart, Trash2 } from 'lucide-react'

interface Product {
  id?: string | number
  _id?: string | number
  productName?: string 
  name: string
  price: number
  discountPrice?: number
  hasDiscount?: boolean
  image: string
}

interface WishlistCardProps {
  product: Product
  onRemove: (id: string | number) => void
  onAddToCart?: (product: Product) => void
}

export default function WishlistCard({ product, onRemove, onAddToCart }: WishlistCardProps) {
  const productId = product.id || product._id || ''
  
  const [isInCart, setIsInCart] = useState<boolean>(false)

  const checkCart = () => {
    const savedCart = localStorage.getItem('cartItems')
    const currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    setIsInCart(currentCart.some(item => item.id === productId))
  }

  useEffect(() => {
    checkCart()
    window.addEventListener('cartUpdated', checkCart)
    return () => window.removeEventListener('cartUpdated', checkCart)
  }, [productId])

  const hasDiscount = product.hasDiscount || (!!product.discountPrice && product.discountPrice < product.price)
  const displayPrice = product.discountPrice && hasDiscount ? product.discountPrice : product.price
  const oldPrice = hasDiscount && product.discountPrice ? product.price : undefined
  
  const discountPercent = hasDiscount && oldPrice
    ? Math.round(((oldPrice - displayPrice) / oldPrice) * 100)
    : 0

  const BASE_URL = import.meta.env.VITE_API_URL || ''
  const imageUrl = product.image?.startsWith('http')
    ? product.image
    : `${BASE_URL}/images/${product.image}`

  const [startX, setStartX] = useState<number>(0)
  const [currentX, setCurrentX] = useState<number>(0)
  const [isSwiping, setIsSwiping] = useState<boolean>(false)
  
  const cardRef = useRef<HTMLDivElement>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX)
    setIsSwiping(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping) return
    const moveX = e.touches[0].clientX - startX
    if (moveX < 0 && moveX > -80) {
      setCurrentX(moveX)
    }
  }

  const handleTouchEnd = () => {
    setIsSwiping(false)
    if (currentX < -40) {
      setCurrentX(-70) 
    } else {
      setCurrentX(0)
    }
  }

  const handleAddToCartLocal = (e: React.MouseEvent) => {
    e.preventDefault()
    
    if (onAddToCart) {
      onAddToCart(product)
    }

    const savedCart = localStorage.getItem('cartItems')
    let currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    const existingItem = currentCart.find(item => item.id === productId)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      currentCart.push({
        id: productId,
        name: product.productName || product.name,
        price: product.price,
        discountPrice: hasDiscount ? product.discountPrice : undefined,
        image: imageUrl,
        quantity: 1
      })
    }

    localStorage.setItem('cartItems', JSON.stringify(currentCart))
    setIsInCart(true)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  return (
    <div className="relative overflow-hidden rounded-[4px] w-full bg-white dark:bg-zinc-950 select-none group font-sans text-left transition-colors duration-200">
      
      <div className="absolute inset-y-0 right-0 w-[70px] bg-[#DB4444] flex items-center justify-center md:hidden z-0">
        <button 
          onClick={() => onRemove(productId)}
          className="text-white w-full h-full flex items-center justify-center active:scale-95 transition-transform"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div
        ref={cardRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ transform: `translateX(${currentX}px)` }}
        className="w-full bg-white dark:bg-zinc-950 transition-transform duration-200 ease-out md:!transform-none z-10 relative"
      >
        <div className="relative w-full aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-[4px] flex items-center justify-center overflow-hidden p-4">
          
          {hasDiscount && (
            <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs font-normal px-3 py-1 rounded-[4px] z-10">
              -{discountPercent}%
            </div>
          )}

          <button
            onClick={(e) => {
              e.preventDefault()
              onRemove(productId)
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-800 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-colors shadow-sm z-10"
          >
            <Trash2 size={16} />
          </button>

          <img
            src={imageUrl}
            alt={product.productName || product.name}
            className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal transform group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
            }}
          />

          <button
            onClick={handleAddToCartLocal}
            className={`absolute bottom-0 left-0 w-full py-2.5 text-xs font-medium flex items-center justify-center gap-2 text-center transition-all duration-200 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 max-md:opacity-100 max-md:translate-y-0
              ${isInCart 
                ? 'bg-[#DB4444] text-white dark:bg-[#DB4444] dark:text-white' 
                : 'bg-black text-white dark:bg-white dark:text-black'
              }`}
          >
            <ShoppingCart size={16} />
            {isInCart ? 'Added To Cart' : 'Add To Cart'}
          </button>
        </div>

        <div className="pt-4 flex flex-col gap-1.5 bg-white dark:bg-zinc-950 transition-colors">
          <h3 className="font-bold text-base text-black dark:text-gray-100 truncate">
            {product.productName || product.name}
          </h3>

          <div className="flex items-center gap-3 font-medium text-base">
            <span className="text-[#DB4444]">
              ${displayPrice}
            </span>
            {oldPrice && (
              <span className="text-gray-400 dark:text-neutral-500 line-through">
                ${oldPrice}
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}