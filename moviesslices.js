import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  name:"cat"
    

  
}

export const moviesSlice = moviesSlice({
  name: 'movies',
  initialState,
  reducers: {

  },
  },
)


// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = moviesSlice.actions

export default moviesSlice.reducer