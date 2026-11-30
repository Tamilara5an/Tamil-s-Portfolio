import React from 'react'
import yaazhiImage from '../assets/Yaazhi.svg'

const FreelancingProjects = () => (
  <section
    id="freelancing"
    className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
  >
    <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-center">
      <span className="border-b-2 border-purple-500 pb-1">Freelancing Projects</span>
    </h2>

    <article className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 bg-gray-900 rounded-xl overflow-hidden border border-gray-800 project-card transition-all duration-300 hover:border-purple-500/30">
      <div className="p-5 sm:p-8 flex flex-col justify-center">
        <p className="text-xs uppercase tracking-[0.2em] text-purple-300 mb-2">E-commerce · Apparel</p>
        <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Yaazhi Store</h3>
        <ul className="space-y-3 text-sm sm:text-base text-gray-300 leading-relaxed list-disc pl-5">
          <li>Created a responsive storefront to present Yaazhi’s Tamil-inspired apparel and brand story across desktop and mobile.</li>
          <li>Showcased the Navamani Chronicles collection with individual designs, product details, prices, and size selection.</li>
          <li>Connected product browsing with direct WhatsApp ordering, helping customers confirm sizing and place tailored orders.</li>
        </ul>
        <a
          href="https://yaazhistore.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-6 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors py-1"
        >
          Visit Live Store
          <i className="fas fa-arrow-up-right-from-square ml-2" aria-hidden="true"></i>
        </a>
      </div>
      <div className="min-h-64 md:min-h-96 bg-gray-950 flex items-center justify-center p-4 sm:p-6">
        <img
          src={yaazhiImage}
          alt="Yaazhi Store website preview"
          className="w-full max-h-[28rem] aspect-[5/4] object-contain"
          loading="lazy"
        />
      </div>
    </article>
  </section>
)

export default FreelancingProjects
