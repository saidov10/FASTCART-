import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { RootState, AppDispatch } from '../store/store'
import { getProducts } from '../reducer/ProductSlice'
import ProductCard from './ui/ProductCard'
import { Loader2, ArrowLeft, ArrowRight } from 'lucide-react'

// Стили Swiper
import 'swiper/css'
import 'swiper/css/bundle'
import 'swiper/css/navigation'
import { useNavigate } from 'react-router-dom'

export default function BestProducts() {
    const navigate=useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { products, loading } = useSelector((state: RootState) => state.products)

  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(getProducts())
    }
  }, [dispatch, products])


  const topRatedProducts = useMemo(() => {
    if (!products) return []
    return products.filter((product) => product.rating == 5|| product.rating == 4 ||product.rating == 4.5)
  }, [products])

  if (loading) {
    return (
      <div className="w-full flex justify-center items-center py-20 bg-white dark:bg-zinc-950">
        <Loader2 className="animate-spin text-[#db4444]" size={36} />
      </div>
    )
  }

  if (topRatedProducts.length === 0) {
    return null 
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 pt-16 pb-16 transition-colors duration-200 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px] relative">
        
        <div className="flex items-center gap-4 mb-5">
          <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
          <span className="text-[#DB4444] font-semibold text-base">This Month</span>
        </div>

       
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-14 gap-4">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide text-black dark:text-white font-sans">
            Best Selling Products
          </h2>
          
          
          <div className="flex items-center justify-between sm:justify-end gap-4">
          
            <div className="flex items-center gap-2">
              <button className="best-prev-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
                <ArrowLeft size={18} />
              </button>
              <button className="best-next-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
                <ArrowRight size={18} />
              </button>
            </div>

            <button onClick={()=>navigate('/allproducts')} className="bg-[#DB4444] text-white px-8 md:px-10 py-3 rounded-[4px] font-medium text-sm md:text-base hover:bg-[#e05353] active:scale-95 transition-all shadow-md shrink-0">
              View All
            </button>
          </div>
        </div>

        {/* СЛАЙДЕР С ТОВАРАМИ ПО КРИТЕРИЮ RATING === 5 */}
        <div className="w-full min-w-0 block">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            observer={true}
            observeParents={true}
            grabCursor={true}
            navigation={{
              prevEl: '.best-prev-btn',
              nextEl: '.best-next-btn',
            }}
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              }
            }}
            className="w-full"
          >
            {topRatedProducts.map((product) => (
              <SwiperSlide key={product.id} className="h-full select-none">
                <div className="pb-2">
                  <ProductCard product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </div>
  )
}