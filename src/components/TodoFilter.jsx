
import React from 'react'
import { useState } from 'react'

const btnNames = ["Active", "Completed", "All todos"]
const TodoFilter = () => {
    const [] = useState(btnNames[2])


  return (
    <div className='flex gap-4 items-center'>
        {btnNames.map( btn  => {
            return (
                 <button className='hover:bg-[#8A2BDF] transition-colors duration-300 hover:text-white cursor-pointer bg-[#F5F5F5] rounded-[20px] px-8 py-2' key={btn}>{btn}</button>
            )
        })}
  </div>
  )
}

export default TodoFilter