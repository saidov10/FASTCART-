import React from 'react'
import img1 from '../assets/ps5-slim-goedkope-playstation_large 1 (1).png'
import img2 from '../assets/attractive-woman-wearing-hat-posing-black-background 1 (1).png'
import img3 from '../assets/Frame 706 (1).png'
import img4 from '../assets/Frame 707 (1).png'
export default function NewArrival() {
  return (
    <div className="w-full bg-white dark:bg-zinc-950 pt-16 pb-24 transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* КРАСНЫЙ МАРКЕР И НАДПИСЬ FEATURED */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]"></div>
          <span className="text-[#DB4444] font-semibold text-base">Featured</span>
        </div>

        {/* ЗАГОЛОВОК СЕКЦИИ */}
        <div className="mb-14">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide text-black dark:text-white font-sans">
            New Arrival
          </h2>
        </div>

           <div className="flex flex-col md:grid md:grid-cols-4 md:grid-rows-2 gap-4 lg:gap-[30px] min-h-[600px]">
          
               <div className="md:col-span-2 md:row-span-2 bg-black rounded-[4px] relative overflow-hidden group flex items-end p-6 lg:p-8 min-h-[450px] md:min-h-auto">
            {/* Картинка с легким зумом при ховере */}
            <img 
              src={img1} 
              alt="PlayStation 5" 
              className="absolute inset-0 w-full h-full object-cover object-bottom opacity-85 group-hover:scale-102 transition-transform duration-500 pointer-events-none"
            />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
                   <div className="relative z-10 max-w-[270px]">
              <h3 className="text-white font-semibold text-xl lg:text-2xl tracking-wide mb-2 font-sans">
                PlayStation 5
              </h3>
              <p className="text-[#F5F5F5] text-sn lg:text-sm font-normal mb-4 font-sans leading-relaxed">
                Black and White version of the PS5 coming out on sale.
              </p>
              <a href="#" className="text-white font-medium text-base inline-block border-b border-white/50 pb-1 hover:text-gray-300 hover:border-white transition-all font-sans">
                Shop Now
              </a>
            </div>
          </div>

           <div className="md:col-span-2 bg-[#0D0D0D] rounded-[4px] relative overflow-hidden group flex items-end p-6 lg:p-8 min-h-[280px]">
            <img 
              src={img2} 
              alt="Women's Collections" 
              className="absolute inset-0 w-full h-full object-cover object-right-top opacity-75 group-hover:scale-102 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent md:bg-gradient-to-r md:from-black/90 md:via-black/40 md:to-transparent"></div>
            
            <div className="relative z-10 max-w-[270px]">
              <h3 className="text-white font-semibold text-xl lg:text-2xl tracking-wide mb-2 font-sans">
                Women’s Collections
              </h3>
              <p className="text-[#F5F5F5] text-xs lg:text-sm font-normal mb-4 font-sans leading-relaxed">
                Featured woman collections that give you another vibe.
              </p>
              <a href="#" className="text-white font-medium text-base inline-block border-b border-white/50 pb-1 hover:text-gray-300 hover:border-white transition-all font-sans">
                Shop Now
              </a>
            </div>
          </div>

                   <div className="md:col-span-1 bg-black rounded-[4px] relative overflow-hidden group flex items-end p-6 min-h-[280px] md:min-h-auto">
            <img 
              src={img3} 
              alt="Speakers" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-semibold text-xl tracking-wide mb-1 font-sans">
                Speakers
              </h3>
              <p className="text-[#F5F5F5] text-xs font-normal mb-3 font-sans">
                Amazon wireless speakers
              </p>
              <a href="#" className="text-white font-medium text-sm inline-block border-b border-white/50 pb-0.5 hover:text-gray-300 hover:border-white transition-all font-sans">
                Shop Now
              </a>
            </div>
          </div>

                   <div className="md:col-span-1 bg-black rounded-[4px] relative overflow-hidden group flex items-end p-6 min-h-[280px] md:min-h-auto">
            <img 
              src={img4} 
              alt="Perfume" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-semibold text-xl tracking-wide mb-1 font-sans">
                Perfume
              </h3>
              <p className="text-[#F5F5F5] text-xs font-normal mb-3 font-sans">
                GUCCI INTENSE OUD EDP
              </p>
              <a href="#" className="text-white font-medium text-sm inline-block border-b border-white/50 pb-0.5 hover:text-gray-300 hover:border-white transition-all font-sans">
                Shop Now
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}