import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../reducer/ProductSlice'
import categoryReducer from '../reducer/CategorySlice';
import brandReducer from '../reducer/BrandSlice';
export const store = configureStore({
  reducer: {
    products: productReducer,
    categories: categoryReducer,
    brands: brandReducer
    
  },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;