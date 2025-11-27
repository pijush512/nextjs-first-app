import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  const links = <>
  <li><Link href='/'>Home</Link></li>
  <li><Link href='/addProduct'>All Product</Link></li>
  <li><Link href='/manage-product'>Manage Products</Link></li>
  </>
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">
          <img
          className="h-15 w-15 object-contain" 
          src="https://i.ibb.co.com/b5FfByjh/bird-colorful-gradient-design-vector-343694-2506.jpg
" alt="" />
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end">
        <a href='/login' className="btn btn-primary mr-3">Login</a>
        <a href='/register' className="btn btn-primary">Register</a>
      </div>
    </div>
  )
}

export default Navbar
