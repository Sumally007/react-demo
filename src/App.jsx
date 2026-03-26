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
import { useState } from "react";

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
//     {movies.map(m => (
//       <li key={Math.random()}>{m.title}</li>
//     ))}

//     <button onClick={handleClick}>Change Name</button>
//   </section>)
// }

import React from 'react'

// sharing the state to another component
import ComponetOne from "./components/ComponetOne";
import ComponentTwo from "./components/ComponentTwo";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <section>
      <ComponetOne count={count} onClickHandler={() => setCount(count + 1)} />
      <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)} />
    </section>
  )
}

export default App;

