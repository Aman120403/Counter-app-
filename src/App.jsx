
import './App.css'
import Counter from "./Counter";
function App() {
  

  return (
    
    <div className=" min-h-screen bg-gray-50 flex flex-col ">
      <header className='flex flex-col mt-5 border-b py-4 bg-red-700 rounded-lg'>
        <div className='container mx-auto px-4'>
          <h1 className='text-2xl font-bold '>
            Welcome to react project
          </h1>
        </div>
      </header>
      <main>
        <Counter/>
      </main>
    
    </div>
  )
}

export default App
