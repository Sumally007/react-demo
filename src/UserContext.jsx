// this is how we import the createContext and useState hook from the react libr
import { createContext, useState } from "react";

// This is how we define or create our context and store it inside a variable, that will hold all of transfered data
const UserContext = createContext()

// it a function that do a heavy job
const UserProvider = ({ children }) => {
    // initilizing the user name using useState
    const [user, setUser] = useState({ name: "John Doe" })

    // defining a function to change the user name
    const updateUser = (newName) => {
        setUser({ name: newName })
    }

    return <UserContext.Provider value={{ user, updateUser }} >
        {children}
    </UserContext.Provider>

    console.log(`${children}`)
}

export { UserContext, UserProvider };