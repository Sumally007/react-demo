import React from 'react'
import { useRef } from "react";

const UseRef = () => {
    const inputElement = useRef(null);

    const focusInput = () => {
        inputElement.current.focus();
        inputElement.current.value = "Ismail"
    }

    return (
        <div>
            <input type="text" ref={inputElement} />
            <button onClick={focusInput}>Focus & Write Ismail</button>
        </div>
    )
}

export default UseRef