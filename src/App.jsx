import React from 'react'
import StudentCard from './components/StudentCard'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <div className="background-elements">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <div className="content-wrapper">
        <header className="app-header">
          <h1>Portfolio</h1>
        </header>
        <main className="card-showcase">
          <StudentCard />
        </main>
      </div>
    </div>
  )
}

export default App
