import { useState, useEffect } from "react";
import "./EditUserModel.css";

export default function EditUserModal({ user, onUpdate, close }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  if (!user) return null;

  const submitHandler = (e) => {
    e.preventDefault();
    onUpdate(user.id, { name, email });
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>Edit User</h2>

        <form onSubmit={submitHandler}>

          <input
            className="modal-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="modal-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="modal-actions">

            <button className="update-btn">
              Update
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={close}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}