function Panel({ title, children }) {
  return (
    <div className="panel">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
function Greeting({ name, role = "Student" }) {
  return (
    <p>
      Welcome {name.toUpperCase()} ({role})
    </p>
  );
}
function App() {
  return (
    <Panel title="Today's attendance">
      <Greeting name="Priya" />
      <Greeting name="Guest" role="Trainer" />
    </Panel>
  );
}
export default App;
