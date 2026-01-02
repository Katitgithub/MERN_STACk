import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [contacts, setContacts] = useState([]);
  const [success, setSuccess] = useState("");
  useEffect(() => {
    fetchContacts();
  }, []);
  const fetchContacts = async () => {
    const res = await fetch("http://localhost:5000/contacts");
    const data = await res.json();
    setContacts(data);
  };
  const validate = (name, value) => {
    let error = "";
    if (name === "name" && !value) error = "Name is required";
    if (name === "phone" && !value) error = "Phone is required";
    if (name === "email" && value && !/\S+@\S+\.\S+/.test(value))
      error = "Invalid email";

    setErrors({ ...errors, [name]: error });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    validate(name, value);
  };

  const isFormValid =
    form.name &&
    form.phone &&
    !errors.name &&
    !errors.email &&
    !errors.phone;

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setSuccess("Contact submitted successfully!");
    setForm({ name: "", email: "", phone: "", message: "" });
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await fetch(`http://localhost:5000/contacts/${id}`, {
      method: "DELETE"
    });
    fetchContacts();
  };

  return (
    <div className="container">
      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <p className="error">{errors.name}</p>

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <p className="error">{errors.email}</p>

        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <p className="error">{errors.phone}</p>

        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />

        <button disabled={!isFormValid}>Submit</button>
      </form>

      {success && <p className="success">{success}</p>}

      <h2>Contact List</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => deleteContact(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
