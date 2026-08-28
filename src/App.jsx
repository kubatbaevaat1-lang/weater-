import React, { useState } from 'react'
import TodoFilter from './components/TodoFilter'
import TodoBody from './components/TodoBody'
import { FaRegTrashCan } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { clearAll, add } from "./store/todoSlice"
import { useDispatch } from 'react-redux'

const App = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleAdd = (e) => {
    e.preventDefault()
    if (text.trim()) {
      dispatch(add(text.trim()))
      setText('')
      setIsOpen(false)
    }
  }

  return (
    <div className="max-w-[410px] mx-auto">
      <div className="flex justify-center my-4">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="bg-[#8A2BDF] rounded-full w-[40px] h-[40px] flex justify-center items-center text-white cursor-pointer"
        >
          <FaPlus />
        </button>
      </div>

      {isOpen && (
        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="New Task" 
            className="flex-1 border border-[#8A2BDF] rounded-[8px] px-3 py-2 outline-none"
          />
          <button type="submit" className="bg-[#8A2BDF] text-white px-4 py-2 rounded-[8px]">
            ОК
          </button>
        </form>
      )}

      <TodoFilter />
      <TodoBody />
      <div className="flex justify-center">
        <button onClick={() => dispatch(clearAll())} className="bg-[#8A2BDF] rounded-full w-[40px] h-[40px] flex justify-center items-center text-white cursor-pointer">
          <FaRegTrashCan />
        </button>
      </div>
    </div>
  )
}

export default App