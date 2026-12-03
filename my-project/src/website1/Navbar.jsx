



import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 z-50 w-full shadow-lg
      bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">

      <div className="flex h-20 items-center justify-between px-6 md:px-10">

        {/* Logo */}
        <h4 className="text-white font-bold font-serif text-lg md:text-xl">
          Iman Shahid Technical
        </h4>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-x-8 text-white font-semibold">

          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/about" className="hover:text-yellow-300 transition">About Us</Link>
          <Link to="/gallery" className="hover:text-yellow-300 transition">Gallery</Link>
          <Link to="/services" className="hover:text-yellow-300 transition">Services</Link>
          <Link to="/team" className="hover:text-yellow-300 transition">Team</Link>
          <Link to="/contact" className="hover:text-yellow-300 transition">Contact Us</Link>

        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-3xl"
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden flex flex-col items-center gap-5
          py-6 text-white font-semibold
          bg-gradient-to-r from-blue-700 via-purple-700 to-pink-600">

          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
          <Link to="/services" onClick={closeMenu}>Services</Link>
          <Link to="/team" onClick={closeMenu}>Team</Link>
          <Link to="/contact" onClick={closeMenu}>Contact Us</Link>

        </div>
      )}

    </nav>
  )
}

export default Navbar
