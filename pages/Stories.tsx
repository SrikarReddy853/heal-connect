import React, { useState } from 'react';
import Button from '../components/Button';
import { analyzeEmotionalState } from '../services/geminiService';

const Stories: React.FC = () => {
  const [newStory, setNewStory] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [analysis, setAnalysis] = useState<{mood: string, advice: string} | null>(null);

  const [stories, setStories] = useState([
    {
      id: 1,
      author: 'Sunflower92',
      content: 'Today was my last day of chemo! I rang the bell and I could not stop crying. It has been such a long journey.',
      tags: ['Cancer', 'Recovery'],
      likes: 45,
      time: '2h ago'
    },
    {
      id: 2,
      author: 'HeartStrong',
      content: 'Struggling a bit with the new diet restrictions. Does anyone have good low-sodium recipes that actually taste good?',
      tags: ['Heart Disease', 'Diet'],
      likes: 12,
      time: '5h ago'
    }
  ]);

  const handlePost = async () => {
    if (!newStory.trim()) return;
    setIsPosting(true);
    setAnalysis(null);

    // Simulate AI analysis before posting
    const aiResult = await analyzeEmotionalState(newStory);
    setAnalysis(aiResult);

    const story = {
      id: Date.now(),
      author: 'You',
      content: newStory,
      tags: ['General'],
      likes: 0,
      time: 'Just now'
    };

    setStories([story, ...stories]);
    setNewStory('');
    setIsPosting(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Stories of Resilience</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Post Box */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-4">Share your journey</h3>
            <textarea
              value={newStory}
              onChange={(e) => setNewStory(e.target.value)}
              placeholder="What's on your mind today?"
              className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none h-32 outline-none"
            />
            {analysis && (
              <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex gap-3">
                <span className="text-2xl">🧠</span>
                <div>
                  <p className="text-sm font-bold text-indigo-900">AI Emotional Insight:</p>
                  <p className="text-sm text-indigo-700">Mood: {analysis.mood}</p>
                  <p className="text-sm text-indigo-700 italic">"{analysis.advice}"</p>
                </div>
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <Button onClick={handlePost} disabled={isPosting || !newStory.trim()}>
                {isPosting ? 'Analyzing...' : 'Post Story'}
              </Button>
            </div>
          </div>

          {/* Stories List */}
          {stories.map(story => (
            <div key={story.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold">
                    {story.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{story.author}</h4>
                    <span className="text-xs text-slate-500">{story.time}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {story.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed mb-4">
                {story.content}
              </p>
              <div className="flex items-center gap-6 text-slate-500 text-sm border-t border-slate-50 pt-4">
                <button className="flex items-center gap-1 hover:text-teal-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {story.likes} Support
                </button>
                <button className="flex items-center gap-1 hover:text-teal-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Comment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Daily Affirmation</h3>
            <p className="italic opacity-90">"Healing is not linear. Be patient with yourself and trust the process."</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-4">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['#MentalHealth', '#ChemoTips', '#YogaForPain', '#SleepHygiene', '#CaregiverSupport'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-sm hover:bg-slate-100 cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stories;
