import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 to-indigo-50 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
              A safe space to <span className="text-teal-600">heal together.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Facing a health challenge can feel isolating. HealConnect brings together patients, survivors, and caregivers to share stories, find trusted advice, and support one another.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
                  Join the Community
                </Button>
              </Link>
              <Link to="/communities">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                  Explore Communities
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract shapes for background */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </section>

      {/* Value Props */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Community Support', icon: '🤝', desc: 'Connect with people who truly understand what you are going through.' },
              { title: 'AI Emotional Intelligence', icon: '🧠', desc: 'Our AI companion detects emotional needs and offers timely support.' },
              { title: 'Verified Experiences', icon: '✅', desc: 'Real stories from real survivors to help guide your journey.' }
            ].map((card, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Journey */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8 relative">
             {/* Connection Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-0"></div>

            {[
              { step: 1, title: 'Sign Up', desc: 'Anonymously or Verified' },
              { step: 2, title: 'Join Group', desc: 'Find your community' },
              { step: 3, title: 'Share & Heal', desc: 'Post stories, ask questions' },
              { step: 4, title: 'Get Support', desc: 'AI & Peer help' },
            ].map((item) => (
              <div key={item.step} className="relative z-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200 w-64 text-center">
                <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-teal-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <svg className="h-12 w-12 text-teal-400 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01699V21H14.017ZM12.017 16C10.9124 16 10.017 16.8954 10.017 18V21H5.01699V8.00003H19.017V21H14.017V18C14.017 16.8954 13.1216 16 12.017 16Z" />
          </svg>
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
            "I felt so lost after my diagnosis. HealConnect helped me find a mentor who had gone through the exact same treatment. It changed everything for me."
          </blockquote>
          <cite className="not-italic text-teal-200 font-semibold">— Sarah K., Breast Cancer Survivor</cite>
        </div>
      </section>
    </div>
  );
};

export default Home;
