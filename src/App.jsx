import { useState } from 'react'



function App() {
    const [color, setColor] = useState('black')
  return (
    <>
      <div className='w-full h-screen duration-200 '
      style={{backgroundColor: color}}
      >
        <div className='fixed flex-wrap justify-center px-2 bottom-12 insert-x-2'> 
          <div className="fixed flex flex-wrap items-center justify-center gap-3 px-3 py-2 text-white bg-white rounded-full shadow-lg">
            <button
            onClick={() => setColor("red")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'red'}}
            >Red</button>
            <button 
            onClick={() => setColor("green")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'green'}}
            >Green</button>
            <button 
            onClick={() => setColor("blue")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'blue'}}
            >Blue</button>
            <button 
            onClick={() => setColor("purple")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'purple'}}
            >Purple</button>

            <button 
            onClick={() => setColor("olive")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'olive'}}
            >Olive</button>

             <button 
            onClick={() => setColor("Pink")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'pink'}}
            >Pink</button>

             <button 
            onClick={() => setColor("Orange")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'orange'}}
            >Orange</button>

             <button 
            onClick={() => setColor("Brown")}
            className='px-4 py-1 rounded-full outline-none'
            style={{backgroundColor: 'brown'}}
            >Brown</button>
             </div>
        </div>
      </div>
    </>
  )
}

export default App
