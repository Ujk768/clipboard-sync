import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import icon from '../../assets/icon.svg';
import './App.css';
import { useEffect, useState } from 'react';

function Hello() {
  const [text, setText] = useState('');

  useEffect(() => {
    const interval = setInterval(async () => {
      const value = await window.electron.ipcRenderer.getClipBoardText();
      setText(value);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  
  return (
    <div>
      {/* <div className="Hello">
        <img width="200" alt="icon" src={icon} />
      </div> */}
      <h1>Clip Board Sync</h1>
      <p>Your Copied clipboard text is:{text.length ? text : 'No text in clipboard'} </p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Hello />} />
      </Routes>
    </Router>
  );
}
