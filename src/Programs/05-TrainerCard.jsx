function Badge({ label }) {
  return <span className="badge">{label}</span>;
}
function TrainerCard() {
  const trainer = {
    name: "Anita Rao",
    experience: 8,
    skills: ["React", "Node"],
  };
  return (
    <div className="card">
      <h3>{trainer.name}</h3>
      <p>Experience: {trainer.experience} years</p>
      <p>Skills: {trainer.skills.join(", ")}</p>
      <Badge label="Mentor" />
    </div>
  );
}
function App() {
  return <TrainerCard />;
}
export default App;
