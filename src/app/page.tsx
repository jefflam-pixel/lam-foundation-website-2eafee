'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-blue-200 font-semibold text-sm tracking-widest uppercase mb-4">Light Ahead Movement</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Illuminating Futures Through Student Empowerment
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl">
              Building awareness and creating positive change in student communities through nonprofit initiatives that inspire and transform lives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/about" className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-900/20 hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
                Learn About LAM
              </Link>
              <Link href="/mission" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Our Mission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Overview Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Purpose</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Lighting the Path Forward for Students</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                The Light Ahead Movement Foundation is dedicated to creating awareness and fostering positive change within student communities. We believe every student deserves the opportunity to reach their full potential.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Through our comprehensive programs and community initiatives, we work to address the unique challenges students face while providing them with the resources and support they need to succeed.
              </p>
              <Link href="/mission" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300">
                Explore Our Mission
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-80 lg:h-96">
              <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1200&q=80" alt="Students working together in a collaborative learning environment" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Creating Change Through Action</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Our comprehensive approach targets key areas where students need support most.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Educational Support</h3>
              <p className="text-gray-500 leading-relaxed">Providing resources and mentorship to help students excel academically and develop critical thinking skills for their future success.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Building</h3>
              <p className="text-gray-500 leading-relaxed">Fostering connections and building supportive networks among students to create lasting positive change in their communities.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189 6.002 6.002 0 01-3-5.411c-1.219.108-2.279.66-3 1.357V9a6.002 6.002 0 014.5-5.811 6.002 6.002 0 013 5.811v1.957c-.721-.697-1.781-1.249-3-1.357zM18 13.5V9A6 6 0 006 9v4.5a6 6 0 0012 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Awareness Campaigns</h3>
              <p className="text-gray-500 leading-relaxed">Raising awareness about important issues affecting students and empowering them to become advocates for positive change.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">500+</p>
              <p className="text-gray-500 mt-2 font-medium">Students Reached</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">25+</p>
              <p className="text-gray-500 mt-2 font-medium">Partner Schools</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">15</p>
              <p className="text-gray-500 mt-2 font-medium">Active Programs</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">98%</p>
              <p className="text-gray-500 mt-2 font-medium">Positive Impact</p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Voices Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <svg className="w-12 h-12 text-blue-200 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983z" />
          </svg>
          <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 leading-relaxed mb-8">
            "LAM Foundation didn't just help me succeed academically – they showed me how to become a leader in my community and make a real difference."
          </blockquote>
          <p className="text-gray-500 font-medium">— Sarah Chen, Student Leader</p>
        </div>
      </section>

      {/* Community Impact Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative overflow-hidden rounded-2xl h-80 lg:h-96">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80" alt="Diverse group of students collaborating on a community project" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Making a Difference</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Empowering the Next Generation</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our work extends beyond individual students to create ripple effects throughout entire communities. We believe that when students are empowered, they become catalysts for positive change.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Through partnerships with educational institutions and community organizations, we're building a network of support that ensures every student has the opportunity to thrive.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-full border-2 border-white"></div>
                  <div className="w-10 h-10 bg-green-500 rounded-full border-2 border-white"></div>
                  <div className="w-10 h-10 bg-purple-500 rounded-full border-2 border-white"></div>
                  <div className="w-10 h-10 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-medium">+</div>
                </div>
                <p className="text-gray-500 text-sm">Join hundreds of students making an impact</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Light the Path Ahead?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Join the Light Ahead Movement and help us create positive change in student communities across the globe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/about" className="inline-flex items-center justify-center bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              Get Involved Today
            </Link>
            <Link href="/mission" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              Learn Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}