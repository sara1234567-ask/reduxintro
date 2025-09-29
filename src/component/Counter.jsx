import { useSelector, useDispatch } from "react-redux"
import { increment, decrement,incrementByAmount } from "../features/counter/counterSlice"



function Counter() {
    const value = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()


  return (
    <>
      <div>
        <h3>Value: {value}</h3>
        <button onClick={() =>{
            dispatch(decrement())}}>
                -
        </button>
        <button onClick={() =>{
            dispatch(increment())}}>
                +
        </button>
        <button onClick={() =>{
            dispatch(incrementByAmount(5))}}>
                +5
        </button>

      </div>
    </>
  )
}

export default Counter
