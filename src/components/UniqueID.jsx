import React, { useId } from 'react'

const UniqueID = () => {

    // it is used to generate unique ids
    const id = useId();

    return (
        <div>

            <label htmlFor={`${id}-email`}>Email</label>

            <input type="email" id={`${id}-email`} />

            <br />

            <label htmlFor={`${id}-password`}>Password</label>

            <input type="email" id={`${id}-password`} />
        </div>
    )
}

export default UniqueID