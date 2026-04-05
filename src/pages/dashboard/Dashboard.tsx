import React from 'react';
import Navbar from '../../Components/common/Navbar';

const Dashboard = () => {
  // Mock data for the cards
  const stats = [
    { label: "Total XP", value: "1230", sub: "+1050 this week", color: "from-purple-600 to-indigo-700", glow: "shadow-purple-500/20" },
    { label: "Hours Trained", value: "89", sub: "Top 5% of Hunters", color: "from-blue-600 to-cyan-700", glow: "shadow-blue-500/20" },
    { label: "Current Rank", value: "S", sub: "National Level Potential", color: "from-orange-500 to-red-600", glow: "shadow-orange-500/20" },
    { label: "Goal Streak", value: "7", sub: "Best: 105 days", color: "from-emerald-500 to-teal-600", glow: "shadow-emerald-500/20" },
  ];

  return (
    <div className='bg-[#03030b] min-h-screen pb-20 font-sans text-white'>
      <Navbar />

      <main className='flex px-8 pt-10 gap-8 max-w-[1400px] mx-auto'>
        
        {/* Left Sidebar: Hunter Profile / Inventory */}
        <aside className='hidden lg:block w-72 bg-gray-900/50 border border-white/5 rounded-[2.5rem] p-6 backdrop-blur-md'>
          <div className='flex flex-col items-center'>
            <div className='w-24 h-24 rounded-full border-2 border-purple-500 mb-4 bg-gradient-to-b from-purple-900 to-black'></div>
            <h2 className='font-bold text-xl'>Jin-Woo</h2>
            <p className='text-purple-400 text-sm mb-6'>Shadow Monarch</p>
            
            <div className='w-full space-y-4'>
              <div className='bg-black/40 p-3 rounded-xl border border-white/5'>
                <p className='text-[10px] uppercase tracking-widest text-gray-500'>Daily Quest</p>
                <p className='text-xs'>100 Pushups: 80/100</p>
                <div className='w-full bg-gray-800 h-1 mt-2 rounded-full overflow-hidden'>
                  <div className='bg-purple-500 h-full w-[80%] shadow-[0_0_8px_#a855f7]'></div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content Area */}
        <section className='flex-1'>
          {/* Header Section */}
          <div className='mb-8'>
            <h1 className='text-4xl font-bold tracking-tight'>
              Welcome back, <span className='text-purple-500 italic'>Sung Jin Woo</span>
            </h1>
            <h3 className='text-gray-400 mt-1 flex items-center gap-2'>
              <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
              System Active • Sunday, April 5 2026
            </h3>
          </div>

          {/* Stats Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5'>
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-3xl bg-gradient-to-br ${stat.color} ${stat.glow} shadow-2xl transition-transform hover:scale-[1.02] cursor-pointer`}
              >
                <p className='uppercase text-[10px] font-black tracking-widest opacity-80'>{stat.label}</p>
                <h2 className='text-6xl font-black my-2 tracking-tighter'>{stat.value}</h2>
                <p className='text-xs font-medium opacity-90'>{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Activity Section Placeholder */}
          <div className='mt-8 bg-gray-900/40 border border-white/5 rounded-[2.5rem] h-[25rem] p-8'>
            <div className='bg-red-900 h-[20rem] w-[50rem]'></div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;