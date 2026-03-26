import React from 'react'

const Greeting = ({ timeOfDay }) => {
    return (
        <div>
            {timeOfDay === "morning" ? (<h1>Good morning</h1>) : (<h1>Good afternnon!</h1>)}

        </div>
    )
}

export default Greeting