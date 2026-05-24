import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { RootState, AppDispatch } from '../../store/store'
import { getProducts } from '../../reducer/ProductSlice'
import ProductCard from './ProductCard'
import { Loader2, ArrowLeft, ArrowRight } from 'lucide-react'


import 'swiper/css'
import 'swiper/css/bundle' 
import 'swiper/css/navigation'
import { useNavigate } from 'react-router-dom'

export default function FlashSalesSlider() {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>()
    const { products, loading } = useSelector((state: RootState) => state.products)

    useEffect(() => {
        dispatch(getProducts())
    }, [dispatch])

    
    const discountedProducts = useMemo(() => {
        if (!products) return []
        return products.filter((product) => product.hasDiscount === true)
    }, [products])

    
    if (loading) {
        return (
            <div className="w-full flex justify-center items-center py-20 bg-white dark:bg-zinc-950">
                <Loader2 className="animate-spin text-[#db4444]" size={36} />
            </div>
        )
    }

   
    if (discountedProducts.length === 0) {
        return (
            <div className="w-full text-center text-gray-500 py-10 bg-white dark:bg-zinc-950 font-medium">
                No flash sales available at the moment.
            </div>
        )
    }

    return (
       
        <div className="w-full mt-10 bg-white dark:bg-zinc-950 pb-16 transition-colors duration-200 overflow-hidden">
            <div className="max-w-[1320px] mx-auto px-4 md:px-[60px] relative">

                <div className="absolute top-[-60px] right-4 md:right-[60px] flex items-center gap-2 z-30">
                    <button className="swiper-prev-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
                        <ArrowLeft size={18} />
                    </button>
                    <button className="swiper-next-btn w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-30">
                        <ArrowRight size={18} />
                    </button>
                </div>

              
                <div className="w-full min-w-0 block">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        observer={true}
                        observeParents={true}
                        navigation={{
                            prevEl: '.swiper-prev-btn',
                            nextEl: '.swiper-next-btn',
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
                       
                        {discountedProducts.map((product) => (
                            <SwiperSlide key={product.id} className="h-full select-none">
                                <div className="pb-2">
                                    <ProductCard product={product} />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

               
                <div className="w-full flex justify-center mt-14">
                    <button  onClick={()=>navigate('/allproducts')} className="bg-[#DB4444] text-white px-12 py-4 rounded-[4px] font-medium text-base hover:bg-[#e05353] active:scale-98 transition-all shadow-md">
                        View All Products
                    </button>
                </div>

            </div>
        </div>
    )
}