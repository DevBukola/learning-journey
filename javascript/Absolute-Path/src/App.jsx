import { useState } from "react";
import "./App.css";
import Button from "@/components/Button/Button";
import Homepage from "@/pages/Homepage/Homepage";
import Cart from "@/components/Cart/Cart";

function App() {
  return (
    <div className="app">
      <Homepage />
      <Button />
      <Cart />
    </div>
  );
}

export default App;
