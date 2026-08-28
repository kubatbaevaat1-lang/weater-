import React from 'react'
import { IoMdClose } from "react-icons/io";
import { useSelector, useDispatch } from 'react-redux'
const TodoBody = () => {
    const tasks = useSelector(state => state.todo.todos)
  return (
    <div className='py-4'>
        {tasks.map( item => {
            const dynamicClass = item.completed ? "line-through" : ""
            return <div key={item} className="flex gap-4 px-4 rounded-[8px] py-4 mb-[8px] border border-[#8A2BDF]">
                <input type="radio" checked={item.completed}/>
                <span className={`flex-1 ${dynamicClass}`}>{item.text}</span>
                <span className="cursor-pointer"><IoMdClose /></span>
            </div>
        })}
    </div>
  )
}

export default TodoBody