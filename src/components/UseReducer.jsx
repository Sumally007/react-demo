import React, { useReducer } from 'react'

const initialState = { count: 0 };

// this define what state value and how are we going to change that value, it allows us to set some sort of rules that will be used inside the dispatch to change the state value
const reducer = (state, action) => {
    switch (action.type) {

        case "increment":
            return {
                ...state, count: state.count + 1
            }

        case "decrement":
            return { ...state, count: state.count - 1 }

        case "reset":
            return { ...state, count: 0 }

        default:
            return state;
    }
}

const UseReducer = () => {

    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <button onClick={() => dispatch({ type: "increment" })}>+</button>

            <button onClick={() => dispatch({ type: "decrement" })}>-</button>

            <button onClick={() => dispatch({ type: "reset" })}>Reset</button>

            <h1>Count: {state.count}</h1>
        </div>
    )
}

export default UseReducer