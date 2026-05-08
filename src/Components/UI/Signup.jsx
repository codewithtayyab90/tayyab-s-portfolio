import React from 'react'
function Signup() {
  return (
   <section class="text-gray-100 bg-gray-900 body-font">
  <div class="container px-5 py-24 mx-auto flex flex-wrap items-center">
    <div class="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
      <h1 class="title-font font-medium text-3xl text-gray-100">Let’s Build the Future Together
       Sub-heading</h1>
      <p class="leading-relaxed mt-4">Join my community to get the latest updates on my web development journey, new project launches, and tech insights. Whether you're a fellow developer or a potential collaborator, I'd love to stay connected</p>
    </div>
    <div class="lg:w-2/6 md:w-1/2 bg-gray-300 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0">
      <h2 class="text-gray-900 text-lg font-medium title-font mb-5">Sign Up</h2>
      <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-600">Full Name</label>
        <input type="text" id="full-name" name="full-name" placeholder='Enter Full Name' class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Email Address</label>
        <input type="email" id="email" placeholder='Enter Email Address' name="email" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <button class="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Sign Up Now</button>
      <p class="text-xs text-gray-500 mt-3">I respect your privacy. No spam, just pure tech updates</p>
    </div>
  </div>
</section>
  )
}

export default Signup
