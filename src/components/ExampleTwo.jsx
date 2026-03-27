import { useState } from "react"

const ExampleTwo = () => {
    const [randomNumber, setRandomNumber] = useState(() =>
        Math.floor(Math.random() * 100)
        // const random = Math.floor(Math.random() * 100)
        // return random;
    )

    const generateRandomNumber = () => {
        const random = Math.floor(Math.random() * 100)
        return setRandomNumber(random);
    }
    return (
        <div>
            <h1>randomNumber: {randomNumber}</h1>
            <button onClick={generateRandomNumber}>Generate New Number</button>
        </div>
    )
}

export default ExampleTwo