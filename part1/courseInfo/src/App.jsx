const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        "name": 'Fundamentals of React',
        "exercises": 10
      },
      {
        "name": 'Using props to pass data',
        "exercises": 7
      },
      {
        "name": 'State of a component',
        "exercises": 14
      }
    ]
}

  return (
    <div>
      <Header course = {course.name}/>
      <Content course = {course.parts} />
      <Total course = {course.parts} /> 
    </div>
  )
}

const Header = (props) => {
  return (
    <h1> {props.course} </h1>
  );
}

const Content = (props) => {

  return (
    <div>
      <Part name = {props.course[0].name} exercises = {props.course[0].exercises} />  
      <Part name = {props.course[1].name} exercises = {props.course[1].exercises} /> 
      <Part name = {props.course[2].name} exercises = {props.course[2].exercises} />     
    </div>
  );
}

const Part = (props) => {
  return (
  <p> {props.name} {props.exercises}</p>
  );
}

const Total = (props) => {

  return (
    <p> Total number of course exercises is {props.course[0].exercises + props.course[1].exercises + props.course[2].exercises} </p>
  );

}

export default App