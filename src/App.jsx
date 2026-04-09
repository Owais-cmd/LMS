import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

export default function App() {
  const [count, setCount] = useState(1)
  const [problems, setProblems] = useState([])
  const [newProblem, setNewProblem] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('easy')

  // Load problems from localStorage on initial render
  useEffect(() => {
    const savedProblems = localStorage.getItem('leetcodeProblems')
    if (savedProblems) {
      setProblems(JSON.parse(savedProblems))
    
  }, [])

  // Save problems to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('leetcodeProblems', JSON.stringify(problems))
  }, [problems])

  const addProblem = () => {
    if (newProblem.trim() !== '') {
      setProblems([...problems, {
        id: Date.now(),
        name: newProblem.trim(),
        level: selectedLevel,
        solved: false
      }])
      setNewProblem('')
    }
  }

  const toggleSolve = (id) => {
    setProblems(problems.map(problem =>
      problem.id === id ? {...problem, solved: !problem.solved} : problem
    ))
  }

  const deleteProblem = (id) => {
    setProblems(problems.filter(problem => problem.id !== id))
  }

  const solvedCount = problems.filter(problem => problem.solved).length
  const unsolvedCount = problems.filter(problem => !problem.solved).length

  return (
    <>
      <div>
        <h1>Leetcode Problem Tracker</h1>
        <p>Track your progress on LeetCode problems with this simple app</p>
        <div style={{marginBottom: '20px'}}>
          <input 
            type="text" 
            value={newProblem}
            onChange={(e) => setNewProblem(e.target.value)}
            placeholder='Type your problem name'
            style={{padding: '8px', marginRight: '10px', width: '200px'}}
          />
          <select 
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            style={{padding: '8px', marginRight: '10px'}}
          >
            <option value="easy">Easy</option>   
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button 
            onClick={addProblem}
            style={{padding: '8px 16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}
          >
            Add Problem
          </button>
        </div>
        
        <div style={{marginBottom: '20px'}}>
          <h2>Statistics</h2>
          <p>Solved: {solvedCount} | Unsolved: {unsolvedCount} | Total: {problems.length}</p>
          <div style={{display: 'flex', gap: '20px', marginTop: '10px', alignItems: 'center'}}>
            <div style={{flex: 1, minWidth: '200px'}}>
              <div style={{height: '25px', backgroundColor: '#e0e0e0', borderRadius: '12px', overflow: 'hidden', position: 'relative'}}>
                <div 
                  style={{
                    height: '100%', 
                    width: problems.length > 0 ? (solvedCount / problems.length) * 100 : 0,
                    backgroundColor: '#4CAF50',
                    transition: 'width 0.3s ease',
                    position: 'absolute',
                    top: 0,
                    left: 0
                  }}
                ></div>
              </div>
              <p style={{textAlign: 'center', marginTop: '5px', position: 'relative'}}>
                Solved Percentage: {problems.length > 0 ? Math.round((solvedCount / problems.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
        
        <div>
          <h2>Problem List</h2>
          {problems.length === 0 ? (
            <p>No problems added yet. Add a problem above!</p>
          ) : (
            <ul style={{listStyleType: 'none', padding: 0}}>
              {problems.map(problem => (
                <li 
                  key={problem.id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px',
                    borderBottom: '1px solid #eee',
                    backgroundColor: problem.solved ? '#f0fff0' : '#fff',
                    borderRadius: '4px',
                    marginBottom: '8px'
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                    <strong>{problem.name}</strong> 
                    <span style={{ 
                      display: 'inline-block',
                      padding: '2px 6px',
                      backgroundColor: 
                        problem.level === 'easy' ? '#d4edda' :
                        problem.level === 'medium' ? '#fff3cd' :
                        '#f8d7da',
                      borderRadius: '3px',
                      fontSize: '0.8em'
                    }}>
                      {problem.level}
                    </span>
                  </div>
                  <div style={{display: 'flex', gap: '8px'}}>
                    <button 
                      onClick={() => toggleSolve(problem.id)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: problem.solved ? '#28a745' : '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9em'
                      }}
                    >
                      {problem.solved ? 'Undo' : 'Mark as Solved'}
                    </button>
                    <button 
                      onClick={() => deleteProblem(problem.id)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9em'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}
