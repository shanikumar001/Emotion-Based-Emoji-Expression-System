import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Emoji from "./emoji";
import './app.css'


function App() {
 

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Emoji />} />
      </Routes>

    </Router>
    </>
  )
}



export default App

