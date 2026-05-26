import React, { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    console.log('Отправка формы контактов:', formData)
    alert(`Спасибо, ${formData.name}! Ваше сообщение успешно отправлено.`)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-20 px-4 md:px-[60px] max-md:py-10 font-sans text-left transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto">
        
        {}
        <div className="flex flex-row justify-between items-center mb-20 max-md:mb-10 text-sm">
          <nav className="text-black/50 dark:text-white/50">
            {}
            <a href="/" className="hover:text-[#DB4444] dark:hover:text-[#DB4444] transition-colors cursor-pointer">Home</a>
            <span className="mx-2">/</span>
            <span className="text-black dark:text-white font-medium">Contact</span>
          </nav>
        </div>

        {}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {}
          <div className="w-full lg:w-[340px] shrink-0 bg-white dark:bg-zinc-900/40 border border-neutral-100 dark:border-zinc-800 shadow-[0px_1px_13px_rgba(0,0,0,0.03)] dark:shadow-none rounded-[4px] p-9 max-md:p-6 transition-colors duration-200">
            
            {}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#DB4444] rounded-full flex items-center justify-center text-white text-lg">
                  📞
                </div>
                <h3 className="font-medium text-base">Call To Us</h3>
              </div>
              <p className="text-sm font-normal leading-[21px]">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-sm font-normal">
                Phone: +8801611112222
              </p>
            </div>

            {}
            <hr className="my-8 border-neutral-200 dark:border-zinc-800" />

            {}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#DB4444] rounded-full flex items-center justify-center text-white text-lg">
                  ✉️
                </div>
                <h3 className="font-medium text-base">Write To US</h3>
              </div>
              <p className="text-sm font-normal leading-[21px]">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-sm font-normal break-all">
                Emails: customer@exclusive.com
              </p>
              <p className="text-sm font-normal break-all">
                Emails: support@exclusive.com
              </p>
            </div>

          </div>

         
          <div className="flex-1 w-full bg-white dark:bg-zinc-900/40 border border-neutral-100 dark:border-zinc-800 shadow-[0px_1px_13px_rgba(0,0,0,0.03)] dark:shadow-none rounded-[4px] p-10 max-md:p-6 transition-colors duration-200">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-md:gap-4">
              
             
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800/80 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:focus:border-[#DB4444] dark:text-white transition-all placeholder:text-black/40 dark:placeholder:text-white/40"
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800/80 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:focus:border-[#DB4444] dark:text-white transition-all placeholder:text-black/40 dark:placeholder:text-white/40"
                />
                <input 
                  type="text" 
                  name="phone"
                  placeholder="Phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800/80 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:focus:border-[#DB4444] dark:text-white transition-all placeholder:text-black/40 dark:placeholder:text-white/40"
                />
              </div>

             
              <div className="w-full">
                <textarea 
                  name="message"
                  placeholder="Your Message"
                  required
                  rows={8}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#F5F5F5] dark:bg-zinc-800/80 rounded-[4px] p-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:focus:border-[#DB4444] dark:text-white transition-all resize-none placeholder:text-black/40 dark:placeholder:text-white/40"
                />
              </div>

             
              <div className="flex justify-end max-md:justify-center">
                <button 
                  type="submit" 
                  className="bg-[#DB4444] text-white rounded-[4px] h-[56px] px-12 font-medium text-base hover:bg-[#c33d3d] transition-colors w-full sm:w-auto"
                >
                  Send Massage
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </div>
  )
}