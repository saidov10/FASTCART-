import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, Star, Plus, Minus, Truck, RefreshCw } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { getProducts } from '../reducer/ProductSlice' // Импортируем твой Thunk
import type { ProductItem } from '../reducer/ProductSlice'

export default function Detail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<any>()

  // Достаем продукты, статус загрузки и ошибку из твоего ProductSlice
  const { products, loading } = useSelector((state: any) => state.products)

  const numericId = Number(id)
  const product = products.find((item: ProductItem) => item.id === numericId)

  // Стейты кастомизации
  const [activeImage, setActiveImage] = useState<string>('')
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [quantity, setQuantity] = useState<number>(1)

  // Стейты синхронизации с localStorage
  const [isInWishlist, setIsInWishlist] = useState<boolean>(false)
  const [isInCart, setIsInCart] = useState<boolean>(false)

  const BASE_URL = import.meta.env.VITE_API_URL || ''

  // Решение Проблемы 1: Если пользователь обновил страницу и массив пустой — делаем перезапрос данных
  useEffect(() => {
    if (products.length === 0 && !loading) {
      dispatch(getProducts())
    }
  }, [dispatch, products.length, loading])

  // Задаем дефолтную картинку и первый доступный размер
  useEffect(() => {
    if (product) {
      if (product.image) {
        setActiveImage(product.image.startsWith('http') ? product.image : `${BASE_URL}/images/${product.image}`)
      }
      
      // Автоматически выбираем первый доступный размер
      if (product.size) {
        const availableSizes = product.size.split(',').map((s: string) => s.trim())
        if (availableSizes.length > 0) {
          setSelectedSize(availableSizes[0])
        }
      }
    }
  }, [product, BASE_URL])

  // Синхронизация localStorage
  const checkStatus = () => {
    if (!id) return
    const savedWishlist = localStorage.getItem('greenshop_wishlist')
    const currentWishlist: any[] = savedWishlist ? JSON.parse(savedWishlist) : []
    setIsInWishlist(currentWishlist.some(item => item.id === numericId))

    const savedCart = localStorage.getItem('cartItems')
    const currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    setIsInCart(currentCart.some(item => item.id === numericId))
  }

  useEffect(() => {
    checkStatus()
    window.addEventListener('cartUpdated', checkStatus)
    window.addEventListener('wishlistUpdated', checkStatus)
    return () => {
      window.removeEventListener('cartUpdated', checkStatus)
      window.removeEventListener('wishlistUpdated', checkStatus)
    }
  }, [id, numericId, products])

  // Ждём загрузку, чтобы страница не падала при F5
  if (loading && products.length === 0) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center bg-white dark:bg-zinc-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#DB4444]"></div>
      </div>
    )
  }

  // Если загрузка прошла, но продукта реально нет в базе
  if (!product && !loading) {
    return (
      <div className="w-full text-center py-20 bg-white dark:bg-zinc-950 text-black dark:text-white">
        <h2 className="text-2xl font-bold mb-2">Продукт не найден</h2>
        <p className="text-sm opacity-60 mb-6">Искомый ID: {id}</p>
        <button onClick={() => navigate('/')} className="bg-[#DB4444] text-white px-6 py-2 rounded text-sm font-medium">
          Вернуться на главную
        </button>
      </div>
    )
  }

  // На всякий случай прерываем рендер, если product временно undefined
  if (!product) return null

  const getFullImageUrl = (imgName: string) => {
    if (!imgName) return 'https://via.placeholder.com/450'
    return imgName.startsWith('http') ? imgName : `${BASE_URL}/images/${imgName}`
  }

  const mainImageUrl = getFullImageUrl(product.image)

  // Собираем массив галереи
  const galleryImages = product.images && product.images.length > 0 
    ? product.images.map(img => getFullImageUrl(img))
    : [mainImageUrl]

  // Парсим доступные размеры из бэка (например: "S,M,L,XL" -> ["S", "M", "L", "XL"])
  const availableSizes = product.size 
    ? product.size.split(',').map((s: string) => s.trim().toUpperCase())
    : []

  // Полный список размеров для построения сетки по макету Exclusive
  const allPossibleSizes = ['XS', 'S', 'M', 'L', 'XL']

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'dec' && quantity > 1) setQuantity(quantity - 1)
    if (type === 'inc') setQuantity(quantity + 1)
  }

  const toggleWishlist = () => {
    const savedWishlist = localStorage.getItem('greenshop_wishlist')
    let currentWishlist: any[] = savedWishlist ? JSON.parse(savedWishlist) : []
    const itemIndex = currentWishlist.findIndex(item => item.id === numericId)

    if (itemIndex > -1) {
      currentWishlist.splice(itemIndex, 1)
    } else {
      currentWishlist.push(product)
    }

    localStorage.setItem('greenshop_wishlist', JSON.stringify(currentWishlist))
    setIsInWishlist(itemIndex === -1)
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  const handleBuyNow = () => {
    const savedCart = localStorage.getItem('cartItems')
    let currentCart: any[] = savedCart ? JSON.parse(savedCart) : []
    const existingItem = currentCart.find(item => item.id === numericId)

    const finalPrice = product.hasDiscount ? product.discountPrice : product.price

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      currentCart.push({
        id: product.id,
        name: product.productName,
        price: finalPrice,
        image: mainImageUrl,
        quantity: quantity,
        size: selectedSize
      })
    }

    localStorage.setItem('cartItems', JSON.stringify(currentCart))
    window.dispatchEvent(new Event('cartUpdated'))
    setIsInCart(true)
    navigate('/cart')
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-10 transition-colors duration-200 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Хлебные крошки */}
        <nav className="text-sm text-black/50 dark:text-white/50 mb-20 max-md:mb-6 text-left">
          <span>Home</span> / <span>{product.categoryName || 'Catalog'}</span> / <span className="text-black dark:text-white font-medium">{product.productName}</span>
        </nav>

        {/* Контентная сетка */}
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-[70px] items-start">
          
          {/* ГАЛЕРЕЯ */}
          <div className="w-full lg:flex-1 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex flex-row md:flex-col gap-4 w-full md:w-[170px] max-md:justify-start overflow-x-auto pb-2 md:pb-0">
              {galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-[121px] md:w-full aspect-[121/114] bg-[#F5F5F5] dark:bg-zinc-900 rounded-[4px] flex items-center justify-center p-3 cursor-pointer transition-all border-2 shrink-0
                    ${activeImage === img ? 'border-[#DB4444]' : 'border-transparent'}`}
                >
                  <img src={img} alt={`thumb-${idx}`} className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal" />
                </div>
              ))}
            </div>

            <div className="flex-1 aspect-[500/600] max-md:aspect-square bg-[#F5F5F5] dark:bg-zinc-900 rounded-[4px] flex items-center justify-center p-6 relative">
              <img
                src={activeImage || mainImageUrl}
                alt={product.productName}
                className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </div>
          </div>

          {/* ИНФОРМАЦИЯ */}
          <div className="w-full lg:max-w-[400px] flex flex-col text-left">
            <h1 className="text-2xl font-semibold tracking-wide mb-2 uppercase">{product.productName}</h1>

            {/* Рейтинг */}
            <div className="flex items-center gap-2 text-sm text-black/50 dark:text-white/50 mb-4">
              <div className="flex items-center text-[#FFAD33] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < product.rating ? '#FFAD33' : 'transparent'} className={i < product.rating ? "text-[#FFAD33]" : "text-gray-300 dark:text-neutral-700"} />
                ))}
              </div>
              <span>({product.quantity} В наличии)</span>
              <span className="text-black/20 dark:text-white/20">|</span>
              <span className="text-[#00FF66] font-normal">In Stock</span>
            </div>

            {/* Цены */}
            <div className="text-2xl font-normal tracking-wide mb-6 flex items-center gap-4">
              <span className="text-[#DB4444] font-semibold">
                ${product.hasDiscount ? product.discountPrice : product.price}
              </span>
              {product.hasDiscount && (
                <span className="text-gray-400 line-through text-xl">${product.price}</span>
              )}
            </div>

            <p className="text-sm font-normal text-black dark:text-zinc-300 leading-[21px] border-b border-black/50 dark:border-white/20 pb-6 mb-6">
              {product.description || 'Качественный фабричный продукт из коллекции Exclusive.'}
            </p>

            {/* РЕШЕНИЕ ПРОБЛЕМЫ 2: ИНТЕРАКТИВНЫЙ БЛОК РАЗМЕРОВ */}
            <div className="flex items-center gap-6 mb-6">
              <span className="text-xl font-normal tracking-wide">Size:</span>
              <div className="flex items-center gap-2">
                {allPossibleSizes.map((size) => {
                  const isAvailable = availableSizes.includes(size) || product.size?.toUpperCase() === size
                  const isSelected = selectedSize === size

                  return (
                    <button
                      key={size}
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-8 rounded-[4px] text-sm font-medium border transition-all flex items-center justify-center relative
                        ${isSelected 
                          ? 'bg-[#DB4444] border-[#DB4444] text-white shadow-sm scale-105 font-bold' // Выбранный размер
                          : isAvailable
                            ? 'border-black/50 dark:border-zinc-700 text-black dark:text-white hover:border-[#DB4444] hover:text-[#DB4444] bg-transparent' // Доступен, но не выбран
                            : 'border-gray-200 dark:border-zinc-800 text-gray-300 dark:text-zinc-700 opacity-30 pointer-events-none' // Отсутствует на бэке
                        }`}
                    >
                      {size}
                      {/* Если размера нет, аккуратно перечеркиваем его тонкой линией */}
                      {!isAvailable && (
                        <div className="absolute w-[80%] h-[1px] bg-gray-400 dark:bg-zinc-600 rotate-45" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Управление количеством и кнопки */}
            <div className="flex flex-col gap-4 mb-10 w-full">
              <div className="flex items-center gap-4 w-full">
                
                {/* Счетчик */}
                <div className="flex items-center border border-black/50 dark:border-zinc-700 rounded-[4px] h-11 overflow-hidden shrink-0">
                  <button
                    onClick={() => handleQuantityChange('dec')}
                    className="px-3 h-full flex items-center justify-center text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-zinc-900 border-r border-black/50 dark:border-zinc-700"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="w-12 text-center text-xl font-bold">{quantity}</div>
                  <button
                    onClick={() => handleQuantityChange('inc')}
                    className="px-3 h-full flex items-center justify-center bg-[#DB4444] text-white hover:bg-[#c33d3d]"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Купить */}
                <button
                  onClick={handleBuyNow}
                  className="hidden md:block flex-1 bg-[#DB4444] text-white h-11 rounded-[4px] font-medium text-base hover:bg-[#c33d3d] transition-colors"
                >
                  Buy Now
                </button>

                {/* Лайк */}
                <button
                  onClick={toggleWishlist}
                  className={`w-11 h-11 rounded-[4px] border flex items-center justify-center transition-colors shrink-0
                    ${isInWishlist 
                      ? 'bg-[#DB4444] border-[#DB4444] text-white' 
                      : 'border-black/50 dark:border-zinc-700 text-black dark:text-white hover:border-[#DB4444]'
                    }`}
                >
                  <Heart size={20} fill={isInWishlist ? 'currentColor' : 'transparent'} />
                </button>
              </div>

              {/* Мобильный Buy Now */}
              <button
                onClick={handleBuyNow}
                className="block md:hidden w-full bg-[#DB4444] text-white h-11 rounded-[4px] font-medium text-base hover:bg-[#c33d3d] transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Доставка */}
            <div className="border border-black/50 dark:border-zinc-700 rounded-[4px] flex flex-col w-full">
              <div className="flex items-center gap-4 p-4 border-b border-black/50 dark:border-zinc-700">
                <Truck size={24} />
                <div className="flex flex-col text-left">
                  <span className="text-base font-medium">Free Delivery</span>
                  <span className="text-xs opacity-75">Enter your postal code for Delivery Availability</span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4">
                <RefreshCw size={24} />
                <div className="flex flex-col text-left">
                  <span className="text-base font-medium">Return Delivery</span>
                  <span className="text-xs opacity-75">Free 30 Days Delivery Returns.</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}