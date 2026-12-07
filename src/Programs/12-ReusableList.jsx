function List({ items, keyField, labelField }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item[keyField]}>
          <span>{item[labelField]}</span>
        </li>
      ))}
    </ul>
  );
}
const students = [
  { id: 1, name: "Priya" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Anita" },
  { id: 4, name: "Rahul" },
];
const courses = [
  { code: "RJS", title: "React JS" },
  { code: "NJS", title: "Node JS" },
  { code: "MDB", title: "MongoDB" },
];
function App() {
  return (
    <div>
      <h3>Students</h3>
      <List items={students} keyField="id" labelField="name" />
      <h3>Courses</h3>
      <List items={courses} keyField="code" labelField="title" />
      <h3>Batches</h3>
      <List items={[]} keyField="id" labelField="name" />
    </div>
  );
}
export default App;
