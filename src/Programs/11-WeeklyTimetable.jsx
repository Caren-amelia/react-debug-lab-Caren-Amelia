import { Fragment } from "react";
const timetable = {
Mon: "React JS",
Tue: "Node JS",
Wed: "MongoDB",
Thu: "Express",
Fri: "Project",
};
function Timetable() {
const total = timetable.length;
return (
<div>
<p>{total} classes this week</p>
<dl>
{timetable.map(([day, subject]) => (
<>
<dt>{day}</dt>
<dd>{subject}</dd>
</>
))}
</dl>
</div>
);
}
function App() {
return <Timetable />;
}
export default App;