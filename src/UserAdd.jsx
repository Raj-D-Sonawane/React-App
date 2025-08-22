import { useState } from "react";
import "./UserAdd.css"; // Import CSS file

function UserAdd() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const createUsers = async () => {
    console.log(name, age, email);
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, email }),
    });
    response = await response.json();
    if (response) {
      alert("User added successfully!");
      setName("");
      setAge("");
      setEmail("");
    }
  };

  return (
    <div className="form-container">
      <h1 className="form-title">Add User</h1>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter Name"
        className="form-input"
      />
      <input
        type="text"
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder="Enter Age"
        className="form-input"
      />
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter Email"
        className="form-input"
      />
      <button onClick={createUsers} className="form-button">
        Add User
      </button>
    </div>
  );
}
export default UserAdd;
