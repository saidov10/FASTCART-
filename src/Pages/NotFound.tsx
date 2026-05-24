import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full bg-white dark:bg-zinc-950 px-4 transition-colors duration-200">
      <div className="w-full max-w-[830px] flex flex-col items-center text-center">
        
        {/* Заголовок: на ПК крупный (110px), на мобилках адаптивный (text-4xl -> sm:text-6xl) */}
        <h1 className="text-4xl sm:text-6xl md:text-[110px] font-medium tracking-[3px] text-black dark:text-white leading-tight font-sans">
          404 Not Found
        </h1>
        
        {/* Описание под макет */}
        <p className="text-sm sm:text-base font-normal text-black dark:text-gray-400 mt-6 sm:mt-10 tracking-[0.2px]">
          Your visited page not found. You may go home page.
        </p>
        
        {/* Кнопка: на мобилках на всю ширину (w-full), на ПК становится компактной (sm:w-auto) */}
        <div className="mt-10 sm:mt-20 w-full sm:w-auto">
          <Button 
            onClick={() => navigate('/')} 
            className="w-full sm:w-auto h-14 bg-[#db4444] hover:bg-[#c33a3a] text-white text-base font-medium rounded-md px-12 transition-colors duration-200"
          >
            Back to home page
          </Button>
        </div>

      </div>
    </div>
  )
}