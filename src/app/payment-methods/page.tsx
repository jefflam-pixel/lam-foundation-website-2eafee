"use client";

import Link from "next/link";
import { useState } from "react";

export default function PaymentMethodsPage() {
  const [selectedMethod, setSelectedMethod] = useState(null);

  const paymentMethods = [
    {
      id: 'credit-card',
      name: 'Credit & Debit Cards',
      description: 'Visa, Mastercard, American Express, and Discover accepted',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
        </svg>
      ),
      fees: 'No processing fees',
      processing: 'Instant'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Secure payments through your PayPal account',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
        </svg>
      ),
      fees: 'Standard PayPal fees apply',
      processing: 'Instant'
    },
    {
      id: 'bank-transfer',
      name: 'Bank Transfer (ACH)',
      description: 'Direct transfer from your bank account',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m2.25-18h13.5m-13.5 0a2.25 2.25 0 00-2.25 2.25v13.5m18-13.5v13.5a2.25 2.25 0 01-2.25 2.25h-13.5m15.75-12l-3-3m-12 3l3-3" />
        </svg>
      ),
      fees: 'Lower fees',
      processing: '3-5 business days'
    },
    {
      id: 'mobile-pay',
      name: 'Mobile Payment',
      description: 'Apple Pay, Google Pay, and Samsung Pay',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
        </svg>
      ),
      fees: 'No additional fees',
      processing: 'Instant'
    },
    {
      id: 'cryptocurrency',
      name: 'Cryptocurrency',
      description: 'Bitcoin, Ethereum, and other major cryptocurrencies',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      fees: 'Network fees apply',
      processing: 'Variable (10 minutes - 1 hour)'
    },
    {
      id: 'check',
      name: 'Check or Money Order',
      description: 'Mail physical payments to our office',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
        </svg>
      ),
      fees: 'No processing fees',
      processing: '5-10 business days'
    }
  ];

  const securityFeatures = [
    {
      title: 'SSL Encryption',
      description: 'All payment data is protected with 256-bit SSL encryption during transmission.',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      )
    },
    {
      title: 'PCI Compliance',
      description: 'We maintain the highest level of payment card industry security standards.',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      )
    },
    {
      title: 'Fraud Protection',
      description: 'Advanced fraud detection systems monitor all transactions for suspicious activity.',
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        </svg>
      )
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-blue-200 font-semibold text-sm tracking-widest uppercase mb-4">Secure & Convenient</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Payment Methods for Your LAM Foundation Support
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl">
              Choose from multiple secure payment options to support our mission of empowering students and building awareness in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/donate" className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-blue-900/20 hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
                Donate Now
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods Grid */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Available Options</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Choose Your Preferred Payment Method</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">We offer multiple secure ways to support the LAM Foundation's mission of student empowerment and community awareness.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
                onClick={() => setSelectedMethod(selectedMethod === method.id ? null : method.id)}
              >
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  {method.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{method.name}</h3>
                <p className="text-gray-500 leading-relaxed mb-4">{method.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Fees:</span>
                    <span className="text-gray-600 font-medium">{method.fees}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Processing:</span>
                    <span className="text-gray-600 font-medium">{method.processing}</span>
                  </div>
                </div>
                {selectedMethod === method.id && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                    <p className="text-blue-800 text-sm font-medium mb-2">Ready to use this method?</p>
                    <Link href="/donate" className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors">
                      Proceed to Donation
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Your Security First</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Bank-Level Security for All Payments</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Your payment information is protected with industry-leading security measures, ensuring safe and secure transactions.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Process */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Simple Process</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">How Your Payment Works</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4 mt-1">1</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Choose Your Amount</h3>
                    <p className="text-gray-500">Select a one-time donation or set up recurring monthly support for ongoing impact.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4 mt-1">2</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select Payment Method</h3>
                    <p className="text-gray-500">Choose from any of our secure payment options that work best for you.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4 mt-1">3</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Transaction</h3>
                    <p className="text-gray-500">Your payment is processed securely and you'll receive an immediate confirmation.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-4 mt-1">4</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Make an Impact</h3>
                    <p className="text-gray-500">Your contribution goes directly toward empowering students and building community awareness.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-80 lg:h-96">
              <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80" alt="Students participating in LAM Foundation programs" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">Common Questions</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Payment FAQs</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Get answers to frequently asked questions about making payments to the LAM Foundation.</p>
          </div>
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Are my payment details secure?</h3>
              <p className="text-gray-600 leading-relaxed">Yes, absolutely. We use bank-level security with SSL encryption, PCI compliance, and fraud protection to ensure all payment information is completely secure.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Can I set up recurring donations?</h3>
              <p className="text-gray-600 leading-relaxed">Yes, most of our payment methods support recurring donations. You can set up monthly, quarterly, or annual recurring contributions to provide ongoing support.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Do you accept international payments?</h3>
              <p className="text-gray-600 leading-relaxed">Yes, we accept international credit cards, PayPal, and cryptocurrency payments. Bank transfers may have restrictions based on your country.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Will I receive a tax receipt?</h3>
              <p className="text-gray-600 leading-relaxed">Yes, you'll receive an email confirmation immediately after your payment, and a tax-deductible receipt will be sent within 3-5 business days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Make a Difference?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Your support helps us empower students and build awareness in our community through impactful programs and initiatives.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate" className="inline-flex items-center justify-center bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-50 hover:shadow-xl transition-all duration-300">
              Start Your Donation
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center border-2 border-white/30 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300">
              Have Questions?
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}