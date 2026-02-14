import { useState } from "react";
import Header from './Componentos/Header';
import Hero from './Componentos/Hero';
import About from './Componentos/About';
import Dev from './Componentos/Dev';
import Contact from './Componentos/Contact';
import languages from "./Data/Languages";
import './App.css';

function App() {
  const [currentLang, setCurrentLang] = useState(languages[0]);

  return (
    <div className="container">
      <Header
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
      />
      <Hero currentLang={currentLang} />
      <About currentLang={currentLang} />
      <Dev currentLang={currentLang} />
      <Contact currentLang={currentLang} />
    </div>
  );
}

export default App;