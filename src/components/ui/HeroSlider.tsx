import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { ArrowRight } from 'lucide-react'
import iphone from '../../assets/hero_endframe__cvklg0xk3w6e_large 2.png'
import 'swiper/css'
import 'swiper/css/pagination'
import { useTranslation } from 'react-i18next'

export default function HeroSlider() {
  const { t } = useTranslation()
  
  // Обновленные стабильные ссылки на PNG (работают везде без блокировок CORS)
  const slides = [
    {
      id: 1,
      subTitle: "iPhone 14 Series",
      title: "Up to 10% off Voucher",
      img: iphone,
      link: "/product/iphone-14-purple"
    },
    {
      id: 2,
      subTitle: "iPhone 14 Pro Max",
      title: "Deep Purple. Pure Magic.",
      img:"https://tse4.mm.bing.net/th/id/OIP.4fFyDdwh_3AU2J_4EKiYPAHaEe?rs=1&pid=ImgDetMain&o=7&rm=3",
      link: "/product/iphone-14-pro"
    },
    {
      id: 3,
      subTitle: "Apple Watch Ultra",
      title: "A healthy leap ahead.",
      img:"https://www.apple.com/newsroom/images/2024/09/apple-watch-ultra-2-now-available-in-black-titanium/article/Apple-Watch-Ultra-2-outdoor-Running-Pacer-240909_inline.jpg.large_2x.jpg",
      link: "/product/apple-watch-ultra"
    },
    {
      id: 4,
      subTitle: "iPad Pro M2",
      title: "Astonishing performance.",
      img: "https://tse1.mm.bing.net/th/id/OIP.nAUTHMhNjABaqE9klYCKxgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      link: "/product/ipad-pro"
    },
    {
      id: 5,
      subTitle: "MacBook Pro M2",
      title: "Don't take it lightly.",
      img: "https://notebookspec.com/web/wp-content/uploads/2019/11/macbook-touch-1024x576.jpg",
      link: "/product/macbook-pro"
    },
    {
      id: 6,
      subTitle: "AirPods Pro 2",
      title: "Rebuilt from the sound up.",
      img: "https://tse4.mm.bing.net/th/id/OIP.v34cD2VZUStHJdgbpzH15AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      link: "/product/airpods-pro-2"
    }
  ]

  return (
    <div className="w-full max-w-full bg-[#000000] text-white h-[480px] sm:h-[380px] md:h-[344px] overflow-hidden md:rounded-sm relative box-border border border-zinc-900 dark:border-neutral-800 transition-colors duration-200">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="h-full w-full hero-swiper"
        slidesPerView={1}
        loop={true}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="h-full w-full overflow-hidden">
            <div className="flex flex-col md:grid md:grid-cols-2 h-full w-full px-6 py-8 md:p-12 md:pl-16 gap-6 box-border relative">
              
              <div className="flex flex-col justify-center order-2 md:order-1 z-10 select-none text-center md:text-left items-center md:items-start">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <span className="text-2xl md:text-4xl text-neutral-100 font-semibold leading-none"></span>
                  <p className="text-sm md:text-base font-normal tracking-[0.5px] text-neutral-300 font-sans">
                    {slide.subTitle} 
                  </p>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-[44px] font-medium tracking-[1px] md:tracking-[2px] leading-tight md:leading-[55px] max-w-[280px] sm:max-w-[340px] font-sans text-white">
                  {slide.title}
                </h2>
                <div className="mt-5 md:mt-[22px]">
                  <a 
                    href={slide.link} 
                    className="inline-flex items-center gap-2 text-sm md:text-base font-medium border-b border-white/40 pb-1 hover:border-white hover:text-gray-200 transition-all group font-sans text-neutral-200"
                  >
                    {t('home.shopNow')}
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

           
              <div className="flex justify-center items-center md:items-end order-1 md:order-2 h-[180px] sm:h-[200px] md:h-full relative overflow-hidden">
               
                <div className="absolute w-36 h-36 bg-neutral-800/30 dark:bg-zinc-800/40 rounded-full filter blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                
                <img 
                  src={slide.img} 
                  alt={slide.title} 
                  className="h-full md:h-[92%] w-auto object-contain object-bottom select-none pointer-events-none filter  transition-transform duration-500 hover:scale-105 z-10" 
                />
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      
      <style>{`
        .hero-swiper .swiper-pagination-bullet {
          background: #52525b !important;
          opacity: 1;
          width: 8px;
          height: 8px;
          margin: 0 5px !important;
          transition: all 0.2s ease-in-out;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          background: #DB4444 !important;
          transform: scale(1.1);
          box-shadow: 0 0 0 2px #09090b, 0 0 0 4px #DB4444;
        }
        .hero-swiper .swiper-pagination {
          bottom: 15px !important;
        }
      `}</style>
    </div>
  )
}