import React, { useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import { axiosRequest, getToken } from '../utils/token' 

interface TokenPayload {
  id?: string | number;
  nameid?: string | number;
  userId?: string | number;
  sub?: string | number;
}

export default function Profile() {
  const [loading, setLoading] = useState<boolean>(true)
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    streetAddress: '', 
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  useEffect(() => {
    const token = getToken() 

    if (!token) {
      setFormData(prev => ({ ...prev, firstName: 'Токен не найден в store_token' }))
      setLoading(false)
      return
    }

    try {
      const decoded = jwtDecode<TokenPayload>(token)
      const currentUserId = decoded.userId || decoded.id || decoded.nameid || decoded.sub

      if (!currentUserId) {
        setFormData(prev => ({ ...prev, firstName: 'ID не найден в токене' }))
        setLoading(false)
        return
      }

      
      axiosRequest.get('/api/UserProfile/get-user-profile-by-id', {
        params: { id: currentUserId }
      })
      .then(response => {
        
        if (response.data) {
          const data = response.data
          
          
          setFormData(prev => ({
            ...prev,
            firstName: data.firstName || data.FirstName || data.userName || 'Имя отсутствует',
            lastName: data.lastName || data.LastName || '',
            email: data.email || data.Email || '',
            phoneNumber: data.phoneNumber || data.PhoneNumber || '',
            streetAddress: localStorage.getItem('user_street_address') || ''
          }))
        } else {
          setFormData(prev => ({ ...prev, firstName: 'Бэкенд вернул пустой ответ (no data)' }))
        }
      })
      .catch(err => {
        
        const errorMessage = err.response?.data?.message || err.message || 'Ошибка запроса'
        setFormData(prev => ({ 
          ...prev, 
          firstName: `Ошибка: ${errorMessage}`,
          lastName: 'Смотри вкладку Network в F12'
        }))
      })
      .finally(() => {
        setLoading(false)
      })

    } catch (err: any) {
      setFormData(prev => ({ ...prev, firstName: `Ошибка JWT: ${err.message}` }))
      setLoading(false)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert('Новые пароли не совпадают!')
      return
    }
    
    try {
      const updatePayload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        currentPassword: formData.currentPassword || null,
        newPassword: formData.newPassword || null
      }

      await axiosRequest.put('/api/UserProfile/update-user-profile', updatePayload)
      localStorage.setItem('user_street_address', formData.streetAddress)
      alert('Профиль успешно обновлен!')
    } catch (err: any) {
      const serverError = err.response?.data?.message || 'Не удалось сохранить изменения.'
      alert(serverError)
    }
  }

  if (loading) {
    return (
      <div className="w-full text-center py-40 dark:text-white dark:bg-zinc-950 font-sans">
        <div className="animate-pulse text-lg">Загрузка данных профиля...</div>
      </div>
    )
  }

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-black dark:text-white py-20 max-md:py-10 font-sans text-left transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto px-4 md:px-[60px]">
        
        <div className="flex justify-between items-center mb-20 max-md:mb-10 text-sm">
          <nav className="text-black/50 dark:text-white/50">
            <span>Home</span> / <span className="text-black dark:text-white font-medium">My Account</span>
          </nav>
          <div className="text-sm">
            Welcome! <span className="text-[#DB4444] font-medium">{formData.firstName}</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          
          {}
          <div className="w-full md:w-[250px] flex flex-col gap-6 shrink-0">
            <div>
              <h3 className="font-medium text-base mb-4">Manage My Account</h3>
              <ul className="pl-4 flex flex-col gap-2 text-sm">
                <li className="text-[#DB4444] font-medium cursor-pointer">My Profile</li>
                <li className="opacity-50 hover:opacity-100 cursor-pointer transition-opacity">Address Book</li>
                <li className="opacity-50 hover:opacity-100 cursor-pointer transition-opacity">My Payment Options</li>
              </ul>
            </div>
          </div>

          {}
          <div className="flex-1 w-full bg-white dark:bg-zinc-900/30 shadow-[0px_1px_13px_rgba(0,0,0,0.05)] border border-neutral-100 dark:border-zinc-800 rounded-[4px] p-10 max-md:p-6">
            <h2 className="text-[#DB4444] text-xl font-medium mb-4">Edit Your Profile</h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm opacity-60">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm opacity-60">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm opacity-60">Email address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm opacity-60">Phone Number</label>
                  <input 
                    type="text" 
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm opacity-60">Street address</label>
                <input 
                  type="text" 
                  name="streetAddress"
                  value={formData.streetAddress}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-4 mt-4">
                <h3 className="text-base font-normal">Password Changes</h3>
                <input 
                  type="password" 
                  name="currentPassword"
                  placeholder="Current Password"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                />
                <input 
                  type="password" 
                  name="newPassword"
                  placeholder="New Password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                />
                <input 
                  type="password" 
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="h-12 bg-[#F5F5F5] dark:bg-zinc-800 rounded-[4px] px-4 outline-none text-base border border-transparent focus:border-[#DB4444] dark:text-white"
                />
              </div>

              <div className="flex justify-end items-center gap-8 mt-4">
                <button 
                  type="button" 
                  className="text-base font-normal hover:text-[#DB4444] transition-colors"
                  onClick={() => setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-[#DB4444] text-white rounded-[4px] h-14 px-12 font-medium text-base hover:bg-[#c33d3d] transition-colors"
                >
                  Save Changes
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  )
}