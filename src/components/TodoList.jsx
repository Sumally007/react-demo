import React, { useState } from 'react'

const TodoList = () => {
    // initializing empty array for storing lists
    const [todos, setTodos] = useState([]);
    // initializing empty string for the input field
    const [inputValue, setInputValue] = useState("")

    // this will add the input value to the array state as a list(todos)
    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== "") {
            setTodos([...todos, inputValue]);
            setInputValue("");
        }
    }
    // this capture the input value and update it into the input state
    const handleChange = (e) => {
        setInputValue(e.target.value)
        // console.log("typed")
        // console.log(e)

    }



    return <div>
        <h1>Todo List</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={inputValue} placeholder='Add a new Todo' onChange={handleChange} />
            <button type="submit">Add Todo</button>
        </form>

        {/* this is how we render the each todo lists when the form is submited */}
        <ol>
            {todos.map((todo, index) => (
                <li key={index}>{todo}</li>
            ))}
        </ol>
    </div>

}

export default TodoList;