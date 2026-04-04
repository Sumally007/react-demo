import React, { useState, useEffect } from 'react'

const UseEffect = () => {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (value > 0) {
            console.log("UseEffect method was fired");
            document.title = `increment ${value}`;
        }

    }, [value])


    return (
        <div>

            <h1>{value}</h1>
            <button onClick={() => setValue(value + 1)}>increment</button>
        </div>
    )
}

export default UseEffect