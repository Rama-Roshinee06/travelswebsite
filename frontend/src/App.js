import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import './index.css';

// --- Assets / Icons (SVG) ---

const icons = {
  user: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  lock: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  eye: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  back: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ),
  plus: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  chart: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  calendar: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  activity: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  download: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  ),
  home: (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  )
};

// --- Shared Components ---

const Logo = () => (
  <div className="flex flex-col items-center">
    <div className="w-20 h-20 bg-primary-pink rounded-full flex items-center justify-center shadow-lg mb-3">
      <svg viewBox="0 0 100 100" className="w-12 h-12 fill-white">
        <path d="M50,20 C35,20 25,30 25,45 C25,60 35,75 50,85 C65,75 75,60 75,45 C75,30 65,20 50,20 Z M50,30 C58,30 65,37 65,45 C65,53 58,60 50,60 C42,60 35,53 35,45 C35,37 42,30 50,30 Z" />
        <circle cx="50" cy="45" r="8" />
      </svg>
    </div>
    <h1 className="text-2xl font-bold text-gray-800">Maatrava</h1>
    <p className="text-gray-500 text-[10px] uppercase tracking-widest font-medium">Maternal & Child Health</p>
  </div>
);

const ProgressBar = ({ step, totalSteps }) => (
  <div className="w-full h-1.5 bg-gray-100 rounded-full mb-8 overflow-hidden">
    <div
      className="h-full bg-primary-pink transition-all duration-500 ease-out"
      style={{ width: `${(step / totalSteps) * 100}%` }}
    />
  </div>
);

const ScreenContainer = ({ children, title, showBack = true, onBack }) => (
  <div className="min-h-screen bg-premium-cream flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-8 relative overflow-hidden min-h-[600px] flex flex-col">
      {showBack && (
        <button
          onClick={onBack}
          className="absolute top-8 left-8 text-gray-400 hover:text-primary-pink p-2 transition-colors z-10"
        >
          {icons.back({ className: "w-6 h-6" })}
        </button>
      )}
      <div className="flex-1 mt-4">
        {title && <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">{title}</h2>}
        {children}
      </div>
    </div>
  </div>
);

const Layout = ({ children }) => (
  <div className="min-h-screen bg-premium-cream pb-24">
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-hidden">
      {children}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-4 flex justify-around items-center z-50">
        <Link to="/dashboard" className="text-primary-pink">{icons.home({ className: "w-6 h-6" })}</Link>
        <Link to="/growth" className="text-gray-400 hover:text-primary-pink transition-colors">{icons.chart({ className: "w-6 h-6" })}</Link>
        <div className="relative -top-8">
          <Link to="/logs" className="w-14 h-14 bg-primary-pink rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform">
            {icons.plus({ className: "w-8 h-8" })}
          </Link>
        </div>
        <Link to="/vaccinations" className="text-gray-400 hover:text-primary-pink transition-colors">{icons.calendar({ className: "w-6 h-6" })}</Link>
        <Link to="/reports" className="text-gray-400 hover:text-primary-pink transition-colors">{icons.download({ className: "w-6 h-6" })}</Link>
      </nav>
    </div>
  </div>
);

// --- Pages ---

const LoginPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-premium-cream flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl p-10 flex flex-col items-center">
        <Logo />
        <div className="w-full mt-10 space-y-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              {icons.user({ className: "w-5 h-5" })}
            </span>
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-premium-cream border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-pink transition-all outline-none"
            />
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              {icons.lock({ className: "w-5 h-5" })}
            </span>
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-premium-cream border-none rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-primary-pink transition-all outline-none"
            />
            <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-primary-pink">
              {icons.eye({ className: "w-5 h-5" })}
            </button>
          </div>
          <div className="text-right">
            <a href="#" className="text-xs text-gray-400 hover:text-primary-pink font-medium">Forgot Password?</a>
          </div>
          <button
            onClick={() => navigate('/onboarding/language')}
            className="w-full gradient-btn text-white font-bold py-4 rounded-2xl shadow-lg mt-4"
          >
            Login
          </button>

          <div className="flex items-center gap-4 py-4">
            <div className="flex-1 h-[1px] bg-gray-100"></div>
            <span className="text-xs text-gray-400 font-medium">Or</span>
            <div className="flex-1 h-[1px] bg-gray-100"></div>
          </div>

          <button className="w-full border border-gray-100 py-3.5 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all font-medium text-gray-600 bg-white shadow-sm">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
            Continue with Google
          </button>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account? <a href="#" className="text-primary-pink font-bold hover:underline">Create one</a>
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Onboarding Flow ---

const LanguageSelection = () => {
  const navigate = useNavigate();
  const languages = ['English', 'Hindi', 'Malayalam', 'Tamil', 'Telugu'];
  return (
    <ScreenContainer onBack={() => navigate('/')} title="Preferred Language">
      <ProgressBar step={1} totalSteps={5} />
      <div className="space-y-3">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => navigate('/onboarding/name')}
            className="w-full text-left bg-premium-cream p-5 rounded-2xl hover:bg-soft-pink transition-all flex justify-between items-center group active:scale-[0.98]"
          >
            <span className="font-semibold text-gray-700 group-hover:text-primary-pink">{lang}</span>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary-pink opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
            </div>
          </button>
        ))}
      </div>
    </ScreenContainer>
  );
};

const NameEntry = () => {
  const navigate = useNavigate();
  return (
    <ScreenContainer onBack={() => navigate('/onboarding/language')} title="What's your name?">
      <ProgressBar step={2} totalSteps={5} />
      <div className="space-y-8 flex flex-col h-full">
        <div className="bg-premium-cream p-6 rounded-[2rem]">
          <input
            type="text"
            placeholder="Type your name..."
            className="w-full bg-transparent border-none rounded-2xl py-2 focus:ring-0 transition-all text-xl font-medium text-gray-800 placeholder:text-gray-400"
            autoFocus
          />
        </div>
        <button
          onClick={() => navigate('/onboarding/location')}
          className="w-full gradient-btn text-white font-bold py-5 rounded-[1.5rem] shadow-xl text-lg mt-auto"
        >
          Proceed
        </button>
      </div>
    </ScreenContainer>
  );
};

const LocationEntry = () => {
  const navigate = useNavigate();
  return (
    <ScreenContainer onBack={() => navigate('/onboarding/name')} title="Where are you from?">
      <ProgressBar step={3} totalSteps={5} />
      <div className="space-y-8 flex flex-col h-full">
        <div className="bg-premium-cream p-6 rounded-[2rem]">
          <input
            type="text"
            placeholder="Place"
            className="w-full bg-transparent border-none rounded-2xl py-2 focus:ring-0 transition-all text-xl font-medium text-gray-800 placeholder:text-gray-400"
          />
        </div>
        <button
          onClick={() => navigate('/onboarding/children')}
          className="w-full gradient-btn text-white font-bold py-5 rounded-[1.5rem] shadow-xl text-lg mt-auto"
        >
          Proceed
        </button>
      </div>
    </ScreenContainer>
  );
};

const ChildChoice = () => {
  const navigate = useNavigate();
  return (
    <ScreenContainer onBack={() => navigate('/onboarding/location')} title="Is this your first child?">
      <ProgressBar step={4} totalSteps={5} />
      <div className="flex flex-col gap-6 py-10">
        <button
          onClick={() => navigate('/onboarding/delivery')}
          className="w-full p-8 bg-soft-pink text-primary-pink font-bold rounded-[2rem] flex flex-col items-center gap-3 shadow-md hover:shadow-xl transition-all border-2 border-transparent hover:border-primary-pink"
        >
          <span className="text-4xl">👶</span>
          <span className="text-xl">Yes, it is</span>
        </button>
        <button
          onClick={() => navigate('/onboarding/delivery')}
          className="w-full p-8 bg-gray-50 text-gray-400 font-bold rounded-[2rem] flex flex-col items-center gap-3 shadow-sm hover:shadow-lg transition-all border-2 border-transparent hover:border-gray-200"
        >
          <span className="text-4xl opacity-50">👶👶</span>
          <span className="text-xl">No, I've had more</span>
        </button>
      </div>
    </ScreenContainer>
  );
};

const DeliveryEntry = () => {
  const navigate = useNavigate();
  return (
    <ScreenContainer onBack={() => navigate('/onboarding/children')} title="Post-Delivery Check">
      <ProgressBar step={5} totalSteps={5} />
      <div className="space-y-8 flex flex-col h-full">
        <div className="bg-premium-cream p-8 rounded-[2rem]">
          <p className="text-gray-500 mb-4 font-medium text-center">How long has it been since delivery?</p>
          <select className="w-full bg-white border-2 border-soft-pink rounded-xl p-4 focus:ring-2 focus:ring-primary-pink transition-all text-gray-800 font-semibold appearance-none text-center">
            <option>1 week</option>
            <option>2 weeks</option>
            <option>1 month</option>
            <option>3 months</option>
            <option>6 months</option>
            <option>Over 1 year</option>
          </select>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full gradient-btn text-white font-bold py-5 rounded-[1.5rem] shadow-xl text-lg mt-auto"
        >
          Complete Setup
        </button>
      </div>
    </ScreenContainer>
  );
};

// --- Main App Logic (Dashboard & Forms) ---

const Dashboard = () => {
  return (
    <Layout>
      <header className="p-8 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Hello, Rama</h2>
            <p className="text-gray-500 font-medium">Welcome back to Maatrava</p>
          </div>
          <div className="w-12 h-12 bg-soft-pink rounded-full flex items-center justify-center text-primary-pink">
            {icons.user({ className: "w-6 h-6" })}
          </div>
        </div>
      </header>

      <div className="px-6 space-y-6">
        {/* Growth Card */}
        <div className="bg-primary-pink rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-lg font-bold opacity-90">Baby's Growth</h3>
            <div className="flex items-end gap-2 mt-2">
              <span className="text-4xl font-bold">4.2</span>
              <span className="text-lg mb-1 font-medium italic opacity-80">kg</span>
            </div>
            <p className="text-sm mt-1 opacity-80">+0.5kg from last month</p>
            <div className="mt-4 flex gap-4">
              <div className="bg-white/20 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm">54 cm</div>
              <div className="bg-white/20 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm">O+ Blood</div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/logs" className="bg-soft-lavender p-5 rounded-[1.5rem] flex flex-col gap-3 group">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-purple-600 shadow-sm group-hover:scale-110 transition-transform">
              {icons.activity({ className: "w-6 h-6" })}
            </div>
            <span className="font-bold text-gray-700">Feeding Log</span>
          </Link>
          <Link to="/vaccinations" className="bg-soft-blue p-5 rounded-[1.5rem] flex flex-col gap-3 group">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-110 transition-transform">
              {icons.calendar({ className: "w-6 h-6" })}
            </div>
            <span className="font-bold text-gray-700">Vaccine Due</span>
          </Link>
        </div>

        {/* Alerts / AI Prediction */}
        <div className="bg-soft-green/30 border-l-4 border-soft-green p-4 rounded-r-2xl">
          <div className="flex gap-3">
            <span className="text-xl">✨</span>
            <div>
              <p className="font-bold text-gray-800 text-sm">AI Wellness Alert</p>
              <p className="text-xs text-gray-600">Your baby's sleep pattern is improving! Keep the routine consistent.</p>
            </div>
          </div>
        </div>

        {/* Recent Logs List */}
        <div className="pb-10">
          <h3 className="font-bold text-gray-800 mb-4 flex justify-between items-center">
            Recent Activity
            <span className="text-primary-pink text-xs font-bold uppercase cursor-pointer">View All</span>
          </h3>
          <div className="space-y-3">
            {[
              { title: 'Breastfeeding', time: '2 hours ago', val: '15 mins', icon: '🍼', color: 'bg-orange-50' },
              { title: 'Sleep Duration', time: 'Last night', val: '8.5 hours', icon: '😴', color: 'bg-indigo-50' },
              { title: 'Weight Check', time: 'Jan 30', val: '4.2 kg', icon: '⚖️', color: 'bg-pink-50' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-xl`}>{item.icon}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-400">{item.time}</p>
                </div>
                <span className="font-bold text-gray-700 text-sm">{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

const GrowthForm = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="p-8">
        <Link to="/dashboard" className="text-gray-400 mb-4 block">{icons.back({ className: "w-6 h-6" })}</Link>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Record Growth</h2>
        <div className="space-y-6">
          <div className="bg-premium-cream p-5 rounded-2xl">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Weight (kg)</label>
            <input type="number" placeholder="0.0" className="w-full bg-transparent border-none text-2xl font-bold focus:ring-0 text-gray-800" />
          </div>
          <div className="bg-premium-cream p-5 rounded-2xl">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Height (cm)</label>
            <input type="number" placeholder="0" className="w-full bg-transparent border-none text-2xl font-bold focus:ring-0 text-gray-800" />
          </div>
          <div className="bg-premium-cream p-5 rounded-2xl">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Head Circumference (cm)</label>
            <input type="number" placeholder="0" className="w-full bg-transparent border-none text-2xl font-bold focus:ring-0 text-gray-800" />
          </div>
          <button className="w-full gradient-btn text-white font-bold py-5 rounded-2xl shadow-xl">
            Save Measurement
          </button>
        </div>

        <div className="mt-10">
          <h3 className="font-bold text-gray-800 mb-4">Growth Trend</h3>
          <div className="h-48 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100 flex items-center justify-center text-gray-400 italic">
            [ Growth Chart Placeholder ]
          </div>
        </div>
      </div>
    </Layout>
  );
};

const VaccinationList = () => {
  const vaccines = [
    { name: 'BCG', age: 'Birth', status: 'Completed', date: 'Jan 10' },
    { name: 'Hep B1', age: 'Birth', status: 'Completed', date: 'Jan 10' },
    { name: 'OPV 1', age: '6 Weeks', status: 'Upcoming', date: 'Feb 21' },
    { name: 'Pentavalent 1', age: '6 Weeks', status: 'Upcoming', date: 'Feb 21' },
    { name: 'Rota 1', age: '6 Weeks', status: 'Upcoming', date: 'Feb 21' },
  ];

  return (
    <Layout>
      <div className="p-8">
        <Link to="/dashboard" className="text-gray-400 mb-4 block">{icons.back({ className: "w-6 h-6" })}</Link>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Vaccination Schedule</h2>
        <div className="space-y-4">
          {vaccines.map((v, i) => (
            <div key={i} className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <div className={`w-3 h-3 rounded-full ${v.status === 'Completed' ? 'bg-green-400' : 'bg-orange-400'}`}></div>
              <div className="flex-1">
                <p className="font-bold text-gray-800">{v.name}</p>
                <p className="text-xs text-gray-400">{v.age} • {v.date}</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${v.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                {v.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

const LogsPage = () => {
  return (
    <Layout>
      <div className="p-8">
        <Link to="/dashboard" className="text-gray-400 mb-4 block">{icons.back({ className: "w-6 h-6" })}</Link>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Logs</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: 'Feeding', icon: '🍼', color: 'bg-orange-50' },
            { title: 'Sleep', icon: '😴', color: 'bg-indigo-50' },
            { title: 'Medicine', icon: '💊', color: 'bg-blue-50' },
            { title: 'Diaper', icon: '🧷', color: 'bg-green-50' },
            { title: 'Tummy Time', icon: '🤸', color: 'bg-yellow-50' },
            { title: 'Mood', icon: '😊', color: 'bg-pink-50' },
          ].map((item, i) => (
            <button key={i} className="p-6 bg-white border border-gray-100 rounded-[2rem] flex flex-col items-center gap-3 hover:shadow-lg transition-all active:scale-95">
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl`}>{item.icon}</div>
              <span className="font-bold text-gray-700">{item.title}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 bg-premium-cream p-6 rounded-[2rem]">
          <h4 className="font-bold text-gray-800 mb-4">Quick Feeding Note</h4>
          <textarea placeholder="Any specific details?" className="w-full bg-white rounded-xl p-4 border-none focus:ring-2 focus:ring-primary-pink min-h-[100px]"></textarea>
          <button className="w-full gradient-btn text-white font-bold py-4 rounded-xl shadow-lg mt-4">
            Save Activty
          </button>
        </div>
      </div>
    </Layout>
  );
};

const ReportsPage = () => {
  return (
    <Layout>
      <div className="p-8">
        <Link to="/dashboard" className="text-gray-400 mb-4 block">{icons.back({ className: "w-6 h-6" })}</Link>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Health Reports</h2>

        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm mb-6">
          <h3 className="font-bold text-gray-800 mb-2">Monthly Summary</h3>
          <p className="text-xs text-gray-400 mb-4">Growth, Vaccines, and Daily Activity for January</p>
          <button className="w-full bg-gray-50 text-gray-700 font-bold py-3 pt-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
            {icons.download({ className: "w-5 h-5" })}
            Download PDF
          </button>
        </div>

        <div className="bg-primary-pink/10 rounded-[2rem] p-6 border-2 border-primary-pink/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-primary-pink">AI Health Analysis</h3>
            <span className="text-[10px] font-bold text-white bg-primary-pink px-2 py-0.5 rounded-full uppercase">Pro</span>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-2 text-sm text-gray-700">
              <span className="text-primary-pink">●</span>
              Growth is within the 75th percentile for this age.
            </li>
            <li className="flex gap-2 text-sm text-gray-700">
              <span className="text-primary-pink">●</span>
              Vaccination coverage is 100% up to date.
            </li>
            <li className="flex gap-2 text-sm text-gray-700">
              <span className="text-primary-pink">●</span>
              Feeding frequency matches recommended levels.
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

// --- App Root ---

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/onboarding/language" element={<LanguageSelection />} />
        <Route path="/onboarding/name" element={<NameEntry />} />
        <Route path="/onboarding/location" element={<LocationEntry />} />
        <Route path="/onboarding/children" element={<ChildChoice />} />
        <Route path="/onboarding/delivery" element={<DeliveryEntry />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/growth" element={<GrowthForm />} />
        <Route path="/vaccinations" element={<VaccinationList />} />
        <Route path="/logs" element={<LogsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
