import Shortener from "./InputShortener";
import "./App.css";
import Background from './Backgroundanime'
import LinkResult from "./LinkResult";
import React,{useState} from "react";




function App() {
  const[inputValue,setInputValue] = useState("");
  return (
    <div className = "container">
      <Shortener setInputValue = {setInputValue}/>
      <Background />
      <LinkResult inputValue = {inputValue}/>

    </div>
  );
}

export default App;
