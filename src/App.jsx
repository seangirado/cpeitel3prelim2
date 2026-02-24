import { useState } from 'react'
import { skillList } from './data.js'
import './App.css'

function App() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex === skillList.length - 1 ? 0 : prevIndex + 1));
  };

  const handleBack = () => {
    setIndex((prevIndex) => (prevIndex === 0 ? skillList.length - 1 : prevIndex - 1));
  };

  const skill = skillList[index];

  return (
    <div className="card-container">
      <div className="skill-card">
        <header className="card-header">
          <h1>10 Things that Require Zero Talent</h1>
          <p className="author-name">by Sean Kurtley Girado</p>
        </header>

        <main className="card-body">
          <img src={skill.url} alt={skill.alt} className="skill-image" />
          <h2 className="skill-title">{skill.thing}</h2>
          <p className="skill-description">{skill.detail}</p>
        </main>

        <footer className="card-footer">
          <button className="nav-button" onClick={handleBack}>BACK</button>
          <button className="nav-button" onClick={handleNext}>NEXT</button>
        </footer>
      </div>
    </div>
  )
}

export default App