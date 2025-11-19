
import React from "react";

export default function TextInput({ label, value, onChange, type="text" }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
