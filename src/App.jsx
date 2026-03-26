import Card from "./components/Card";
import Greet from "./components/Greet";
import Person from "./components/Person";
import Product from "./components/Product";
import ProductInfo from "./components/ProductInfo";
import ProductList from "./components/ProductList";
import UserList from "./components/UserList";

const App = () => {


  return (
    // {/* <Greet />
    //   <ProductInfo />
    //   <UserList /> */}
    //   {/* <ProductList /> */ }
    <div>

      {/* <User
        img="https://avatars.githubusercontent.com/u/85052811?v=4"
        name="HuXn WebDev"
        age={22}
        isMarried={false}
        hobbies={["coding", "Reading", "Sleeping"]}
      /> */}
      <Person name="HuXn" age={22} />
      <Product name="Iphone" price={30000} />
      <Card>
        <h1>Card 1</h1>
        <p>this is the first Card</p>
      </Card>
      <Card>
        <h1>Card 2</h1>
        <p>this is the second Card</p>
      </Card>
      <Card>
        <h1>Card 3</h1>
        <p>this is the third Card</p>
      </Card>
    </div>

  )
}

const User = ({ img, name, age, isMarried, hobbies }) => {
  return (
    <section>
      <img src={img} alt={name} width={200} />
      <h1>Name: {name}</h1>
      <h2>Age: {age}</h2>
      <h3>Is married: {isMarried}</h3>
      <h4>Hobbies: {hobbies}</h4>
    </section>
  )
}

export default App;