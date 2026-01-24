import { useAppDispatch, useAppSelector } from "../store/hooks";
import { 
  increment, 
  decrement, 
  incrementByAmount, 
  reset 
} from "../store/slices/counterSlice";

const CounterPage = () => {
  // 1. Grab the current count from the Redux store
  const count = useAppSelector((state) => state.counter.value);
  
  // 2. Get the dispatch function to send actions
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center w-full max-w-sm">
        <h1 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
          Redux Counter
        </h1>
        
        {/* Displaying the State */}
        <div className="text-6xl font-black text-blue-600 mb-8">
          {count}
        </div>

        {/* Dispatching Actions */}
        <div className="flex gap-4 justify-center mb-6">
          <button
            onClick={() => dispatch(decrement())}
            className="w-14 h-14 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-2xl font-bold transition-all"
          >
            -
          </button>
          
          <button
            onClick={() => dispatch(increment())}
            className="w-14 h-14 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-full text-2xl font-bold transition-all shadow-lg shadow-blue-200"
          >
            +
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => dispatch(incrementByAmount(5))}
            className="w-full py-2 px-4 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition-colors"
          >
            Add +5 (Payload Action)
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="w-full py-2 px-4 text-gray-400 text-sm hover:text-red-500 transition-colors"
          >
            Reset Counter
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterPage;

