const Hello = (props) => {
  console.log(props);

  return (
    <div>
      <p>
        Hello, {props.name}! You are {props.age} years old.
      </p>
    </div>
  );
};

const App = () => {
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
    </>
  );
};

export default App;
