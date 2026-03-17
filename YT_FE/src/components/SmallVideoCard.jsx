import React from 'react';
import { useNavigate } from 'react-router-dom';

const SmallVideoCard = ({ video }) => {
  const navigate = useNavigate();

  // Use the Mongo _id from your backend
  const id = video._id || video.videoId;

  const handleClick = () => {
    // Navigate and scroll to top
    navigate(`/video/${id}`, { state: { video } });
    window.scrollTo(0, 0);
  };

  return (
    <div 
      onClick={handleClick}
      className="flex gap-2 cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative w-40 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnailUrl} 
          className="w-full h-full object-cover group-hover:scale-105 transition" 
          alt={video.title}
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1">
        <h4 className="text-sm font-bold line-clamp-2 text-white group-hover:text-blue-400 transition">
          {video.title}
        </h4>
        <p className="text-[12px] text-gray-400 mt-1">
          {video.user?.channelName || video.channelName}
        </p>
        <p className="text-[12px] text-gray-400">
          {video.views?.toLocaleString()} views • {video.uploadDate || '1 day ago'}
        </p>
      </div>
    </div>
  );
};

export default SmallVideoCard;