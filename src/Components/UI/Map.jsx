import React from 'react'

function Map() {
  return (
    <section class="text-gray-600 body-font relative">
  <div class="absolute inset-0 bg-gray-300">
   <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.092501595717!2d74.40868237469527!3d31.49414114843912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190fada57354e9%3A0xce9291561d14606!2sATTAR%20QURAN%20ACADEMY!5e0!3m2!1sen!2s!4v1777916715293!5m2!1sen!2s"
       width="100%"
      height="100%"
      class="absolute inset-0"
      frameborder="0"
      title="map"
      marginheight="0" 
      marginwidth="0"
      scrolling="no"
      style={{filter: "grayscale(1) contrast(1.2) opacity(0.4)"}}/>
  </div>
  <div class="container px-5 py-24 mx-auto flex">
    <div class="lg:w-1/3 md:w-1/2 bg-white rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10 shadow-md">
      <h2 class="text-gray-900 text-lg mb-1 font-medium title-font">Get In Touch</h2>
      <p class="leading-relaxed mb-5 text-gray-600">Have a project in mind or just want to say hi? Feel free to drop a message.</p>
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Email Address</label>
        <input type="email" placeholder='Email Address' id="email" name="email" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <div class="relative mb-4">
        <label for="message" class="leading-7 text-sm text-gray-600">Your Message</label>
        <textarea id="message" name="message" placeholder='Enter Your Message' class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"></textarea>
      </div>
      <button class="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Send Message</button>
      <p class="text-xs text-gray-500 mt-3"> I am always open to discussing new opportunities and creative ideas</p>
    </div>
  </div>
</section>
  )
}

export default Map
