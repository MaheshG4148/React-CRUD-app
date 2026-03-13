import { useState } from "react";
import "./UserForm.css";

export default function UserForm({ onAdd }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!name || !email) return;

    onAdd({ name, email });

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={submitHandler} className="form">

      <input
        className="input"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button className="add-btn">
        Add
      </button>

    </form>
  );
}