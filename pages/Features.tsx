import React from 'react';

const Features: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-16">Platform Features</h1>
      
      <div className="space-y-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 bg-teal-50 p-12 rounded-3xl">
             <div className="text-6xl mb-4">🤖</div>
             <h3 className="text-2xl font-bold mb-4">AI Chat Companion</h3>
             <p className="text-slate-700">24/7 empathetic support powered by Gemini. It listens to your concerns and provides medically verified general info and motivational support.</p>
          </div>
          <div className="flex-1">
             <h2 className="text-3xl font-bold mb-4">Emotional State Detection</h2>
             <p className="text-lg text-slate-600">Using advanced NLP, we analyze the tone of posts to detect stress, anxiety, or depression. This allows us to:</p>
             <ul className="list-disc ml-5 mt-4 space-y-2 text-slate-600">
               <li>Alert moderators for critical cases.</li>
               <li>Suggest helpful articles automatically.</li>
               <li>Send calming, supportive messages instantaneously.</li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1 bg-indigo-50 p-12 rounded-3xl">
             <div className="text-6xl mb-4">🩺</div>
             <h3 className="text-2xl font-bold mb-4">Doctor Recommendations</h3>
             <p className="text-slate-700">Community-sourced recommendations for specialists. Find doctors who are not just skilled, but also empathetic listeners.</p>
          </div>
          <div className="flex-1">
             <h2 className="text-3xl font-bold mb-4">Smart Community Matching</h2>
             <p className="text-lg text-slate-600">We don't just dump you in a forum. We match you based on:</p>
             <ul className="list-disc ml-5 mt-4 space-y-2 text-slate-600">
               <li>Diagnosis Type & Stage</li>
               <li>Age & Lifestyle</li>
               <li>Treatment History</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
