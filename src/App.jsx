import { useEffect, useState } from "react";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import dataDiri from "./data/dataDiri.json";
import "./styles/Profile.css";
import "./styles/skills.css";
import "./styles/experience.css";
import "./App.css";

function App() {

const [data, setData] = useState(null);
useEffect(() => {
  setData(dataDiri);
}, []);

  return (
    <div className="container">
        <Profile data = {dataDiri}/>
        <Skills data = {dataDiri}/>
        <Experience data = {dataDiri}/>
    </div>
  );
}

export default App;
