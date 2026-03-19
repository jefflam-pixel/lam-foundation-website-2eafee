"use client";

import Link from "next/link";

export default function MobileResponsiveness() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_70%)]" />
        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-blue-200 font-semibold text-sm tracking-widest uppercase mb-4">Student Accessibility</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Mobile-First Design for Every Student
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl">
              Our website is designed to reach students wherever they are, on any device they use.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-900/20 hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
                Get Involved
              </Link>
              <Link href="/about" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-First Features */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Responsive Design</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Accessible on Every Device</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Our mobile-first approach ensures students can engage with LAM Foundation anytime, anywhere.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mobile Optimization */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mobile Optimization</h3>
              <p className="text-gray-500 leading-relaxed">Optimized for smartphones with fast loading times and touch-friendly navigation that students expect.</p>
            </div>

            {/* Tablet Experience */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Tablet Ready</h3>
              <p className="text-gray-500 leading-relaxed">Seamless experience on tablets with adaptive layouts that make the most of larger screens.</p>
            </div>

            {/* Cross-Platform */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304m-7.425 2.121a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546M12 12h.008v.008H12V12Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cross-Platform</h3>
              <p className="text-gray-500 leading-relaxed">Consistent experience across all devices and browsers that students use for accessing information.</p>
            </div>

            {/* Fast Loading */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-500 leading-relaxed">Optimized for speed with compressed images and efficient code for quick access on any connection.</p>
            </div>

            {/* Touch Friendly */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0 1 19.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 0 0 4.5 10.5a7.464 7.464 0 0 1-1.15 3.993m1.989 3.559A11.209 11.209 0 0 0 8.25 10.5a3.75 3.75 0 1 1 7.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 0 1-3.6 9.75m6.633-4.596a18.666 18.666 0 0 1-2.485 5.33" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Touch Optimized</h3>
              <p className="text-gray-500 leading-relaxed">Intuitive touch controls and gesture support designed specifically for mobile user interactions.</p>
            </div>

            {/* Accessible Design */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility First</h3>
              <p className="text-gray-500 leading-relaxed">Built with accessibility standards to ensure all students can engage with our content regardless of ability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Demonstration */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Student-Centered Design</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Built for How Students Browse</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">Understanding that 80% of students access websites on mobile devices, we've prioritized mobile experience from the ground up. Every element is designed to work seamlessly on the devices students use most.</p>
              <p className="text-gray-500 leading-relaxed mb-8">Our responsive design adapts fluidly from small smartphone screens to large desktop displays, ensuring consistent accessibility for all students regardless of their device preference or limitations.</p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-white text-sm font-semibold">M</div>
                  <div className="w-10 h-10 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-white text-sm font-semibold">T</div>
                  <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-white flex items-center justify-center text-white text-sm font-semibold">D</div>
                </div>
                <p className="text-gray-500 text-sm">Mobile • Tablet • Desktop</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-80 lg:h-96">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" alt="Students using mobile devices" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Technical Excellence</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Modern Web Standards</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Following Children's Society UK design patterns with modern responsive frameworks.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Responsive Grid */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5m18.375 2.625a1.125 1.125 0 0 0 1.125-1.125m-1.125 1.125v-1.5m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125v-1.5m2.25 2.625v-1.5" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Layouts</h3>
              <p className="text-gray-500">CSS Grid and Flexbox for perfect alignment on any screen size.</p>
            </div>

            {/* Progressive Enhancement */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance First</h3>
              <p className="text-gray-500">Optimized images and efficient code for fast loading on mobile data.</p>
            </div>

            {/* Modern Framework */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Clean Code</h3>
              <p className="text-gray-500">Built with Next.js and Tailwind CSS for maintainable, scalable design.</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center bg-white rounded-2xl p-8 shadow-sm">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">100%</p>
              <p className="text-gray-500 mt-2 font-medium">Mobile Ready</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">&lt;3s</p>
              <p className="text-gray-500 mt-2 font-medium">Load Time</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">AAA</p>
              <p className="text-gray-500 mt-2 font-medium">Accessibility</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">95+</p>
              <p className="text-gray-500 mt-2 font-medium">Performance Score</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Experience Mobile-First Design</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of students who access LAM Foundation resources seamlessly on any device.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              Get Started Today
            </Link>
            <Link href="/about" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              Explore Our Mission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}