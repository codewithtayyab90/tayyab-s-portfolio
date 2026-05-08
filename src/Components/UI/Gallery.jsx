import React from 'react'

function Gallery() {
  return (
    <section class="text-gray-600 bg-gray-900 body-font">
  <div class="container px-5 py-24 mx-auto flex flex-wrap">
    <div class="lg:w-2/3 mx-auto">
      <div class="flex flex-wrap w-full bg-gray-100 py-32 px-10 relative mb-4">
        <img alt="gallery" class="w-full object-cover h-full object-center block opacity-70 absolute inset-0" src="/Gallery-img1.avif"/>
        <div class="text-center relative z-10 w-full">
          <h2 class="text-2xl text-gray-900 font-medium title-font mb-2">Mastering the Full Development Lifecycle</h2>
          <p class="leading-relaxed">From initial wireframing to final deployment, I ensure every project is built with precision, scalability, and performance in mind.</p>
          <a class="mt-3 text-indigo-500 inline-flex items-center">View Full Process
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>
      <div class="flex flex-wrap -mx-2">
        <div class="px-2 w-1/2">
          <div class="flex flex-wrap w-full bg-gray-100 sm:py-24 py-16 sm:px-10 px-6 relative">
            <img alt="gallery" class="w-full object-cover h-full object-center block opacity-70 absolute inset-0" src="Gallery-img2.avif"/>
            <div class="text-center relative z-10 w-full">
              <h2 class="text-xl text-gray-900 font-medium title-font mb-2">Clean Code & Modern Architecture</h2>
              <p class="leading-relaxed">Writing maintainable and efficient code using the latest industry standards to build robust web applications that last.</p>
              <a class="mt-3 text-indigo-500 inline-flex items-center">Explore My Stack
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div class="px-2 w-1/2">
          <div class="flex flex-wrap w-full bg-gray-100 sm:py-24 py-16 sm:px-10 px-6 relative">
            <img alt="gallery" class="w-full object-cover h-full object-center block opacity-70 absolute inset-0" src="Gallery-img3.avif"/>
            <div class="text-center relative z-10 w-full">
              <h2 class="text-xl text-gray-900 font-medium title-font mb-2">Explore My Stack</h2>
              <p class="leading-relaxed">Crafting pixel-perfect designs that look great on any screen size, focusing on ease of use and modern aesthetics.</p>
              <a class="mt-3 text-indigo-500 inline-flex items-center">See Design Style
                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default Gallery
