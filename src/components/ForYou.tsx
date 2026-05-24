import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { getProducts } from '../reducer/ProductSlice'
import ProductCard from '../components/ui/ProductCard'

// Импортируем Swiper для карусели на смартфонах
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function ForYou() {
  const dispatch = useDispatch<AppDispatch>()
  
  // Забираем данные из твоего Redux-слайса продуктов
  const { products, loading } = useSelector((state: RootState) => state.products)

  // Если товаров в стейте еще нет, делаем запрос к бэкенду
  useEffect(() => {
    if (!products || !Array.isArray(products) || products.length === 0) {
      dispatch(getProducts())
    }
  }, [dispatch, products])

  // Безопасно фильтруем и берем строго первые 4 товара для секции "Just For You"
  const safeProducts = Array.isArray(products) ? products : []
  const justForYouProducts = safeProducts.slice(0, 4)

  // Красивые скелетоны под Dark Mode на время загрузки
  if (loading && justForYouProducts.length === 0) {
    return (
      <div className="w-full bg-white dark:bg-zinc-950 py-10 animate-pulse">
        <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
          <div className="flex justify-between items-center mb-8">
            <div className="h-6 bg-neutral-200 dark:bg-zinc-800 w-40 rounded"></div>
            <div className="h-10 bg-neutral-200 dark:bg-zinc-800 w-32 rounded"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-[30px]">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-full aspect-[3/4] bg-neutral-100 dark:bg-zinc-900 rounded-[4px]"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="w-full bg-white dark:bg-zinc-950 py-6 md:py-10 transition-colors duration-200 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Заголовок секции по макету (Just For You) */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
            <h2 className="text-xl font-normal text-black dark:text-white tracking-wide">
              Just For You
            </h2>
          </div>
          <button className="border border-neutral-300 dark:border-neutral-800 text-black dark:text-white px-6 py-3 rounded-[4px] font-medium text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
            See All
          </button>
        </div>

        {/* СЛАЙДЕР ДЛЯ МОБИЛОК (< md) — Использует твой ProductCard */}
        <div className="block md:hidden">
          <Swiper
            spaceBetween={16}
            slidesPerView={1.3}
            breakpoints={{
              480: { slidesPerView: 1.6 },
              640: { slidesPerView: 2.1 },
            }}
            className="w-full pb-4"
          >
            {justForYouProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ГРИД ДЛЯ ДЕСКТОПА (>= md) — СТРОГО 4 ТОВАРА В РЯД */}
        <div className="hidden md:grid grid-cols-4 gap-x-[30px] gap-y-10">
          {justForYouProducts.map((product) => (
            <div key={product.id } className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}