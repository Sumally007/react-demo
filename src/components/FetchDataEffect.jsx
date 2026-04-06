import React, { useEffect, useState } from 'react'

const FetchDataEffect = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        async function getData() {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();

            if (data && data.length) setData(data)
        }

        getData();

    }, []);
    return (
        <div>
            <h1>First Post Title:</h1>
            {data.lenght > 0 ? <h2>{post[0].title}</h2> : <p>Loading....</p>}
        </div>
    )
}

export default FetchDataEffect