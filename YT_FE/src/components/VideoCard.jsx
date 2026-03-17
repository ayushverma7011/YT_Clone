import { useNavigate } from "react-router";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  console.log(video)

  // Use the Mongo _id as the primary key

  const handleVideoClick = () => {
    // Ensure you are using the actual field name from your DB
    const id = video?._id; 
    if (id) {
      navigate(`/video/${id}`, { state: { video } });
    }
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    // Assuming 'video.user' is a populated field, or 'video.owner'
    const channelId = video?.user?._id || video?.owner; 
    if (channelId) {
      navigate(`/channel/${channelId}`);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full group">
      {/* Clickable Thumbnail */}
      <div
        onClick={handleVideoClick}
        className="relative aspect-video rounded-xl overflow-hidden bg-gray-800 cursor-pointer"
      >
    <img
      src={video?.thumbnailUrl || "https://via.placeholder.com/320x180"} 
      alt={video?.title || "Video Title"}
      className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
    />
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[12px] font-medium px-1.5 py-0.5 rounded-md">
          {video?.duration}
        </span>
      </div>

      <div className="flex gap-3 pt-1">
        <div onClick={handleChannelClick} className="w-9 h-9 rounded-full shrink-0 overflow-hidden mt-1 bg-gray-700 cursor-pointer">
          <img src={video.channelProfileUrl || `https://ui-avatars.com/api/?name=${video.channelName}`} alt="" className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col flex-1">
          <h3 onClick={handleVideoClick} className="text-white font-bold text-sm line-clamp-2 cursor-pointer">
            {video.title}
          </h3>
          <p onClick={handleChannelClick} className="text-[#AAAAAA] text-sm mt-1 hover:text-white cursor-pointer">
            {video?.user?.channelName }
          </p>
          <p className="text-[#AAAAAA] text-sm">
            {video.viewsCount > 0 ?  video.viewsCount : 0} views • {video.uploadDate || "Just now"} 
          </p>
        </div>
      </div>
    </div>
  );
};
export default VideoCard;