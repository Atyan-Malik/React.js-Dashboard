import { useState } from 'react'

import "./App.css"
import Sidebar from "./components/Sidebar/Sidebar"
import Hero from "./components/Hero"
import Right from "./components/right side/Right"

function App() {
  const [count, setCount] = useState(0)

  return (
  <div className="App">
     <div className="Appglow">
      <Sidebar/>
      <Hero/>
      <Right/>
     </div>
  </div>
  )
}

export default App
