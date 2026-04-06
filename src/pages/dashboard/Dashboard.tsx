import React from 'react';

// --- Sub-Component: Navbar ---
const Navbar = () => {
  const navLinks = ["Dashboard", "Hobbies", "Session", "Goals"];
  return (
    <nav className="w-full flex justify-center pt-6 px-4">
      <div className="h-16 bg-gray-900/80 backdrop-blur-md text-white font-bold flex items-center px-6 w-full max-w-[1200px] rounded-[2rem] border border-purple-900/30 shadow-lg shadow-purple-500/10">
        <div className="flex items-center gap-3 min-w-fit">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-xs shadow-[0_0_10px_#a855f7]">S</div>
          <h1 className="text-xl tracking-tight bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent italic">
            HOBBY HUNTER
          </h1>
        </div>
        <ul className="hidden md:flex flex-1 justify-center gap-2 px-10">
          {navLinks.map((link) => (
            <li key={link} className="cursor-pointer px-4 py-1.5 rounded-xl text-purple-400 transition-all duration-300 hover:text-white hover:bg-purple-600/20">
              {link}
            </li>
          ))}
        </ul>
        <div className="min-w-fit flex items-center gap-4 border-l border-white/10 pl-4 ml-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-purple-500 uppercase tracking-widest leading-none">Rank</p>
            <p className="text-sm text-white leading-none font-black">S-RANK</p>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-purple-500 bg-gradient-to-tr from-purple-900 to-black"></div>
        </div>
      </div>
    </nav>
  );
};

// --- Sub-Component: QuestCard ---
const QuestCard = ({ title, desc, xp, status, color }) => (
  <div className={`min-w-[18rem] h-[10rem] rounded-3xl bg-gray-900/80 border border-white/5 p-5 flex flex-col justify-between hover:border-${color}-500/50 transition-all cursor-pointer group shadow-xl`}>
    <div>
      <div className="flex justify-between items-start">
        <h3 className={`font-bold text-xl group-hover:text-${color}-400 transition-colors`}>{title}</h3>
        <span className={`bg-${color}-500/10 text-${color}-500 text-[10px] px-2 py-1 rounded-md border border-${color}-500/20 uppercase font-bold`}>
          {status}
        </span>
      </div>
      <p className="text-gray-500 text-xs mt-1">{desc}</p>
    </div>
    <div className="flex justify-between items-end">
      <span className={`text-${color}-400 font-mono text-sm font-bold tracking-tighter`}>+{xp} XP</span>
      <button className="text-[10px] text-gray-600 uppercase hover:text-white transition-colors">Details →</button>
    </div>
  </div>
);

const Dashboard = () => {
  const stats = [
    { label: "Total XP", value: "1230", sub: "+1050 this week", color: "from-purple-600 to-indigo-700", glow: "shadow-purple-500/20" },
    { label: "Hours Trained", value: "89", sub: "Top 5% of Hunters", color: "from-blue-600 to-cyan-700", glow: "shadow-blue-500/20" },
    { label: "Current Rank", value: "S", sub: "National Level Potential", color: "from-orange-500 to-red-600", glow: "shadow-orange-500/20" },
    { label: "Goal Streak", value: "7", sub: "Best: 105 days", color: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/20" },
  ];

  return (
    <div className='bg-[#03030b] min-h-screen pb-20 font-sans text-white overflow-x-hidden'>
      <Navbar />

      <main className='flex px-4 md:px-8 pt-10 gap-8 max-w-[1300px] mx-auto'>
        
        {/* Left Sidebar: Character Profile */}
        <aside className='hidden xl:block w-72 bg-gray-900/30 border border-white/5 rounded-[2.5rem] p-6 backdrop-blur-md h-fit sticky top-10'>
          <div className='flex flex-col items-center text-center'>
            <div className='w-28 h-28 rounded-full border-4 border-purple-600 shadow-[0_0_20px_rgba(168,85,247,0.4)] mb-4 bg-gray-800 bg-[url("https://via.placeholder.com/150")] bg-cover'></div>
            <h2 className='font-black text-2xl tracking-tighter'>SUNG JIN-WOO</h2>
            <p className='text-purple-500 text-xs font-mono uppercase tracking-[0.2em] mt-1'>Shadow Monarch</p>
            
            <div className='w-full mt-8 space-y-4'>
              <div className='bg-black/40 p-4 rounded-2xl border border-white/5 text-left'>
                <div className="flex justify-between items-center mb-2">
                  <p className='text-[10px] uppercase font-bold text-gray-500 tracking-widest'>Daily Task</p>
                  <p className='text-[10px] text-purple-400 font-mono'>80%</p>
                </div>
                <p className='text-xs font-medium'>10km Run Progress</p>
                <div className='w-full bg-gray-800 h-1.5 mt-3 rounded-full overflow-hidden'>
                  <div className='bg-purple-500 h-full w-[80%] shadow-[0_0_10px_#a855f7]'></div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content Area */}
        <section className='flex-1 min-w-0'>
          {/* Header Section */}
          <div className='mb-10'>
            <h1 className='text-4xl md:text-5xl font-black tracking-tighter uppercase italic'>
              Welcome back, <span className='text-purple-500'>Hunter</span>
            </h1>
            <div className='flex items-center gap-3 mt-2'>
              <div className='flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full'>
                <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
                <span className='text-[10px] font-bold text-green-500 uppercase tracking-widest'>System Online</span>
              </div>
              <h3 className='text-gray-500 font-mono text-xs uppercase'>Monday, April 6 2026</h3>
            </div>
          </div>

          {/* Stats Grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-[2rem] bg-gradient-to-br ${stat.color} ${stat.glow} shadow-2xl transition-all hover:-translate-y-1 cursor-pointer relative overflow-hidden`}
              >
                <p className='uppercase text-[10px] font-black tracking-widest opacity-70'>{stat.label}</p>
                <h2 className='text-5xl font-black my-2 tracking-tighter'>{stat.value}</h2>
                <p className='text-[10px] font-bold uppercase opacity-80'>{stat.sub}</p>
                {/* Decorative background shape */}
                <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-white/10 rounded-full blur-2xl"></div>
              </div>
            ))}
          </div>

          {/* Activity Section: Today's Quests */}
          <div className='mt-8 bg-gray-900/20 border border-white/5 rounded-[3rem] p-6 md:p-10 backdrop-blur-sm'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4'>
              <div> 
                <h2 className='text-blue-500 font-mono text-xs tracking-[0.3em] uppercase mb-1'>Active Trials</h2>
                <h1 className='text-4xl font-black italic tracking-tighter uppercase'>Daily Quests</h1>
              </div>
              <div className='text-left md:text-right w-full md:w-auto bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10'>
                <h2 className='text-gray-500 font-mono text-[10px] tracking-widest uppercase'>Completion Rate</h2>
                <h1 className='text-3xl font-black text-blue-400 leading-none mt-1'>70%</h1>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className='w-full bg-black/40 rounded-full h-3 mb-12 border border-white/5 overflow-hidden'>
              <div className='h-full rounded-full bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.6)]' style={{ width: '70%' }}></div>
            </div>

            {/* Hobby Cards: Horizontal Scroll */}
            <div className='flex gap-5 overflow-x-auto pb-6 custom-scrollbar'>
              <QuestCard title="Web Dev" desc="Build MERN Dashboard" xp="250" status="Complete" color="purple" />
              <QuestCard title="Gym Session" desc="Shadow Boxing Practice" xp="150" status="Active" color="blue" />
              <QuestCard title="Reading" desc="Light Novel Volume 3" xp="50" status="Active" color="blue" />
              <QuestCard title="Coding" desc="Leetcode Hard Challenge" xp="400" status="Failed" color="red" />
            </div>
          </div>
        </section>
      </main>

      {/* Global CSS for hiding scrollbar or styling it */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 10px; opacity: 0.3; }
      `}} />
    </div>
  );
};

export default Dashboard;