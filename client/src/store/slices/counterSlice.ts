import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Define the shape of our state
interface CounterState {
  value: number;
}

// Set the initial value
const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

// Export actions for components to use
export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

// Export the reducer for the store
export default counterSlice.reducer;