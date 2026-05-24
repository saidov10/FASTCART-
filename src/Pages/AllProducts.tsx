import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import type { RootState, AppDispatch } from '../store/store'
import { getProducts } from '../reducer/ProductSlice'
import { getBrands } from '../reducer/BrandSlice' 
import ProductCard from '../components/ui/ProductCard'
import { ChevronDown, SlidersHorizontal, Loader2, Star, X } from 'lucide-react'

export default function ProductCatalog() {
  const dispatch = useDispatch<AppDispatch>()
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  
  const { products, loading: productsLoading } = useSelector((state: RootState) => state.products)
  const { brands, loading: brandsLoading } = useSelector((state: RootState) => state.brands)
  
  // --- СОСТОЯНИЯ ФИЛЬТРАЦИИ ---
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All products')
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]) 
  const [selectedCondition, setSelectedCondition] = useState('Any')
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  
  // Мобильное меню фильтров (Drawer)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  const [minPriceLimit, setMinPriceLimit] = useState<number>(0)
  const [maxPriceLimit, setMaxPriceLimit] = useState<number>(100000)
  const [sliderMin, setSliderMin] = useState<number>(0)
  const [sliderMax, setSliderMax] = useState<number>(100000)

  const safeProducts = useMemo(() => Array.isArray(products) ? products : [], [products])
  const safeBrands = useMemo(() => Array.isArray(brands) ? brands : [], [brands])

  useEffect(() => {
    if (safeProducts.length > 0) {
      const prices = safeProducts.map(p => p.price || 0)
      const min = Math.min(...prices)
      const max = Math.max(...prices)
      
      setMinPriceLimit(min)
      setMaxPriceLimit(max)
      setSliderMin(min)
      setSliderMax(max)
    }
  }, [safeProducts])

  useEffect(() => {
    if (!products || !Array.isArray(products) || products.length === 0) {
      dispatch(getProducts())
    }
    if (!brands || !Array.isArray(brands) || brands.length === 0) {
      dispatch(getBrands())
    }
  }, [dispatch, products, brands])

  useEffect(() => {
    setSelectedCategory(categoryParam || 'All products')
  }, [categoryParam])

  const categoriesFromBackend = useMemo(() => {
    const list = new Set<string>()
    safeProducts.forEach(product => {
      if (product.categoryName) list.add(product.categoryName)
    })
    return ['All products', ...Array.from(list)]
  }, [safeProducts])

  const handleBrandChange = (brandName: string) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brandName))
    } else {
      setSelectedBrands([...selectedBrands, brandName])
    }
  }

  const handleMinSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), sliderMax - 1)
    setSliderMin(value)
  }

  const handleMaxSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), sliderMin + 1)
    setSliderMax(value)
  }

  const minPercent = useMemo(() => {
    if (maxPriceLimit === minPriceLimit) return 0
    return ((sliderMin - minPriceLimit) / (maxPriceLimit - minPriceLimit)) * 100
  }, [sliderMin, minPriceLimit, maxPriceLimit])

  const maxPercent = useMemo(() => {
    if (maxPriceLimit === minPriceLimit) return 100
    return ((sliderMax - minPriceLimit) / (maxPriceLimit - minPriceLimit)) * 100
  }, [sliderMax, minPriceLimit, maxPriceLimit])

  const filteredProducts = useMemo(() => {
    return safeProducts.filter(product => {
      if (selectedCategory !== 'All products' && product.categoryName !== selectedCategory) return false
      if (selectedBrands.length > 0) {
        const matchedBrand = safeBrands.find(b => (b.id === product.brandId || b._id === product.brandId))
        if (!matchedBrand || !selectedBrands.includes(matchedBrand.brandName)) return false
      }
      const productPrice = product.price || 0
      if (productPrice < sliderMin || productPrice > sliderMax) return false
      if (selectedCondition !== 'Any' && product.condition !== selectedCondition) return false
      if (selectedRating !== null && Math.floor(product.rating || 0) !== selectedRating) return false
      return true
    })
  }, [safeProducts, safeBrands, selectedCategory, selectedBrands, selectedCondition, selectedRating, sliderMin, sliderMax])

  // Рендер контента фильтров (вынесен отдельно для переиспользования в десктопе и в мобилке)
  const renderFilterContent = () => (
    <>
      {/* Категории */}
      <div className="mb-8">
        <h3 className="font-semibold text-base text-black dark:text-white mb-4 uppercase tracking-wider">Category</h3>
        <ul className="flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          {categoriesFromBackend.map((cat, i) => (
            <li 
              key={i} 
              onClick={() => {
                setSelectedCategory(cat)
                if (cat === 'All products') setSearchParams({})
                else setSearchParams({ category: cat })
              }}
              className={`cursor-pointer transition-colors capitalize ${
                selectedCategory === cat ? 'text-[#DB4444] font-bold' : 'hover:text-black dark:hover:text-white'
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Бренды */}
      <div className="mb-8 border-t border-neutral-100 dark:border-neutral-900 pt-6">
        <h3 className="font-semibold text-base text-black dark:text-white mb-4 uppercase tracking-wider">Brands</h3>
        <div className="flex flex-col gap-3 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
          {safeBrands.length === 0 ? (
            <span className="text-xs text-neutral-400">No brands found</span>
          ) : (
            safeBrands.map((brand) => {
              const brandName = brand.brandName;
              return (
                <label key={brand.id || brand._id} className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={selectedBrands.includes(brandName)}
                    onChange={() => handleBrandChange(brandName)}
                    className="w-4 h-4 rounded border-neutral-300 text-[#DB4444] focus:ring-[#DB4444] dark:bg-zinc-900 dark:border-neutral-800 cursor-pointer" 
                  />
                  <span className="capitalize">{brandName}</span>
                </label>
              )
            })
          )}
        </div>
      </div>

      {/* Диапазон цен */}
      <div className="mb-8 border-t border-neutral-100 dark:border-neutral-900 pt-6">
        <h3 className="font-semibold text-base text-black dark:text-white mb-4 uppercase tracking-wider">Price range</h3>
        <div className="w-full relative h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full mb-6 mt-5">
          <div 
            className="absolute h-full bg-[#DB4444] rounded-full"
            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
          ></div>
          <input 
            type="range"
            min={minPriceLimit}
            max={maxPriceLimit}
            value={sliderMin}
            onChange={handleMinSliderChange}
            className="absolute w-full h-1 top-0 left-0 appearance-none bg-transparent pointer-events-none focus:outline-none [&&]:accent-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#DB4444] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#DB4444]"
          />
          <input 
            type="range"
            min={minPriceLimit}
            max={maxPriceLimit}
            value={sliderMax}
            onChange={handleMaxSliderChange}
            className="absolute w-full h-1 top-0 left-0 appearance-none bg-transparent pointer-events-none focus:outline-none [&&]:accent-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#DB4444] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#DB4444]"
          />
        </div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1/2 relative border border-neutral-200 dark:border-neutral-800 rounded-[4px] px-2 py-1">
            <span className="absolute top-[-7px] left-2 bg-white dark:bg-zinc-950 px-1 text-[9px] text-neutral-400">Min</span>
            <input type="number" value={sliderMin} min={minPriceLimit} max={sliderMax} onChange={(e) => setSliderMin(Math.max(minPriceLimit, Math.min(Number(e.target.value), sliderMax - 1)))} className="w-full bg-transparent text-xs text-black dark:text-white focus:outline-none" />
          </div>
          <div className="w-1/2 relative border border-neutral-200 dark:border-neutral-800 rounded-[4px] px-2 py-1">
            <span className="absolute top-[-7px] left-2 bg-white dark:bg-zinc-950 px-1 text-[9px] text-neutral-400">Max</span>
            <input type="number" value={sliderMax} min={sliderMin} max={maxPriceLimit} onChange={(e) => setSliderMax(Math.min(maxPriceLimit, Math.max(Number(e.target.value), sliderMin + 1)))} className="w-full bg-transparent text-xs text-black dark:text-white focus:outline-none" />
          </div>
        </div>
      </div>

      {/* Condition */}
      <div className="mb-8 border-t border-neutral-100 dark:border-neutral-900 pt-6">
        <h3 className="font-semibold text-base text-black dark:text-white mb-4 uppercase tracking-wider">Condition</h3>
        <div className="flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond, i) => (
            <label key={i} className="flex items-center gap-3 cursor-pointer select-none">
              <input type="radio" name="condition" checked={selectedCondition === cond} onChange={() => setSelectedCondition(cond)} className="w-4 h-4 border-neutral-300 text-[#DB4444] focus:ring-[#DB4444] dark:bg-zinc-900 dark:border-neutral-800" />
              <span>{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Ratings */}
      <div className="border-t border-neutral-100 dark:border-neutral-900 pt-6">
        <h3 className="font-semibold text-base text-black dark:text-white mb-4 uppercase tracking-wider">Ratings</h3>
        <div className="flex flex-col gap-2.5">
          {[5, 4, 3, 2, 1].map((stars) => (
            <label key={stars} className="flex items-center gap-3 cursor-pointer select-none">
              <input type="radio" name="rating-filter" checked={selectedRating === stars} onChange={() => setSelectedRating(selectedRating === stars ? null : stars)} className="w-4 h-4 border-neutral-300 text-[#DB4444] focus:ring-[#DB4444] dark:bg-zinc-900 dark:border-neutral-800" />
              <div className="flex items-center gap-0.5 text-[#FFAD33]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < stars ? '#FFAD33' : 'none'} stroke={i < stars ? '#FFAD33' : '#D1D5DB'} />
                ))}
              </div>
            </label>
          ))}
        </div>
      </div>
    </>
  )

  if (productsLoading || brandsLoading) {
    return (
      <div className="w-full flex justify-center items-center py-20 bg-white dark:bg-zinc-950">
        <Loader2 className="animate-spin text-[#db4444]" size={36} />
      </div>
    )
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 py-4 md:py-10 transition-colors duration-200 font-sans min-h-screen">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        {/* Хлебные крошки (только десктоп) */}
        <div className="hidden md:flex items-center gap-2 text-sm text-neutral-400 dark:text-neutral-500 mb-10">
          <span className="cursor-pointer hover:text-black dark:hover:text-white transition-colors">Home</span>
          <span>/</span>
          <span className="text-black dark:text-white font-medium">Explore Our Products</span>
        </div>

        {/* --- МОБИЛЬНАЯ ПАНЕЛЬ ФИЛЬТРОВ И КОЛИЧЕСТВА ТОВАРОВ (СТРОГО КАК НА ФОТО) --- */}
        <div className="flex md:hidden items-center justify-between border-b border-neutral-100 dark:border-neutral-900 pb-4 mb-6">
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 border border-neutral-200 dark:border-neutral-800 rounded-[4px] text-sm font-medium text-black dark:text-white bg-neutral-50 dark:bg-zinc-900 active:scale-95 transition-transform"
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
          </button>
          
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            Showing {filteredProducts.length} products
          </span>
        </div>

        <div className="w-full flex gap-[30px]">
          
          {/* Десктопный Сайдбар */}
          <aside className="hidden md:flex flex-col w-[240px] shrink-0 border-r border-neutral-100 dark:border-neutral-900 pr-4">
            {renderFilterContent()}
          </aside>

          {/* Правая часть каталога (Сетка товаров) */}
          <main className="flex-1">
            <div className="hidden md:flex justify-end mb-6">
              <div className="border border-neutral-200 dark:border-neutral-800 rounded-[4px] px-4 py-2 flex items-center gap-6 cursor-pointer text-sm font-medium text-black dark:text-white bg-white dark:bg-zinc-900">
                <span>Popularity</span>
                <ChevronDown size={16} className="text-neutral-500" />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="w-full text-center py-20 text-neutral-400 dark:text-neutral-500 text-sm">
                No products found matching the selected filters.
              </div>
            ) : (
              /* НА МОБИЛКАХ СЕТКА СТАНОВИТСЯ ОПРЯТНОЙ В 2 КОЛОНКИ (как во Frame 937) */
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-[30px] gap-y-8 md:gap-y-10">
                {filteredProducts.map((product) => (
                  <div key={product.id || product._id} className="w-full">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}

            <div className="w-full flex justify-center mt-12 md:mt-16">
              <button className="bg-[#DB4444] text-white px-8 md:px-12 py-3 md:py-4 rounded-[4px] font-medium text-sm md:text-base hover:bg-[#e05353] active:scale-95 transition-all shadow-md">
                More Products
              </button>
            </div>
          </main>

        </div>
      </div>

      {/* --- МОБИЛЬНАЯ ВЫЕЗЖАЮЩАЯ ШТОРКА (BOTTOM DRAWER) --- */}
      <div 
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 md:hidden ${
          isMobileFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileFilterOpen(false)}
      >
        <div 
          className={`absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-white dark:bg-zinc-950 rounded-t-[20px] p-6 transition-transform duration-300 transform shadow-2xl flex flex-col ${
            isMobileFilterOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Хедер шторки */}
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-900 pb-4 mb-6 sticky top-0 bg-white dark:bg-zinc-950 z-10">
            <h2 className="text-lg font-bold text-black dark:text-white flex items-center gap-2">
              <SlidersHorizontal size={18} />
              <span>Catalog Filters</span>
            </h2>
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="text-neutral-400 hover:text-black dark:hover:text-white p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Содержимое фильтров */}
          <div className="flex-1 overflow-y-auto pb-24 custom-scrollbar">
            {renderFilterContent()}
          </div>

          {/* Фиксированная кнопка применения */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white dark:bg-zinc-950 border-t border-neutral-100 dark:border-neutral-900 flex gap-3">
            <button 
              onClick={() => {
                setSelectedCategory('All products')
                setSelectedBrands([])
                setSelectedCondition('Any')
                setSelectedRating(null)
                setSliderMin(minPriceLimit)
                setSliderMax(maxPriceLimit)
              }}
              className="w-1/3 py-3 border border-neutral-200 dark:border-neutral-800 text-neutral-500 rounded-[4px] text-sm font-medium"
            >
              Clear
            </button>
            <button 
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-2/3 py-3 bg-[#DB4444] text-white rounded-[4px] text-sm font-medium shadow-md active:scale-95 transition-transform"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}