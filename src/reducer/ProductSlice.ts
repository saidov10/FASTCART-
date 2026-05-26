import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { axiosRequest } from '../utils/token'

export interface ProductItem {
  id: number;
  productName: string;
  code: string;
  description: string;
  price: number;
  discountPrice: number;
  hasDiscount: boolean;
  quantity: number;
  weight: string;
  size: string;
  image: string;
  images: string[];
  rating: number;
  brandId: number;
  colorId: number;
  subCategoryId: number;
  categoryId: number;
  categoryName: string;
  condition?: string;
  _id?: string | number;
}

interface ProductState {
  products: ProductItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
}

export const getProducts = createAsyncThunk<ProductItem[], void, { rejectValue: string }>(
  'api/Product/get-products',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosRequest.get("api/Product/get-products")
    
      return res.data.data.products
    } catch (error: any) {
      console.error('[ProductSlice] Error:', error)
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products')
    }
  }
)

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProductsState: (state) => {
      state.products = []
      state.loading = false
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getProducts.fulfilled, (state, action: PayloadAction<ProductItem[]>) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export const { clearProductsState } = productSlice.actions
export default productSlice.reducer