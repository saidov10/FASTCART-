import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export default function FlashSalesHeader() {
  const { t } = useTranslation()
 
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: '07',
    hours: '23',
    minutes: '19',
    seconds: '56',
  })
 
  useEffect(() => {
   
    const targetDate = new Date()
    targetDate.setDate(targetDate.getDate() + 7)
    targetDate.setHours(targetDate.getHours() + 23)
    targetDate.setMinutes(targetDate.getMinutes() + 19)
    targetDate.setSeconds(targetDate.getSeconds() + 56)

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate.getTime() - now

      if (difference <= 0) {
        clearInterval(interval)
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' })
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24))
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const s = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({
          days: d < 10 ? `0${d}` : `${d}`,
          hours: h < 10 ? `0${h}` : `${h}`,
          minutes: m < 10 ? `0${m}` : `${m}`,
          seconds: s < 10 ? `0${s}` : `${s}`,
        })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white pt-10 pb-6 transition-colors duration-200 select-none">
      
      
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-[#DB4444] rounded-[4px]" />
        <span className="text-[#DB4444] font-semibold text-sm sm:text-base tracking-wider font-sans">
          {t("flashSales.today")}
        </span>
      </div>

    
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-0">
        
       
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-20">
          
       
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide font-sans leading-none">
            {t("flashSales.title")}
          </h2>

        
          <div className="flex items-center gap-4 font-sans">
            
          
            <div className="flex flex-col">
              <span className="text-[10px] md:text-xs font-bold text-black dark:text-neutral-400 mb-1">
                {t("timer.days")}
              </span>
              <span className="text-2xl md:text-[32px] font-bold tracking-wide font-mono leading-none">
                {timeLeft.days}
              </span>
            </div>

            
            <span className="text-[#E07575] text-xl md:text-2xl font-bold pt-4 animate-pulse">:</span>

            {/* Часы */}
            <div className="flex flex-col">
              <span className="text-[10px] md:text-xs font-bold text-black dark:text-neutral-400 mb-1">
                {t("timer.hours")}
              </span>
              <span className="text-2xl md:text-[32px] font-bold tracking-wide font-mono leading-none">
                {timeLeft.hours}
              </span>
            </div>

          
            <span className="text-[#E07575] text-xl md:text-2xl font-bold pt-4 animate-pulse">:</span>

            {/* Минуты */}
            <div className="flex flex-col">
              <span className="text-[10px] md:text-xs font-bold text-black dark:text-neutral-400 mb-1">
                {t("timer.minutes")}
              </span>
              <span className="text-2xl md:text-[32px] font-bold tracking-wide font-mono leading-none">
                {timeLeft.minutes}
              </span>
            </div>

          
            <span className="text-[#E07575] text-xl md:text-2xl font-bold pt-4 animate-pulse">:</span>

          
            <div className="flex flex-col">
              <span className="text-[10px] md:text-xs font-bold text-black dark:text-neutral-400 mb-1">
                {t("timer.seconds")}
              </span>
              <span className="text-2xl md:text-[32px] font-bold tracking-wide font-mono leading-none text-[#DB4444]">
                {timeLeft.seconds}
              </span>
            </div>

          </div>
        </div>    </div>

       
        <div className="flex items-center gap-2 self-end max-sm:hidden sm:self-auto">
          <button className="w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm">
            <ArrowLeft size={18} />
          </button>
          <button className="w-11 h-11 rounded-full bg-gray-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center hover:bg-[#DB4444] hover:text-white dark:hover:bg-[#DB4444] transition-all duration-200 active:scale-95 shadow-sm">
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    
  )
}