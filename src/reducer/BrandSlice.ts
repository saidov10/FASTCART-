import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { axiosRequest } from '../utils/token'


export interface Brand {
  id?: string | number
  _id?: string | number
  brandName: string
}

interface BrandState {
  brands: Brand[]
  loading: boolean
  error: string | null
}

const initialState: BrandState = {
  brands: [],
  loading: false,
  error: null,
}

// 🔥 Асинхронный thunk для загрузки брендов с твоего API
export const getBrands = createAsyncThunk<Brand[], void, { rejectValue: string }>(
  'brands/getBrands',
  async (_, { rejectWithValue }) => {
    try {
      // Подставь свой базовый URL, если axios не настроен глобально
      const res = await axiosRequest.get('api/Brand/get-brands')
      
      // Если бэкенд возвращает вложенную структуру типа res.data.data.brands,
      // то верни нужный путь. Если чистый массив — оставляем res.data
      return res.data.data?.brands || res.data?.brands || res.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch brands')
    }
  }
)

const brandSlice = createSlice({
  name: 'brands',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getBrands.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getBrands.fulfilled, (state, action) => {
        state.loading = false
        state.brands = action.payload
      })
      .addCase(getBrands.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong'
      })
    },
})

export default brandSlice.reducer