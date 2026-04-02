import React, { useState } from 'react'

const Profile = () => {
    const [profile, setProfile] = useState({
        name: "",
        age: "",
    })


    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prevprofile => ({
            ...prevprofile,
            [name]: value,
        }))
    }

    return (
        <div>
            <h1>Profil Information</h1>
            <h1>Your Name is {profile.name}</h1>
            <h1>your age is {profile.age}</h1>
            <input type="text" name='name' value={profile.name} onChange={handleChange} />
            <br></br>
            <br></br>
            <input type="number" name='age' value={profile.age} onChange={handleChange} />
        </div>
    )
}

export default Profile