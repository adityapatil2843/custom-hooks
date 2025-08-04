import { useState } from 'react';

function App() {
  const [color, setColor] = useState("olive");

  const colors = [
    { name: "Red", value: "red", bg: "bg-red-600" },
    { name: "Orange", value: "orange", bg: "bg-orange-400" },
    { name: "Yellow", value: "yellow", bg: "bg-yellow-400" },
    { name: "Green", value: "green", bg: "bg-green-500" },
    { name: "Blue", value: "blue", bg: "bg-blue-500" },
    { name: "Indigo", value: "indigo", bg: "bg-indigo-500" },
    { name: "Violet", value: "violet", bg: "bg-violet-500" },
  ];

  return (
    <div className='w-full h-screen duration-200' style={{ backgroundColor: color }}>
      <div className='fixed top-0 inset-x-0 px-4 py-3 bg-black shadow-md'>
        <div className='flex flex-wrap justify-center gap-4'>
          {colors.map((c, i) => (
            <button
              key={i}
              onClick={() => setColor(c.value)}
              className={`text-sm px-4 py-2 rounded-lg shadow-md font-semibold ${c.bg} text-white hover:scale-105 duration-200`}
            >
              {c.name}
            </button>
          ))}
          <p className='flex text-white text-center mt-2 text-sm'>Current Color: {color}</p>
        </div>
        
      </div>
    </div>
  );
}

export default App;
