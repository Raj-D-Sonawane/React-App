import { useState } from "react";

export default function Vali() {
  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");

  const [password, setPassword] = useState("");
  const [passwordErr, setPasswordErr] = useState("");

  const handleNAme = (event) => {
    console.log(event.target.value);
    if (event.target.value.length > 5) {
      setNameErr("Name should not be more than 5 characters");
    } else {
      setNameErr("");
    }
  };
  const handlePass = (event) => {
    console.log(event.target.value);
    if (event.target.value.length > 5) {
      setPasswordErr("Name should not be more than 5 characters");
    } else {
      setPasswordErr("");
    }
  };
  return (
    <div>
      <input type="text" onChange={handleNAme} placeholder="Enter Name" />
      <span style={{ color: "red" }}>{nameErr}</span>
      <input
        type="password"
        onChange={handlePass}
        placeholder="Enter Password"
      />
      <span style={{ color: "red" }}>{passwordErr}</span>
      <button>Login</button>
    </div>
  );
}
