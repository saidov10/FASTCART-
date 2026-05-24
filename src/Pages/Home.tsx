import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { axiosRequest } from '../utils/token'
import HeroSlider from '../components/ui/HeroSlider'
import { ChevronRight, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import FlashSalesHeader from '../components/ui/FlashSalesHeader';
import FlashSalesSlider from '../components/ui/FlashSalesSlider';

import Category from '../components/ui/Category';
import BestProducts from '../components/BestProducts';
import Kalonka from '../components/kalonka';
import ExploreProducts from '../components/ExploreProduct';
import NewArrival from './NewArrival';
import FeaturesBlock from '../components/FeatureBlock';


interface CategoryItem {
  id: string;
  categoryName: string;
}

interface SubCategoryItem {
  id: string;
  subCategoryName: string;
}

export default function Home() {
  const { t } = useTranslation()
  const [category, setCategory] = useState<CategoryItem[]>([])
  const [subCategoriesData, setSubCategoriesData] = useState<Record<string, SubCategoryItem[]>>({})
  const [loadingId, setLoadingId] = useState<string | null>(null)

  // ID открытой категории на мобилке
  const [activeMobileId, setActiveMobileId] = useState<string | null>(null)

  // Получаем категории при первой загрузке
  async function getCategory() {
    try {
      const res = await axiosRequest.get("api/Category/get-categories")
      setCategory(res.data.data)
    } catch (error) {
      console.error(error)
    }
  }

  // Запрос подкатегорий
  async function handleFetchSubCategories(id: string) {
    if (subCategoriesData[id]) return;

    try {
      setLoadingId(id)
      const res = await axiosRequest.get(`api/SubCategory/get-sub-category?id=${id}`)
      setSubCategoriesData(prev => ({
        ...prev,
        [id]: res.data.data
      }))
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingId(null)
    }
  }

  // Переключение категории на мобилке
  const handleMobileClick = (id: string) => {
    if (activeMobileId === id) {
      setActiveMobileId(null)
    } else {
      setActiveMobileId(id)
      handleFetchSubCategories(id)
    }
  }

  useEffect(() => {
    getCategory()
  }, [])

  return (
    <>
      <main className="w-full bg-white dark:bg-zinc-950 transition-colors duration-200 ">
        <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">

          <div className="flex flex-col md:flex-row gap-0 md:gap-11 w-full box-border relative">

            <div className="w-full md:w-[233px] pt-4 md:pt-10 md:border-r border-gray-200 dark:border-neutral-800 flex-shrink-0 box-border z-20">

              <div className="flex md:hidden flex-col w-full pb-4">
                {/* Горизонтальная лента твоих кнопок */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-none snap-x pb-2">
                  {category.map((e) => {
                    const isActive = activeMobileId === e.id;
                    return (
                      <Link
                        key={e.id}
                        to={`/allproducts?category=${encodeURIComponent(e.categoryName)}`}
                        className={`whitespace-nowrap text-sm px-4 py-2 rounded-md font-medium snap-start transition-colors bg-gray-100 dark:bg-neutral-900 text-black dark:text-gray-200 hover:bg-[#db4444] hover:text-white`}
                      >
                        {e.categoryName}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* 💻 ДЕСКТОПНЫЕ КАТЕГОРИИ (Список с ховером справа) */}
              <nav className="hidden md:flex flex-col gap-4 pr-4 relative">
                {category.map((e) => (
                  <div
                    key={e.id}
                    className="relative group"
                    onMouseEnter={() => handleFetchSubCategories(e.id)}
                  >
                    <Link
                      to={`/allproducts?category=${encodeURIComponent(e.categoryName)}`}
                      className="flex items-center justify-between text-base font-normal text-black dark:text-gray-100 group-hover:text-[#db4444] dark:group-hover:text-[#db4444] transition-colors py-1"
                    >
                      <span>{e.categoryName}</span>
                      <ChevronRight size={16} className="opacity-75 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {/* Всплывающее меню подкатегорий для ПК */}
                    <div className="absolute left-[217px] top-[-10px] w-[250px] bg-white dark:bg-zinc-900 border border-gray-200 dark:border-neutral-800 shadow-xl rounded-md py-4 px-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 min-h-[150px]">

                      {loadingId === e.id && (
                        <div className="flex items-center justify-center py-6">
                          <Loader2 className="animate-spin text-[#db4444]" size={20} />
                        </div>
                      )}

                      {loadingId !== e.id && subCategoriesData[e.id] && (
                        <div className="flex flex-col gap-2.5">
                          {subCategoriesData[e.id].length > 0 ? (
                            subCategoriesData[e.id].map((sub) => (
                              <Link
                                key={sub.id}
                                to={`/allproducts?category=${encodeURIComponent(e.categoryName)}`}
                                className="text-sm font-normal text-gray-700 dark:text-gray-300 hover:text-[#db4444] dark:hover:text-[#db4444] transition-colors"
                              >
                                {sub.subCategoryName}
                              </Link>
                            ))
                          ) : (
                            <span className="text-xs text-gray-400 dark:text-neutral-600 italic">
                              {t('home.noSubcategories')}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </nav>
            </div>


            <div className="flex-1 min-w-0 max-w-full pt-2 md:pt-10 pb-10 box-border z-10">
              <HeroSlider />
            </div>

          </div>

        </div>
      </main>
      <div className='max-w-[1320px] mx-auto px-4 md:px-[60px]'>

        <FlashSalesHeader />
      </div>

      <FlashSalesSlider />
      <Category />
      <BestProducts />
      <Kalonka />
      <ExploreProducts />
      <NewArrival />
      <FeaturesBlock />
    </>
  )
}