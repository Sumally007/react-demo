import React, { useEffect } from 'react'

const BasicEffect = () => {
    useEffect(() => {
        console.log("The componet has mount")
    }, [])
    return (
        <div>
            <h1>Component Mount</h1>
        </div>
    )
}

export default BasicEffect