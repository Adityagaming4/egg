import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Game from './pages/Game';
import MemoryMatch from './pages/MemoryMatch';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Game />} />
          <Route path="/memory-match" element={<MemoryMatch />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
