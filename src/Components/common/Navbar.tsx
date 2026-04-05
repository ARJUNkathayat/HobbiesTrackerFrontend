import React from 'react';

const Navbar = () => {
  const navLinks = ["Dashboard", "Hobbies", "Session", "Goals"];

  return (
    <nav className="w-full flex justify-center pt-6">
      {/* Main Container: Fixed width replaced with max-width for better responsiveness */}
      <div className="h-16 bg-gray-900 text-white font-bold flex items-center px-6 w-full max-w-[75rem] rounded-[2rem] border border-purple-900/30 shadow-lg shadow-purple-500/10">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3 min-w-fit">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-[10px]">
             {/* Replace with your S-Rank icon */}
             S
          </div>
          <h1 className="text-xl tracking-tight bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
            Hobby Hunter
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-1 justify-center gap-4 px-10">
          {navLinks.map((link) => (
            <li 
              key={link}
              className="cursor-pointer px-4 py-1.5 rounded-xl text-purple-400 transition-all duration-300 hover:text-white hover:bg-purple-600/80 hover:shadow-[0_0_15px_rgba(147,51,234,0.4)]"
            >
              {link}
            </li>
          ))}
        </ul>

        {/* Profile/System Info Section */}
        <div className="min-w-fit flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-purple-500 uppercase tracking-widest leading-none">Rank</p>
            <p className="text-sm text-white leading-none">E-Rank</p>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-purple-500 bg-gray-800 overflow-hidden">
             {/* User Avatar */}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;