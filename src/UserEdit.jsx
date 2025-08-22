import { useEffect, useState } from "react";
import { useParams } from "react-router";
import "./UseEdit.css";

function UserEdit() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const { id } = useParams();

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    const url = "http://localhost:3000/users/" + id;
    let response = await fetch(url);
    response = await response.json();
    setName(response.name);
    setAge(response.age);
    setEmail(response.email);
  };

  const updateUser = async () => {
    const url = "http://localhost:3000/users/" + id;
    await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, email }),
    });
    alert("User updated successfully!");
  };

  return (
    <div className="edit-container">
      <h1 className="edit-title">Edit User</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
        className="edit-input"
      />
      <input
        type="text"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter Age"
        className="edit-input"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
        className="edit-input"
      />
      <button onClick={updateUser} className="edit-button">
        Update User
      </button>
    </div>
  );
}

export default UserEdit;
