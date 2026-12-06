function EnquiryForm() {
  return (
    <form className="form">
      <label htmlFor="name">Name</label>
      <input id="name" type="text" placeholder="Your name" />
      <label htmlFor="course">Course</label>
      <input id="course" type="text" defaultValue="React JS" />
      <button type="button" disabled={false}>
        Send enquiry
      </button>
    </form>
  );
}
function App() {
  return <EnquiryForm />;
}
export default App;
