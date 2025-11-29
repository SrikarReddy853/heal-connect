import React, { useState } from 'react';
import { LoginMode } from '../types';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [mode, setMode] = useState<LoginMode>(LoginMode.ANONYMOUS);
  const [handle, setHandle] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // For Aadhaar flow: 1=Input, 2=OTP
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAnonymousLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (handle.length < 3) {
      setError('Handle must be at least 3 characters long.');
      return;
    }
    setError('');
    // Simulate login
    localStorage.setItem('user', JSON.stringify({ name: handle, isAnonymous: true }));
    navigate('/');
  };

  const handleSendOtp = () => {
    // Regex for 12 digit number
    if (!/^\d{12}$/.test(aadhaar)) {
      setError('Please enter a valid 12-digit Aadhaar number.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleVerifyAadhaar = () => {
    if (otp.length !== 6) {
      setError('Please enter the 6-digit OTP sent to your mobile.');
      return;
    }
    // Simulate verification
    localStorage.setItem('user', JSON.stringify({ name: 'Verified User', isAnonymous: false }));
    navigate('/');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-8 text-center bg-teal-600">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-teal-100">Safe, secure, and supportive.</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            className={`flex-1 py-4 font-medium text-lg transition-colors ${
              mode === LoginMode.ANONYMOUS ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50/50' : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => { setMode(LoginMode.ANONYMOUS); setError(''); }}
          >
            Anonymous
          </button>
          <button
            className={`flex-1 py-4 font-medium text-lg transition-colors ${
              mode === LoginMode.AADHAAR ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50/50' : 'text-slate-500 hover:text-slate-700'
            }`}
            onClick={() => { setMode(LoginMode.AADHAAR); setError(''); setStep(1); }}
          >
            Aadhaar
          </button>
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/></svg>
              {error}
            </div>
          )}

          {mode === LoginMode.ANONYMOUS && (
            <form onSubmit={handleAnonymousLogin} className="space-y-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="handle">
                  Create a pseudonymous handle
                </label>
                <input
                  id="handle"
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="e.g. Sunflower92"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-lg"
                  aria-label="Pseudonymous Handle"
                />
                <p className="mt-2 text-xs text-slate-500">
                  No personal details required. Your privacy is our priority.
                </p>
              </div>
              <Button type="submit" fullWidth size="lg">Continue Anonymously</Button>
            </form>
          )}

          {mode === LoginMode.AADHAAR && (
            <div className="space-y-6">
              {step === 1 ? (
                <>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="aadhaar">
                      Enter 12-digit Aadhaar Number
                    </label>
                    <input
                      id="aadhaar"
                      type="text"
                      maxLength={12}
                      value={aadhaar}
                      onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                      placeholder="XXXX XXXX XXXX"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-lg tracking-widest"
                    />
                  </div>
                  <Button onClick={handleSendOtp} fullWidth size="lg">Send OTP</Button>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="otp">
                      Enter 6-digit OTP
                    </label>
                    <input
                      id="otp"
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-lg text-center tracking-widest"
                    />
                    <button 
                      onClick={() => setStep(1)} 
                      className="mt-2 text-sm text-teal-600 hover:text-teal-800 underline"
                    >
                      Change Aadhaar Number
                    </button>
                  </div>
                  <Button onClick={handleVerifyAadhaar} fullWidth size="lg">Verify Aadhaar</Button>
                </>
              )}
              
              <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-blue-800">
                  We only use Aadhaar for verification to ensure a safe community. We <strong>do not</strong> store or display your identity.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
