function List({ items, keyField, labelField }) {
return (
<ul>
{items.map((item) => (
<li>
<span key={item[keyField]}>{item[labelField]}</span>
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
<List items={students} keyField="name" labelField="name" />
<h3>Courses</h3>
<List items={courses} keyField="code" labelField="title" />
<h3>Batches</h3>
<List keyField="id" labelField="name" />
</div>
);
}
export default App;