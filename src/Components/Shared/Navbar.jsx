import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header class="text-white bg-gray-900 body-font">
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <nav class="flex lg:w-2/5 flex-wrap items-center text-base md:ml-auto">
      <Link to={'/'} class="mr-5 hover:text-gray-400">Home</Link>
      <Link to={'/About'} class="mr-5 hover:text-gray-400">About</Link>
      <Link to={'/Project'} class="mr-5 hover:text-gray-400">Project</Link>
      <Link to={'/Contact'} class="hover:text-gray-400">Contact Us</Link>
    </nav>
    <a class="flex order-first lg:order-none lg:w-1/5 title-font font-medium items-center text-gray-900 lg:items-center lg:justify-center mb-4 md:mb-0">
     <Link to={'/'}><img src="/logo.png" alt="" /></Link>
    </a>
    <div class="lg:w-2/5 inline-flex lg:justify-end ml-5 lg:ml-0">
      <Link to={'/Login'}><button class="inline-flex items-center bg-red-600 border-0 py-1 px-3 focus:outline-none hover:bg-red-400 rounded text-base mt-4 md:mt-0">Get Started
        <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-1" viewBox="0 0 24 24">
          <path d="M5 12h14M12 5l7 7-7 7"></path>
        </svg>
      </button>
      </Link>
    </div>
  </div>
</header>
  )
}

export default Navbar
