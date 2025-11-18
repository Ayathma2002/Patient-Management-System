import React from 'react';
import PatientList from './components/PatientList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1> Patient Management System</h1>
      </header>
      <main>
        <PatientList />
      </main>
    </div>
  );
}

export default App;
