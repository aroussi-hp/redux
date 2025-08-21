import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'
import { moviesSlice } from './moviesslices'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    movies:moviesSlice
  },
})