const Course = ({ course }) => {
  return (
    <>
      {course.map((courseContents) => {
        return (
          <div key={courseContents.id}>
            <Header course={courseContents} />
            <Content courseParts={courseContents.parts} />
            <Total courseParts={courseContents.parts} />
          </div>
        );
      })}
    </>
  );
};

const Header = ({ course }) => {
  return (
    <>
      <h2>{course.name}</h2>
    </>
  );
};

const Content = ({ courseParts }) => {
  return (
    <>
      {courseParts.map((part) => (
        <Part key={part.id} parts={part} />
      ))}
    </>
  );
};

const Part = ({ parts }) => {
  return (
    <p>
      {parts.name} {parts.exercises}
    </p>
  );
};

const Total = ({ courseParts }) => {
  const exercises = courseParts.map(
    (courseExercises) => courseExercises.exercises,
  );
  const total = exercises.reduce(
    (value, currentValue) => value + currentValue,
    0,
  );

  return (
    <p>
      <strong>total of {total} exercises</strong>
    </p>
  );
};

export default Course;
