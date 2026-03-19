"use client";
import Link from "next/link";

export default function AboutPage() {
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
            <p className="text-blue-200 font-semibold text-sm tracking-widest uppercase mb-4">Light Ahead Movement</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Illuminating the Path Forward for Students
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl">
              Dedicated to building awareness and creating opportunities that empower students to reach their full potential and shape a brighter future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/mission" className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-900/20 hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
                Our Mission
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Story</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Founded on the Belief That Every Student Deserves a Bright Future</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                The Light Ahead Movement was born from a simple yet powerful vision: to create a world where every student has access to the resources, support, and opportunities they need to succeed. We recognized that too many young people face barriers that dim their potential, and we knew we had to act.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                What started as a grassroots initiative has grown into a comprehensive foundation dedicated to student empowerment, educational equity, and community building. Today, we work tirelessly to ensure that no student's light goes unnoticed or unsupported.
              </p>
              <div className="flex items-center space-x-6">
                <div>
                  <p className="text-3xl font-extrabold text-blue-600">2019</p>
                  <p className="text-gray-500 text-sm font-medium">Founded</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-blue-600">5,000+</p>
                  <p className="text-gray-500 text-sm font-medium">Students Supported</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-blue-600">50+</p>
                  <p className="text-gray-500 text-sm font-medium">Partner Schools</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-80 lg:h-96">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Students collaborating and learning together" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Our Values</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Principles That Guide Our Work</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">These core values shape every decision we make and every program we develop.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 003.75-15.262 13.78 13.78 0 01-4.5 0 14.406 14.406 0 003.75 15.262" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-500 leading-relaxed">We strive for the highest standards in everything we do, ensuring every student receives quality support and resources.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compassion</h3>
              <p className="text-gray-500 leading-relaxed">We approach every interaction with empathy and understanding, recognizing the unique challenges each student faces.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Inclusion</h3>
              <p className="text-gray-500 leading-relaxed">We believe in creating opportunities for all students, regardless of their background, circumstances, or starting point.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-500 leading-relaxed">We continuously seek new and creative ways to address educational challenges and maximize our impact on student success.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-500 leading-relaxed">We maintain the highest ethical standards and transparency in all our operations, building trust with students and communities.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Hope</h3>
              <p className="text-gray-500 leading-relaxed">We foster optimism and possibility, helping students see beyond current challenges to envision and achieve their dreams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Leadership Team</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Dedicated Professionals Leading the Way</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Our experienced team brings together diverse expertise in education, nonprofit management, and student development.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl mb-6 mx-auto w-48 h-48">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80" alt="Executive Director" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sarah Johnson</h3>
              <p className="text-blue-600 font-medium mb-3">Executive Director</p>
              <p className="text-gray-500 text-sm">15+ years in educational leadership with a passion for student empowerment and community development.</p>
            </div>
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl mb-6 mx-auto w-48 h-48">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80" alt="Program Director" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Michael Chen</h3>
              <p className="text-blue-600 font-medium mb-3">Program Director</p>
              <p className="text-gray-500 text-sm">Experienced educator and program developer focused on creating innovative student support initiatives.</p>
            </div>
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl mb-6 mx-auto w-48 h-48">
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b765?w=800&q=80" alt="Community Outreach Manager" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Maria Rodriguez</h3>
              <p className="text-blue-600 font-medium mb-3">Community Outreach Manager</p>
              <p className="text-gray-500 text-sm">Dedicated to building partnerships and expanding our reach to serve more students in need.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">5,000+</p>
              <p className="text-gray-500 mt-2 font-medium">Students Supported</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">50+</p>
              <p className="text-gray-500 mt-2 font-medium">Partner Schools</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">95%</p>
              <p className="text-gray-500 mt-2 font-medium">Success Rate</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-extrabold text-blue-600">25</p>
              <p className="text-gray-500 mt-2 font-medium">Cities Reached</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Join Us in Lighting the Way Forward</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Together, we can ensure that every student has the support they need to succeed and thrive in their educational journey.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              Get Involved Today
            </Link>
            <Link href="/mission" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              Learn About Our Mission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}