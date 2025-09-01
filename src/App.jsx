import React from "react";
import Counter from "./components/CounterApp.jsx";
import LoginForm from "./components/LoginForm.jsx";
import TodoApp from "./components/TodoApp.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>React Testing Library Demo</h1>

      <section className="section">
        <Counter />
      </section>

      <hr></hr>

      <section className="section">
        <LoginForm />
      </section>

      <hr></hr>

      <section className="section">
        <TodoApp />
      </section>
    </div>
  );
}
