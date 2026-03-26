import React from 'react'

const UserStatus = ({ loggedIn, isAdmin }) => {
    // let message;

    // if (loggedIn && isAdmin === true) {
    //     return message = "Welcom Admin!";
    // }
    // else {
    //     return message = "Welcom User";
    // }
    // return (
    //     <div>
    //         {/* {message} */}

    //         {loggedIn && isAdmin && <h1>Welcom Admin!</h1>}
    //         {loggedIn && !isAdmin && <h1>Welcom User! </h1>}
    //     </div>
    // )
    if (loggedIn && isAdmin) {
        return <h1>Welcom Admin!</h1>
    }
    else {
        return <h1>Welcom User! </h1>;
    }

}

export default UserStatus