// this let us access the data from the context
import { useContext } from "react";

// this define from which contect we want to get the data 
import { UserContext } from "../UserContext";

const UserProfile = () => {

    // and this is how we can access the data from our context 
    const { user } = useContext(UserContext)

    return (
        <div>
            <h1>User Profile</h1>
            <p>Name: {user.name}</p>
        </div>
    )
}

export default UserProfile;