import React from 'react'
import { useState } from 'react';
import {Minus,Plus, Redo2, Undo2, Undo2Icon} from "lucide-react";

const Counter = () => {
    const[history, setHistory] = useState([0]);
    const [position, setPosition] = useState(0);

    const currentValue = history[position]
    const addValueToHistory =  (newValue) =>{
        const newHistory = history.slice(0, position + 1)
        setHistory([...newHistory, newValue])
        setPosition(position+1);
    }

  const decrement = ()=> addValueToHistory(currentValue - 1);
  const increment = ()=>  addValueToHistory(currentValue + 1); 

  const undo = () =>{
     if(position > 0){
        setPosition(position - 1);
     }
  };
  const redo = () =>{
    if(position < history.length - 1){
        setPosition(position+1);
    }
  };
  console.log(history, position)
  return (
    <div className="flex flex-col mt-10 min-h-90 items-center justify-center bg-blue-500 px-4 py-6 sm:px-8 rounded-lg" >
        <h1 className="text-2xl font-bold tabular-nums bg-green-700 rounded-lg">Counter App with Undo/Redo</h1>
        <div className="flex flex-col mt-5 justify-center gap-4">
            <div className="flex justify-center items-center">
                <div className="text-7xl font-bold tabular-nums">{currentValue}</div>
            </div>
            <div className="flex gap-2 justify-center items-center">
                <button disabled={position === 0 || currentValue === 0}  onClick={decrement} className={`p-2 rounded-lg transition duration-300
    ${currentValue === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-black text-white hover:bg-gray-800"}`}>
                <Minus className="h-3 w-6"/>
                </button>
                <button  onClick={increment} className="bg-black text-white p-2 rounded-lg">
                    <Plus className="h-3 w-6"/>
                </button>
            </div>
            <div  className="flex gap-2 justify-center items-center">
                <button disabled={position === 0} onClick={undo} variant={"secondary"} className="flex items-center gap-2 bg-black border border-gray-400 text-gray-700 px-4 py-2 rounded-lg hover:bg-white transition duration-300">
                  Undo  <Undo2 classname="h-4 w-4"/>
                </button>
                <div className="text-sm text-muted-foreground">
                    {position + 1} / {history.length}
                </div>
                <button disabled = {position === history.length-1} onClick={redo} variant={"secondary"}  className="flex items-center gap-2 bg-black border border-gray-400 text-gray-700 px-4 py-2 rounded-lg hover:bg-white transition duration-300">
                  Redo  <Redo2 className="h-5 w-5"/>
                </button>
            </div>

        </div>
    </div>
  )
}

export default Counter;