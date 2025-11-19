
import React, { useState } from "react";
import TextInput from "./TextInput";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const emailValid = /\S+@\S+\.\S+/.test(email);
  const formValid = name && emailValid && password;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      JSON.stringify({ name, email, password }, null, 2)
    );
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="section">
      <h2>Signup Form</h2>

      <form onSubmit={handleSubmit}>
        <TextInput label="Name" value={name} onChange={setName} />
        <TextInput label="Email" value={email} onChange={setEmail} />
        <TextInput label="Password" type="password" value={password} onChange={setPassword} />

        {!emailValid && email && <p className="error">Invalid email format</p>}

        <button type="submit" disabled={!formValid}>Submit</button>
        <button type="button" onClick={clearForm}>Clear</button>
      </form>
    </div>
  );
}
