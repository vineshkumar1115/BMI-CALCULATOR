import React, { useState } from 'react'

const App = () => {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);

  const handleWeightChange = (e) => setWeight(e.target.value);
  const handleHeightChange = (e) => setHeight(e.target.value);

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-200 to-purple-200 p-6">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">BMI Calculator</h1>

      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg space-y-6">
        {/* Weight Slider */}
        <div className="space-y-2">
          <p className="text-lg font-medium text-gray-700">Weight: {weight} kg</p>
          <input 
            type="range"
            min="30"
            max="200"
            value={weight}
            onChange={handleWeightChange}
            className="w-full h-2 bg-gray-200 rounded-lg accent-blue-500 cursor-pointer"
          />
        </div>

        {/* Height Slider */}
        <div className="space-y-2">
          <p className="text-lg font-medium text-gray-700">Height: {height} cm</p>
          <input 
            type="range"
            min="100"
            max="220"
            value={height}
            onChange={handleHeightChange}
            className="w-full h-2 bg-gray-200 rounded-lg accent-purple-500 cursor-pointer"
          />
        </div>

        {/* BMI Output */}
        <div className="bg-gray-100 p-4 rounded-xl text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your BMI is:</h2>
          <p className="text-3xl font-bold text-blue-600">{bmi}</p>
        </div>
      </div>
    </main>
  )
}

export default App
