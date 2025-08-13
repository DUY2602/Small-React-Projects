import React, { useState } from 'react'
import "./randomColor.css"

const RandomColor = () => {

    const [typeOfColor, setTypeOfColor] = useState('hex')
    const [color, setColor] = useState('#000000')

    const handleCreateRandomHEXColor = () => {


        const single_hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F']
        let random_hex = '#'
        for (let i = 0; i < 6; i++) {
            let random_single = single_hex[Math.floor(Math.random() * single_hex.length)]
            random_hex += random_single
        }        
        setColor(random_hex)
    }

    const handleCreateRandomRGBColor = () => {
        const r = Math.floor(Math.random() * 256)
        const g = Math.floor(Math.random() * 256)
        const b = Math.floor(Math.random() * 256)

        console.log('rgb(' + r + ', ' + g + ", " + b + ')');
        setColor('rgb(' + r + ', ' + g + ", " + b + ')')
    }

  return (
    <div>
      <button onClick={() => setTypeOfColor('hex')}>Create HEX Color</button>
      <button onClick={() => setTypeOfColor('rgb')}>Create RGB Color</button>
      <button onClick={typeOfColor === 'hex' ? handleCreateRandomHEXColor : handleCreateRandomRGBColor}>Generate Random Color</button>

      <div className='color-box' style={{'--box-color' : color}}>
        <h1>{color}</h1>
        <h2>{typeOfColor}</h2>
      </div>
    </div>
  )
}

export default RandomColor
