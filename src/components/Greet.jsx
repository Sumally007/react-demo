import React from 'react'

const Greet = () => {
    const greet = "Hello";
    const date = new Date();

    return (
        <div>
            <h1>{greet}</h1>
            <p>Data: {date.getDate()}</p>
        </div>
    )
}

export default Greet