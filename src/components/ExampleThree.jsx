import React, { useState, useEffect } from 'react'
// HOW IT WORKS
// On Load: Your useState initializer checks localStorage to see if a name exists.
// User Types: handleChange updates the name state.
// The Sync: Because name changed, useEffect triggers and saves that new name back to localStorage.

const ExampleThree = () => {
    // Providing the state
    const [name, setName] = useState(() => {
        // setting a name to a local storage
        const savedName = localStorage.getItem('name');
        return savedName ? JSON.parse(savedName) : '';
    })

    // useEffect(): tells React: "After you finish rendering the component and showing it to the user, run this extra function
    //[name]: The effect only runs when the value of name changes.
    useEffect(() => {
        localStorage.setItem("name", JSON.stringify(name))
    }, [name])

    // capture what a user types into an input field and update the application's "state" in real-time
    const handleChange = (event) => {
        setName(event.target.value)
    }

    const handleClear = () => {
        setName("");
    }

    return (
        <div>
            <h1>Your Name: {name}</h1>
            <input type="text" value={name} onChange={handleChange} placeholder='Enter your name' />
            <button onClick={handleClear}>Clear Name</button>
        </div>
    )
}

export default ExampleThree