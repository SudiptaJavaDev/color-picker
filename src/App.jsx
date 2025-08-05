import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const colors = ['#FF5733', '#33FF57', '#3357FF', '#b81212ff', '#000000'];

  return (
    <div className="App" style={{ backgroundColor: backgroundColor }}>
      <h1>Color Picker</h1>
      <div className="color-pallet">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-box"
            style={{ backgroundColor: color }}
            onClick={() => setBackgroundColor(color)}
          ></div>
        ))}
      </div>
      <div className="custom-color-picker">
        <input
          type="color"
          value={backgroundColor}
          onChange={(e) => setBackgroundColor(e.target.value)}
        />
      </div>
    </div>
  )
}

export default App
