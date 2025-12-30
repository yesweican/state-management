import logo from './logo.svg';
import './App.css';
import React from 'react';
import { CounterComponent } from './CounterComponent';
import { ComponentA } from './Components/ComponentA';

export const UserContext = React.createContext("Who");

function App() {
  return (
    <div className="App">
      <header className="App-header">

        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        <CounterComponent />

        <UserContext.Provider value="Sally Ride"> 
          <ComponentA />
        </UserContext.Provider>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
