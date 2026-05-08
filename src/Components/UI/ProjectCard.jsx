import React from 'react'

function ProjectCard() {
  return (
    <section class="text-gray-100 bg-gray-900 body-font">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col">
      <div class="h-1 bg-gray-200 rounded overflow-hidden">
        <div class="w-24 h-full bg-indigo-500"></div>
      </div>
      <div class="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
        <h1 class="sm:w-2/5 text-gray-100 font-medium title-font text-2xl mb-2 sm:mb-0">My Professional Website</h1>
        <p class="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0">A showcase of my journey in web development, featuring projects that range from healthcare solutions to educational platforms and modern e-commerce experiences. Each project reflects my dedication to clean code and user-centric design</p>
      </div>
    </div>
    <div class="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
      <div class="p-4 md:w-1/3 sm:mb-0 mb-6">
        <div class="rounded-lg h-64 overflow-hidden">
         <a href="https://my-html-css-project-one.vercel.app/"><img alt="content" class="object-cover object-center h-full w-full" src="/Patiotory.png"/></a>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5">Patientory - Digital Health Solution</h2>
        <p class="text-base leading-relaxed mt-2">A comprehensive healthcare platform designed to bring medical services to your fingertips. Built with a focus on clean UI and accessibility for patients and providers.</p>
        <a href='https://my-html-css-project-one.vercel.app/' class="text-indigo-500 inline-flex items-center mt-3">View Project
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
      <div class="p-4 md:w-1/3 sm:mb-0 mb-6">
        <div class="rounded-lg h-64 overflow-hidden">
          <a href="https://academia-seven-navy.vercel.app/"><img alt="content" class="object-cover object-center h-full w-full" src="/Academia.png"/></a>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5"> Academia - Online Learning Hub</h2>
        <p class="text-base leading-relaxed mt-2"> A modern educational landing page featuring a responsive layout and expert education branding. Optimized for a seamless browsing experience on all devices</p>
        <a href='https://academia-seven-navy.vercel.app/' class="text-indigo-500 inline-flex items-center mt-3">Live Demo
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
      <div class="p-4 md:w-1/3 sm:mb-0 mb-6">
        <div class="rounded-lg h-64 overflow-hidden">
          <a href="https://e-commerce-seven-zeta-43.vercel.app/">
          <img alt="content" class="object-cover object-center h-full w-full" src="/E-Commerce.png"/>
          </a>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5"> E-commerce - Modern Retail Store</h2>
        <p class="text-base leading-relaxed mt-2"> A sleek and functional e-commerce interface showcasing product categories with a minimalist aesthetic. Focused on high-quality visuals and smooth navigation.</p>
        <a href='https://e-commerce-seven-zeta-43.vercel.app/' class="text-indigo-500 inline-flex items-center mt-3">Live Demo
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
    </div>
  </div>
</section>
  )
}

export default ProjectCard
