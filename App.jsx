
import React from "react";
import LiveText from "./components/LiveText";
import ThemeToggle from "./components/ThemeToggle";
import Products from "./components/Products";
import SignupForm from "./components/SignupForm";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <LiveText />
      <ThemeToggle />
      <Products />
      <SignupForm />
    </div>
  );
}
