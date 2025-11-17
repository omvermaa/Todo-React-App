import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex py-2 justify-between text-white bg-slate-900'>
        <div className="logo">
            <span className='cursor-pointer font-bold text-2xl mx-9'>iTask</span>
        </div>
        <ul className='flex mx-9 gap-10'>
            <li className='cursor-pointer hover:font-bold transition-all '>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all '>My Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
