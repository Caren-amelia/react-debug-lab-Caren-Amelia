function Header({ title }) {
  return <h2>{title}</h2>;
}
function Sidebar({ menu }) {
  return (
    <ul>
      {menu.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  );
}
function Footer() {
  return <footer>© AchieversIT</footer>;
}
function App() {
  return (
    <div className="layout">
      <Header title="Student Dashboard" />
      {/* TO DO: add notifications here later */}
      <Sidebar menu={["Home", "Courses", "Results"]} />
      <Footer />
    </div>
  );
}
export default App;
