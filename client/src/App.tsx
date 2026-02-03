import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<div>AI Image Generator</div>} />
      </Routes>
    </Router>
  )
}

export default App
