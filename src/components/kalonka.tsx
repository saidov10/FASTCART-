import React from 'react'
import kalonka from '../assets/Frame 694.svg'
export default function Kalonka() {
  // Статичные данные для таймера строго по макету
  const timerItems = [
    { value: '23', label: 'Hours' },
    { value: '05', label: 'Days' },
    { value: '59', label: 'Minutes' },
    { value: '35', label: 'Seconds' },
  ]

  return (
    <div className="w-full bg-white dark:bg-zinc-950 py-12 transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Главный контейнер баннера: черный фон остается черным и в Light, и в Dark mode */}
        <div className="w-full bg-black rounded-none md:rounded-[4px] px-6 py-12 md:p-14 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-6 overflow-hidden relative min-h-[500px]">
          
          {/* СВЕЧЕНИЕ НА ЗАДНЕМ ФОНЕ ДЛЯ КОЛОНКИ (Эффект из Figma) */}
          <div className="absolute right-[-10%] top-[10%] w-[500px] h-[500px] bg-neutral-800/40 rounded-full blur-[120px] pointer-events-none hidden md:block"></div>

          {/* ЛЕВАЯ ЧАСТЬ: ТЕКСТ И ТАЙМЕР */}
          <div className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left z-10">
            
            {/* Маленький зеленый заголовок */}
            <span className="text-[#00FF66] font-semibold text-base mb-6 tracking-wider font-sans">
              Categories
            </span>

            {/* Главный заголовок баннера */}
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-white leading-tight lg:leading-[60px] tracking-wide mb-8 max-w-[440px] font-sans">
              Enhance Your <br className="hidden sm:inline" /> Music Experience
            </h2>

            {/* КРУГЛЫЕ БЛОКИ ТАЙМЕРА */}
            <div className="flex items-center gap-4 mb-10 flex-wrap justify-center md:justify-start">
              {timerItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="w-[62px] h-[62px] sm:w-[70px] sm:h-[70px] bg-white rounded-full flex flex-col items-center justify-center border border-gray-100 shadow-sm transition-transform hover:scale-105 duration-200"
                >
                  <span className="text-black font-bold text-base sm:text-lg leading-tight font-sans">
                    {item.value}
                  </span>
                  <span className="text-black text-[10px] sm:text-xs font-normal font-sans">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

         
            <button className="relative group overflow-hidden bg-[#00FF66] text-white font-medium text-base px-12 py-4 rounded-[4px] transition-all duration-300 active:scale-95 shadow-[0_4px_20px_rgba(0,255,102,0.3)] hover:shadow-[0_4px_25px_rgba(0,255,102,0.5)]">
              {/* Эффект блика при наведении */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></span>
              <span className="relative text-black font-semibold tracking-wide">
                Buy Now!
              </span>
            </button>
          </div>

         
          <div className="w-full md:w-1/2 flex justify-center items-center z-10 relative">
            <div className="w-full max-w-[360px] sm:max-w-[450px] lg:max-w-[500px] animate-float">
              <img 
               src={kalonka}
                alt="JBL Boombox" 
                className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)] select-none"
                draggable="false"
              />
            </div>
          </div>

        </div>

      </div>

      {/* ВСТРОЕННЫЕ КЛЮЧЕВЫЕ КАДРЫ ДЛЯ КРАСИВОЙ АНИМАЦИИ */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}