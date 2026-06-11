import React from 'react'
import { NavLink } from 'react-router'

const Header = () => {
  return (
    <header className="border-b border-zinc-200 bg-white py-4">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <NavLink to="/" className="font-bold text-xl text-zinc-900 tracking-tight">
          Shandar Kitchen
        </NavLink>
        <nav className="flex space-x-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'text-amber-600 font-bold' : 'text-zinc-600 hover:text-zinc-900'
            }
          >
            Menu
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) =>
              isActive ? 'text-amber-600 font-bold' : 'text-zinc-600 hover:text-zinc-900'
            }
          >
            Categories
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? 'text-amber-600 font-bold' : 'text-zinc-600 hover:text-zinc-900'
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
