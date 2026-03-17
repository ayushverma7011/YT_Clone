import React from 'react';
import { Home, PlaySquare, Clock, ThumbsUp, ChevronRight, Flame, ShoppingBag, Music2, Gamepad2, Trophy } from 'lucide-react';

const Sidebar = () => {
  // Navigation sections based on YouTube layout requirements
  const mainLinks = [
    { icon: <Home size={20} />, label: 'Home' },
    { icon: <PlaySquare size={20} />, label: 'Shorts' },
    { icon: <PlaySquare size={20} />, label: 'Subscriptions' },
  ];

  const secondaryLinks = [
    { icon: <Clock size={20} />, label: 'History' },
    { icon: <PlaySquare size={20} />, label: 'Your videos' },
    { icon: <Clock size={20} />, label: 'Watch later' },
    { icon: <ThumbsUp size={20} />, label: 'Liked videos' },
  ];

  return (
    <div className="flex flex-col h-full bg-black text-white overflow-y-none !min-w-fit">
      {/* Main Navigation */}
      <div className="px-3 py-2 border-b">
        {mainLinks.map((link) => (
          <div key={link.label} className="flex items-center gap-5 p-2.5 hover:bg-gray-800 rounded-lg cursor-pointer">
            {link.icon}
            <span className="text-sm font-medium">{link.label}</span>
          </div>
        ))}
      </div>

      {/* User Section (Requirement: Static Sidebar functionality) */}
      <div className="px-3 py-2 border-b">
        <div className="flex items-center gap-2 p-2.5">
          <span className="font-bold text-base">You</span>
          <ChevronRight size={16} />
        </div>
        {secondaryLinks.map((link) => (
          <div key={link.label} className="flex items-center gap-5 p-2.5 hover:bg-gray-800 rounded-lg cursor-pointer">
            {link.icon}
            <span className="text-sm">{link.label}</span>
          </div>
        ))}
      </div>

      {/* Explore Section (As seen in Project Objective images) */}
      <div className="px-3 py-2">
        <span className="px-2.5 py-2 font-bold text-base block">Explore</span>
        <div className="flex items-center gap-5 p-2.5 hover:bg-gray-900 rounded-lg cursor-pointer">
          <Flame size={20} />
          <span className="text-sm">Trending</span>
        </div>
        <div className="flex items-center gap-5 p-2.5 hover:bg-gray-800 rounded-lg cursor-pointer">
          <Music2 size={20} />
          <span className="text-sm">Music</span>
        </div>
        <div className="flex items-center gap-5 p-2.5 hover:bg-gray-800 rounded-lg cursor-pointer">
          <Gamepad2 size={20} />
          <span className="text-sm">Gaming</span>
        </div>
        <div className="flex items-center gap-5 p-2.5 hover:bg-gray-800 rounded-lg cursor-pointer">
          <Trophy size={20} />
          <span className="text-sm">Sports</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;