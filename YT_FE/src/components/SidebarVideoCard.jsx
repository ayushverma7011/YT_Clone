import React from 'react';
import { useNavigate } from 'react-router-dom';

const SidebarVideoCard = ({ video }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate and scroll to top so the new video is visible
    navigate(`/video/${video.videoId}`, { state: { video } });
    window.scrollTo(0, 0);
  };

  return (
    <div 
      onClick={handleClick}
      className="flex gap-2 mb-3 cursor-pointer group"
    >
      {/* Small Thumbnail */}
      <div className="relative min-w-[160px] w-[160px] h-[94px] rounded-lg overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 rounded">
          {video.duration}
        </span>
      </div>

      {/* Video Info */}
      <div className="flex flex-col overflow-hidden">
        <h3 className="text-white text-sm font-bold line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
          {video.title}
        </h3>
        <p className="text-gray-400 text-xs mt-1">{video.channelName}</p>
        <p className="text-gray-400 text-xs">
          {video.views >= 1000000 
            ? `${(video.views / 1000000).toFixed(1)}M` 
            : `${(video.views / 1000).toFixed(0)}K`} views • {video.uploadDate}
        </p>
      </div>
    </div>
  );
};

export default SidebarVideoCard;