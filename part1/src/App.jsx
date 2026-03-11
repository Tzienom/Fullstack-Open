import { useState } from "react";
import Array from "./arrays";
import NestedFunction from "./NestedFunc";

const Hello = ({ name, age }) => {
  const bornYear = () => new Date().getFullYear() - age;

  return (
    <div>
      <p>
        Hello, {name}! You are {age} years old.
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  );
};

const Display = ({ counter }) => <div>{counter}</div>;

export const Button = ({ onClick, text }) => (
  <button onClick={onClick}>{text}</button>
);

const App = () => {
  const [counter, setCounter] = useState(0);
  console.log("rendering with counter value", counter);

  const [clicks, setClicks] = useState({
    left: 0,
    right: 0,
  });

  const handleLeftClick = () => setClicks({ ...clicks, left: clicks.left + 1 });

  const handleRightClick = () =>
    setClicks({ ...clicks, right: clicks.right + 1 });

  const increaseByOne = () => {
    console.log("increasing, value before", counter);
    setCounter(counter + 1);
  };
  const decreaseByOne = () => {
    console.log("decreasing, value before", counter);
    setCounter(counter - 1);
  };
  const setToZero = () => {
    console.log("resetting to zero, value before", counter);
    setCounter(0);
  };

  const name = "Peter";
  const age = 10;

  const friends = [
    { name: "Peter", age: 4 },
    { name: "Maya", age: 10 },
  ];

  const cars = ["Ferrari", "Toyota", "Audi"];

  return (
    <>
      <h1>Greetings</h1>
      <Hello name="George" age={24 + 10} />
      <Hello name={name} age={age} />

      <p>{friends[1].name}</p>
      <p>{cars}</p>
      <Display counter={counter} />
      <Button onClick={increaseByOne} text="plus" />
      <Button onClick={setToZero} text="zero" />
      <Button onClick={decreaseByOne} text="minus" />

      <div>
        {clicks.left}
        <Button onClick={handleLeftClick} text="left" />
        <Button onClick={handleRightClick} text="right" />
        {clicks.right}
      </div>

      <div>
        <p>Arrays</p>
        <Array />
      </div>

      <div>
        <p>Nested Function</p>
        <NestedFunction />
      </div>
    </>
  );
};

export default App;
