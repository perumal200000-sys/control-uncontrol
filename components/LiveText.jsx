
import React, { useState } from "react";
import TextInput from "./TextInput";

export default function LiveText() {
  const [text, setText] = useState("");

  return (
    <div className="section">
      <h2>Live Text Preview</h2>
      <TextInput label="Type something:" value={text} onChange={setText} />
      <p><strong>Preview:</strong> {text}</p>
    </div>
  );
}
