import React from 'react'
import { Truck, Headphones, ShieldCheck } from 'lucide-react'

export default function FeaturesBlock() {
  const features = [
    {
      icon: <Truck size={40} className="text-white" />,
      title: 'FREE AND FAST DELIVERY',
      description: 'Free delivery for all orders over $140',
    },
    {
      icon: <Headphones size={40} className="text-white" />,
      title: '24/7 CUSTOMER SERVICE',
      description: 'Friendly 24/7 customer support',
    },
    {
      icon: <ShieldCheck size={40} className="text-white" />,
      title: 'MONEY BACK GUARANTEE',
      description: 'We return money within 30 days',
    },
  ]

  return (
    <div className="w-full bg-white dark:bg-zinc-950 pt-20 pb-28 transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* КОНТЕЙНЕР ДЛЯ ФИЧЕЙ */}
        {/* ПК режим: в один ряд с большими отступами. Мобильный режим: в столбик по центру */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-10 lg:gap-[88px]">
          {features.map((item, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center max-w-[260px] group select-none"
            >
              
              {/* ДВОЙНОЙ КРУГ ДЛЯ ИКОНКИ (Эффект из Figma) */}
              {/* Внешний полупрозрачный круг, внутренний черный круг */}
              <div className="w-20 h-20 rounded-full bg-black/20 dark:bg-neutral-800/50 flex items-center justify-center mb-7 transition-all duration-300 group-hover:scale-110">
                <div className="w-[58px] h-[58px] rounded-full bg-black dark:bg-neutral-900 flex items-center justify-center shadow-md">
                  {item.icon}
                </div>
              </div>

              {/* ЗАГОЛОВОК КАРТОЧКИ */}
              <h3 className="text-black dark:text-white font-bold text-xl mb-2 font-sans tracking-wide uppercase">
                {item.title}
              </h3>

              {/* ОПИСАНИЕ КАРТОЧКИ */}
              <p className="text-black dark:text-neutral-400 text-sm font-normal font-sans leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}