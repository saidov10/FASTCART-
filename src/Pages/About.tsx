
export default function About() {
  
  const team = [
    {
      name: 'Tom Cruise',
      role: 'Founder & Chairman',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600', 
    },
    {
      name: 'Emma Watson',
      role: 'Managing Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    },
    {
      name: 'Will Smith',
      role: 'Product Designer',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    }
  ]

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-20 px-4 md:px-[60px] max-md:py-10 font-sans text-left transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto">
        
        {}
        <div className="flex flex-row justify-between items-center mb-10 text-sm">
          <nav className="text-black/50 dark:text-white/50">
            {}
            <a href="/" className="hover:text-[#DB4444] dark:hover:text-[#DB4444] transition-colors cursor-pointer">Home</a>
            <span className="mx-2">/</span>
            <span className="text-black dark:text-white font-medium">About</span>
          </nav>
        </div>

        {}
        {}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-[60px] mb-36 max-md:mb-20">
          <div className="flex-1 lg:max-w-[525px]">
            <h1 className="text-[54px] max-md:text-[40px] font-semibold tracking-[3%] mb-10 max-md:mb-6 font-inter">
              Our Story
            </h1>
            <div className="flex flex-col gap-6 text-base leading-[26px] font-normal">
              <p>
                Launched in 2015, Exclusive is South Asia's premier online shopping marketplace with an active presence in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millions customers across the region.
              </p>
              <p>
                Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assortment in categories ranging from consumer.
              </p>
            </div>
          </div>
          
          {/* Большое фото справа (на мобилках растягивается на весь экран) */}
          <div className="flex-1 w-full max-md:-mx-4 max-md:w-[calc(100%+32px)]">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200" 
              alt="Our Story" 
              className="w-full h-[609px] max-md:h-[400px] object-cover rounded-l-[4px] max-md:rounded-none"
            />
          </div>
        </div>

        {/* Блок: Статистика (4 карточки) */}
        {/* На мобилках выстраиваются в 1 колонку, на десктопе в 4 ряда */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] mb-36 max-md:mb-20">
          
          {/* Карточка 1 */}
          <div className="flex flex-col items-center justify-center p-8 border border-black/10 dark:border-zinc-800 rounded-[4px] bg-white dark:bg-zinc-900/30 hover:border-[#DB4444] transition-all group">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center group-hover:bg-[#DB4444] group-hover:text-white transition-colors">
                <span className="text-2xl">🏪</span>
              </div>
            </div>
            <h3 className="text-[32px] font-bold tracking-[4%] mb-3 font-inter">10.5k</h3>
            <p className="text-sm font-normal opacity-70 text-center">Sallers active our site</p>
          </div>

          {/* Карточка 2 (Активная/Выделенная красным в макете) */}
          <div className="flex flex-col items-center justify-center p-8 border border-[#DB4444] bg-[#DB4444] text-white rounded-[4px] transition-all shadow-md">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
              <div className="w-[58px] h-[58px] bg-white text-black rounded-full flex items-center justify-center">
                <span className="text-2xl">💲</span>
              </div>
            </div>
            <h3 className="text-[32px] font-bold tracking-[4%] mb-3 font-inter">33k</h3>
            <p className="text-sm font-normal text-white/90 text-center">Mopnthly Produduct Sale</p>
          </div>

          {/* Карточка 3 */}
          <div className="flex flex-col items-center justify-center p-8 border border-black/10 dark:border-zinc-800 rounded-[4px] bg-white dark:bg-zinc-900/30 hover:border-[#DB4444] transition-all group">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center group-hover:bg-[#DB4444] group-hover:text-white transition-colors">
                <span className="text-2xl">🛍️</span>
              </div>
            </div>
            <h3 className="text-[32px] font-bold tracking-[4%] mb-3 font-inter">45.5k</h3>
            <p className="text-sm font-normal opacity-70 text-center">Customer active in our site</p>
          </div>

          {/* Карточка 4 */}
          <div className="flex flex-col items-center justify-center p-8 border border-black/10 dark:border-zinc-800 rounded-[4px] bg-white dark:bg-zinc-900/30 hover:border-[#DB4444] transition-all group">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center group-hover:bg-[#DB4444] group-hover:text-white transition-colors">
                <span className="text-2xl">💰</span>
              </div>
            </div>
            <h3 className="text-[32px] font-bold tracking-[4%] mb-3 font-inter">25k</h3>
            <p className="text-sm font-normal opacity-70 text-center">Anual gross sale in our site</p>
          </div>

        </div>

        {/* Блок: Команда (Tom Cruise, Emma Watson, Will Smith) */}
        {/* На десктопе в ряд, на мобилках — строгая вертикальная колонка */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] mb-36 max-md:mb-20">
          {team.map((member, index) => (
            <div key={index} className="flex flex-col text-left">
              <div className="bg-[#F5F5F5] dark:bg-zinc-900 rounded-[4px] h-[430px] max-md:h-[380px] w-full overflow-hidden mb-8 max-md:mb-4 flex items-end justify-center transition-colors">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="h-[95%] w-auto object-cover object-top filter dark:brightness-90 transition-all"
                />
              </div>
              <h3 className="text-[32px] max-md:text-[24px] font-medium tracking-[4%] mb-2 font-inter">
                {member.name}
              </h3>
              <p className="text-sm font-normal opacity-50 mb-4">{member.role}</p>
              
              {/* Соцсети */}
              <div className="flex gap-4 items-center opacity-80">
                <span className="cursor-pointer hover:text-[#DB4444] transition-colors">🐦</span>
                <span className="cursor-pointer hover:text-[#DB4444] transition-colors">📷</span>
                <span className="cursor-pointer hover:text-[#DB4444] transition-colors">💼</span>
              </div>
            </div>
          ))}
        </div>

        {/* Точки пагинации для слайдера команды на мобилках */}
        <div className="flex justify-center gap-3 mb-36 max-md:mb-20">
          <span className="w-3 h-3 rounded-full bg-black/30 dark:bg-white/30 cursor-pointer"></span>
          <span className="w-3 h-3 rounded-full bg-black/30 dark:bg-white/30 cursor-pointer"></span>
          <span className="w-3 h-3 rounded-full bg-[#DB4444] cursor-pointer"></span>
          <span className="w-3 h-3 rounded-full bg-black/30 dark:bg-white/30 cursor-pointer"></span>
          <span className="w-3 h-3 rounded-full bg-black/30 dark:bg-white/30 cursor-pointer"></span>
        </div>

        {/* Блок преимуществ: Доставка, Поддержка, Гарантия */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                <span className="text-2xl">🚚</span>
              </div>
            </div>
            <h4 className="text-xl font-semibold mb-2 uppercase tracking-[1px]">Free and Fast Delivery</h4>
            <p className="text-sm opacity-60">Free delivery for all orders over $140</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                <span className="text-2xl">🎧</span>
              </div>
            </div>
            <h4 className="text-xl font-semibold mb-2 uppercase tracking-[1px]">24/7 Customer Service</h4>
            <p className="text-sm opacity-60">Friendly 24/7 customer support</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-black/10 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
              <div className="w-[58px] h-[58px] bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
            </div>
            <h4 className="text-xl font-semibold mb-2 uppercase tracking-[1px]">Money Back Guarantee</h4>
            <p className="text-sm opacity-60">We return money within 30 days</p>
          </div>

        </div>

      </div>
    </div>
  )
}