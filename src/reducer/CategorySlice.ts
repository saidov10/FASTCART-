import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { axiosRequest } from '../utils/token'

export interface CategoryItem {
  id: number;
  categoryName: string;
  categoryImage?: string; // на случай, если бэк отдает картинку
}

interface CategoryState {
  categories: CategoryItem[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null,
}

// 🔥 GET-запрос для категорий
export const getCategories = createAsyncThunk<CategoryItem[], void, { rejectValue: string }>(
  'api/Category/get-categories',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosRequest.get("api/Category/get-categories")
      // Обычно структура ответа res.data.data.categories или res.data.data
      // Подстраиваем под твой бэкенд (res.data.data.categories или напрямую массив)
      return res.data.data.categories || res.data.data || []
    } catch (error: any) {
      console.error('[CategorySlice] Error:', error)
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories')
    }
  }
)

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearCategoriesState: (state) => {
      state.categories = []
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getCategories.fulfilled, (state, action: PayloadAction<CategoryItem[]>) => {
        state.loading = false
        state.categories = action.payload
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export const { clearCategoriesState } = categorySlice.actions
export default categorySlice.reducer