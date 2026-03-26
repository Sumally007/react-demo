import React from 'react'


// const Weather = ({ temperature }) => {
//     return (
//         <div>
//             {temperature < 15 ? (
//                 <p>It's cold outside</p>
//             ) : temperature <= 25 ? (
//                 <p>It's nice outside</p>
//             ) : (
//                 <p>It's hot outside</p>
//             )}
//         </div>
//     )
// }

// const MessageNice = () => <h1>It's nice outside</h1>
// const MessageCold = () => <h1>It's cold outside</h1>
// const MessageHot = () => <h1>It's hot outside</h1>

const Weather = ({ temperature }) => {
    // return (
    //     <div>
    //         {temperature < 15 ? (
    //             <MessageCold />
    //         ) : temperature <= 25 ? (
    //             <MessageNice />
    //         ) : (
    //             <MessageHot />
    //         )}

    //     </div>
    // )

    if (temperature < 15) {
        return <h1>It's cold outside!</h1>
    } else if (temperature >= 15 && temperature <= 25) {
        return <h1>It's nice outside</h1>
    } else if (temperature > 25) {
        return <h1>It's hot outside</h1>
    }
}

export default Weather