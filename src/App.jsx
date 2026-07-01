// import Card from "./components/Card";
// import Greet from "./components/Greet";
// import Person from "./components/Person";
// import Product from "./components/Product";
// import ProductInfo from "./components/ProductInfo";
// import ProductList from "./components/ProductList";
// import UserList from "./components/UserList";

// import IconComponent from "./components/IconComponent";
// import ProfileCard from "./components/ProfileCard";
// import StyleCard from "./components/StyleCard";

// import Greeting from "./components/Greeting";
// import UserStatus from "./components/UserStatus";
// import Weather from "./components/Weather";

// const ValidPassword = () => <h1>The password is valid</h1>

// const InvalidPassword = () => <h1>The password is invalid</h1>

// const Password = ({ isValid }) =>
//   // if (isValid) {
//   //   return <ValidPassword />
//   // }
//   // return <InvalidPassword />
//   isValid ? <ValidPassword /> : <InvalidPassword />;

// const App = () => {


//   return (
//     // {/* <Greet />
//     //   <ProductInfo />
//     //   <UserList /> */}
//     //   {/* <ProductList /> */ }
//     <div>
//       <section>
//         <Password isValid={true} />
//       </section>
//     </div>

//       {/* <User
//         img="https://avatars.githubusercontent.com/u/85052811?v=4"
//         name="HuXn WebDev"
//         age={22}
//         isMarried={false}
//         hobbies={["coding", "Reading", "Sleeping"]}
//       /> */}
//       {/* <Person name="HuXn" age={22} />
//       <Product name="Iphone" price={30000} />
//       <Card>
//         <h1>Card 1</h1>
//         <p>this is the first Card</p>
//       </Card>
//       <Card>
//         <h1>Card 2</h1>
//         <p>this is the second Card</p>
//       </Card>
//       <Card>
//         <h1>Card 3</h1>
//         <p>this is the third Card</p>
//       </Card> */}



//   )
// }

// // const User = ({ img, name, age, isMarried, hobbies }) => {
// //   return (
// //     <section>
// //       <img src={img} alt={name} width={200} />
// //       <h1>Name: {name}</h1>
// //       <h2>Age: {age}</h2>
// //       <h3>Is married: {isMarried}</h3>
// //       <h4>Hobbies: {hobbies}</h4>
// //     </section>
// //   )
// // }

// export default App;

// const Cart = () => {
//   const items = ["wireless Earbuds", "Power Bank", "New SSD", "T-shart"];

//   return (
//     <div>
//       <h1>Cart</h1>
//       {items.length > 0 && <h2>You have {items.length} items in your Cart</h2>}

//       <ul>
//         <h4>Products</h4>

//         {items.map((item) => (
//           <li key={Math.random()}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }


// const App = () => {
//   return (
//     <div>
//       {/* <Cart /> */}
//       <Weather temperature={2} />
//       <UserStatus
//         loggedIn={true}
//         isAdmin={false}
//       />
//       <Greeting timeOfDay="morning" />
//     </div>
//   )
// }

// import { FaComputer } from "react-icons/fa6";
// import { FaCartArrowDown } from "react-icons/fa";
// import React from 'react';
// import "./index.css";

// const App = () => {
//   return (
//     <section>
//       <FaCartArrowDown />
//       <FaComputer />
//     </section >
//   )
// }

// const App = () => {
//   return (
//     <section>
//       <StyleCard />
//       <ProfileCard />
//       <IconComponent />
//     </section >
//   )
// }

// import React from 'react'
// import { useState } from "react";

// const Button = () => {
//   const handleClick = () => console.log(Math.round(Math.random() * 10))
//   return <button onClick={handleClick}>Click</button>
// }

// const Copy = () => {
//   const copyHandler = () => {
//     console.log("Stop stealing my content");
//   }

//   function moveHandler() {
//     alert("Mouse move event fired");
//     console.log("Mouse move event fired");
//   }

//   return (
//     <p onMouseMove={moveHandler} onCopy={copyHandler}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas minima facilis laudantium ea aliquid dolores. Tempora voluptates, soluta hic nisi blanditiis quae nemo sit, distinctio, iste sint enim delectus culpa?</p>
//   )
// }


// const App = () => {
//   return (
//     <section>
//       <Button />
//       <Copy />
//     </section>
//   )
// }

// const App = () => {
//   const [count, setCount] = useState(0);

//   const increment = () => setCount(count + 1);
//   const decrement = () => setCount(count - 1);

//   const [friends, setFriends] = useState(["Alex", "John"]);

//   const addOneFriend = () => setFriends([...friends, "Ismail"])
//   const removeFriend = () => setFriends([friends.filter((f) => f !== "John")])

//   const updateOneFriend = () => {
//     setFriends(friends.map((f) => f === "Alex" ? "Alex Smith" : f));
//   }

//   return (
//     <section>
//       <h1>{count}</h1>
//       <button onClick={increment}>+</button>
//       <button onClick={decrement}>-</button>

//       {friends.map((f) => (
//         <ul key={Math.random()}>
//           <li >{f}</li>
//         </ul>

//       ))}

//       <button onClick={addOneFriend}>New Friend</button>
//       <button onClick={removeFriend}>Remove one Friend</button>
//       <button onClick={updateOneFriend}>Update one Friend</button>
//     </section>
//   )
// }

// updating object
// const App = () => {
//   const [movie, setMovie] = useState({
//     title: "Equalizer 3",
//     ratings: 7,
//   })

//   // this is how we update the object using event handler
//   const handleClick = () => setMovie({ ...movie, ratings: 5 })
//   // const copyMovie = {
//   //   ...movie,
//   //   ratings: 5
//   // }

//   // setMovie(copyMovie)

//   return <section>
//     <h1>Title: {movie.title}</h1>
//     <p>Ratings: {movie.ratings}</p>
//     <button onClick={handleClick}>Change Rating</button>
//   </section>
// }

// updating array of object
// const App = () => {
//   const [movies, setMovies] = useState([
//     { id: 1, title: "Spider Man", ratings: 3 },
//     { id: 2, title: "Superman", ratings: 6 },
//   ])

//   const handleClick = () => {

//     // this is how we change the object in the state
//     setMovies(
//       movies.map((m) => (m.id === 1 ? { ...movies, title: "John Wick 5" } : m))
//     );
//   }

//   return (<section>
//     {/* this is how we itarate and render the state */}
// {movies.map(m => (
//   <li key={Math.random()}>{m.title}</li>
// ))}

// <button onClick={handleClick}>Change Name</button>
//   </section>)
// }

// import React from 'react'

// // sharing the state to another component
// import ComponetOne from "./components/ComponetOne";
// import ComponentTwo from "./components/ComponentTwo";

// const App = () => {
//   const [count, setCount] = useState(0);

//   return (
//     <section>
//       <ComponetOne count={count} onClickHandler={() => setCount(count + 1)} />
//       <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)} />
//     </section>
//   )
// }

// passing arrow function or normal function as our initial value
// import React from 'react'
// import ExampleOne from "./components/ExampleOne";
// import React, { useState } from 'react'

// const ExampleOne = () => {
//     const [count, setCount] = useState(() => {
//       // here is how we initialize our value in callback function
//         const initialCount = 10;
//         return initialCount;
//     });

//     const increment = () => {
//         setCount((prevCount) => prevCount + 1)
//     }
//     return (
//         <div>
//             <h1>Count: {count}</h1>
//             <button onClick={increment}>Click Here</button>
//         </div>
//     )
// }

// const App = () => {
//   return (
//     <div>
//       <ExampleOne />
//     </div>
//   )
// }


// export default App;

// import React from 'react'
// import ExampleTwo from './components/ExampleTwo'
// // initialize a random number
// const ExampleTwo = () => {
//     const [randomNumber, setRandomNumber] = useState(() =>
//         Math.floor(Math.random() * 100)
//         // const random = Math.floor(Math.random() * 100)
//         // return random;
//     )

//     const generateRandomNumber = () => {
//         const random = Math.floor(Math.random() * 100)
//         return setRandomNumber(random);
//     }
//     return (
//         <div>
//             <h1>randomNumber: {randomNumber}</h1>
//             <button onClick={generateRandomNumber}>Generate New Number</button>
//         </div>
//     )
// }

// const App = () => {
//   return (
//     <div>
//       <ExampleTwo />
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import ExampleThree from './components/ExampleThree'

// UPDATING IN LOCALSTORAGE
// import React, { useState, useEffect } from 'react'
// // HOW IT WORKS
// // On Load: Your useState initializer checks localStorage to see if a name exists.
// // User Types: handleChange updates the name state.
// // The Sync: Because name changed, useEffect triggers and saves that new name back to localStorage.

// const ExampleThree = () => {
//     // Providing the state
//     const [name, setName] = useState(() => {
//         // setting a name to a local storage
//         const savedName = localStorage.getItem('name');
//         return savedName ? JSON.parse(savedName) : '';
//     })

//     // useEffect(): tells React: "After you finish rendering the component and showing it to the user, run this extra function
//     //[name]: The effect only runs when the value of name changes.
//     useEffect(() => {
//         localStorage.setItem("name", JSON.stringify(name))
//     }, [name])

//     // capture what a user types into an input field and update the application's "state" in real-time
//     const handleChange = (event) => {
//         setName(event.target.value)
//     }

//     const handleClear = () => {
//         setName("");
//     }

//     return (
//         <div>
//             <h1>Your Name: {name}</h1>
//             <input type="text" value={name} onChange={handleChange} placeholder='Enter your name' />
//             <button onClick={handleClear}>Clear Name</button>
//         </div>
//     )
// }

// export default ExampleThree

// const App = () => {
//   return (
//     <div>
//       <ExampleThree />
//     </div>
//   )
// }

// export default App

import React, { createContext } from 'react'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import Profile from './components/Profile'
import ShoppingList from './components/ShoppingList'
import CopyInput from './CopyInput'
import Switcher from './components/Switcher'
import UseEffect from './components/UseEffect'
import DataFetching from './components/DataFetching'
import BasicEffect from './components/BasicEffect'
import CounterEffect from './components/CounterEffect'
import FetchDataEffect from './components/FetchDataEffect'
import ComponentA from './components/ComponentA'
import UserProfile from './components/UserProfile'
import { UserProvider } from './UserContext'
import UpdateUser from './components/UpdateUser'
import UseReducer from './components/UseReducer'
import CounterR from './components/CounterR'
import UseRef from './components/UseRef'
import FocusInput from './components/FocusInput'
import Timer from './components/Timer'
import CustomHook from './components/CustomHook'
import UniqueID from './components/UniqueID'
export const Data = createContext();
export const Data1 = createContext();

const App = () => {
  const name = "Imran";
  const age = 13;
  return (
    <div>
      {/* <Counter />
      <TodoList />
      <Profile />
      <CopyInput />
      <Switcher />
      <UseEffect />
      <DataFetching />
      <BasicEffect />
      <CounterEffect />
      <FetchDataEffect />
      <ShoppingList /> 

      <Data.Provider value={name}>
        <Data1.Provider value={age}>

          <ComponentA />
        </Data1.Provider>

      </Data.Provider>

      <UserProvider>
        <UserProfile />
        <UpdateUser />
      </UserProvider>
      <UseReducer />
      <CounterR />
      <UseRef />
      <FocusInput />
      <Timer />
      <CustomHook />
      */}
      <UniqueID />
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam eaque accusamus laboriosam harum, sapiente itaque, dolor sunt fugiat, impedit id neque deleniti nesciunt maxime. Alias dolorum aliquid voluptatum quia molestias.</p>
      <UniqueID />
    </div>
  )
}

export default App