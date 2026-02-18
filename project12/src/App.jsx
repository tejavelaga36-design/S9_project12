import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [isOpen, setisOpen] = useState(false)
  const [isOpen1, setisOpen1] = useState(false)

  return (
    <>
    <button onClick={
      ()=>setisOpen(true)}>
      Open Login Part
    </button>
        <button onClick={
      ()=>setisOpen1(true)}>
      Open Registration Part
    </button>
    {isOpen1 && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setisOpen1(false)}>Cancel</button>
              <button>register</button>
            </div>
          </div>
        </div>
      )}
    {isOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br></br>
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setisOpen(false)}>Cancel</button>
              <button>Login</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
