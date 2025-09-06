import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'; // Import Redux hooks
import { Link } from 'react-router-dom'; // Import Link for navigation
import useToggle from '../hooks/useToggle'; // Import useToggle hook

function HomePage() { // Renamed from App to HomePage
  const count = useSelector((state) => state.counter.count); // Get count from Redux store
  const dispatch = useDispatch(); // Get dispatch function
  const [isToggled, toggle] = useToggle(false); // Use the custom toggle hook

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => dispatch({ type: 'INCREMENT' })}> {/* Dispatch INCREMENT action */}
          count is {count}
        </button>
        <button onClick={() => dispatch({ type: 'DECREMENT' })} style={{ marginLeft: '10px' }}> {/* Dispatch DECREMENT action */}
          Decrement
        </button>
        <p>
          Edit <code>src/pages/HomePage.jsx</code> and save to test HMR
        </p>
      </div>

      <div className="card">
        <h2>useToggle Hook Example</h2>
        <button onClick={toggle}>
          {isToggled ? 'ON' : 'OFF'}
        </button>
        <p>Current state: {isToggled ? 'Toggled ON' : 'Toggled OFF'}</p>
      </div>
      <p>
        <Link to="/about">Go to About Page</Link> {/* Navigation link */}
      </p>
      <p>
        <Link to="/posts">Go to Posts Page</Link> {/* Navigation link */}
      </p>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default HomePage // Export HomePage
