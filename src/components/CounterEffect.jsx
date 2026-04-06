import React, { useEffect, useState } from 'react'

const CounterEffect = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `The count is ${count}`
    }, [count])

    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Count</button>
        </div>
    )
}

export default CounterEffect