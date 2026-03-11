const App = () => {
  const course = "Half Stack application development";
  const parts = [
    {
      name: "Fundamentals of React",
      exercises: 10,
    },
    {
      name: "Using props to pass data",
      exercises: 7,
    },
    {
      name: "State of a component",
      exercises: 14,
    },
  ];

  return (
    <div>
      <Header course={course} />

      <Content parts={parts} />

      <Total parts={parts} />
    </div>
  );
};

const Header = (props) => {
  return (
    <div>
      <h1>{props.course}</h1>
    </div>
  );
};

const Content = (props) => {
  return (
    <div>
      <Part parts={props.parts} />
    </div>
  );
};

const Part = (props) => {
  return (
    <>
      {props.parts.map((part) => (
        <p key={part.name}>
          {part.name} - {part.exercises} exercises
        </p>
      ))}
    </>
  );
};

const Total = (props) => {
  let exercises = props.parts.map((part) => part.exercises);
  let total = 0;

  exercises.forEach((value) => {
    total += value;
  });

  return (
    <div>
      <p>Number of exercises - {total}</p>
    </div>
  );
};

export default App;
