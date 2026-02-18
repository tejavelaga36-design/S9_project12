import React from "react";
import HeaderBar from "./components/HeaderBar";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const customer = {
    name: "Teja Velaga",
    email: "teja@gmail.com",
    age: 19,
    location: "Andhra Pradesh"
  };

  return (
    <div className="app">
      <HeaderBar title="Customer Profile System" />

      <ProfileCard
        name={customer.name}
        email={customer.email}
        age={customer.age}
        location={customer.location}
      />
    </div>
  );
}

export default App;