import React, { useEffect, useState } from 'react'

const DataFetching = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        async function getData() {

            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();

            if (data && data.length) setData(data)
        }

        getData();
    })
    return (
        <div>

            <ul>
                {data.map((item, index) => (
                    <section key={index}>
                        <li>
                            <h1>{item.title}</h1>
                            <p>{item.body}</p>
                        </li>

                    </section>
                ))}
            </ul>

        </div>
    )
}

export default DataFetching