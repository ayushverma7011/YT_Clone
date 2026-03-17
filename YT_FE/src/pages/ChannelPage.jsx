import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // Fixed import
import { FolderOpen } from 'lucide-react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/slice/userSlice';
import { useSelector } from 'react-redux';

const ChannelPage = () => {
  const [activeTab, setActiveTab] = useState('videos');
  const navigate = useNavigate();

  const userRedux = useSelector((state) => state.user);
  const {id} = useParams()
  console.log("id from channel", id)

  const getUserById = async()=>{
    try{
      const result = await axios.get(`/api/channel/${id}`)
      return result;
    }catch(err){
      console.error(err);
    }
  }

  const [channelInfo, setchannelInfo] = useState(null);
  const [channelVideos, setChannelVideos] = useState([]);


  useEffect(() => {
  const fetchChannel = async () => {
    const result = await getUserById();

    const info = {
      username: result?.data?.videos[0]?.user?.channelName ?? userRedux?.channelName,
      handle: result?.data?.videos[0]?.user?.email ?? userRedux?.email,
      videoCount: result?.data?.videos?.length,
      bio: "no bio",
      profilePic: "https://cdn-icons-png.flaticon.com/512/5726/5726678.png"
    };
    const videosArray = result?.data?.videos;
    setChannelVideos(videosArray);
    setchannelInfo(info);
  };

  fetchChannel();
}, [id]);

  const handleVideoClick = (video) => {
    // Navigating using _id since that's what is in your mock data
    navigate(`/video/${video._id}`, { state: { video } });
  };

  const dispatch = useDispatch();

  const handleLogoutuser = async()=>{
    try{
      const result = await axios.post("/api/user/logout", {});
      console.log(result);
    }catch(err){
      console.error(err);
    }
  }

  return (
    <div className="flex-1 bg-[#0f0f0f] min-h-screen text-white px-4 md:px-16 pt-8">
      
      {/* 1. Profile Header Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-10">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-white flex items-center justify-center border-4 border-gray-800 shrink-0">
          <img 
            src={channelInfo?.profilePic} 
            alt="profile" 
            className="w-full h-full object-contain p-4"
          />
        </div>

        <div className="flex flex-col text-center md:text-left pt-2">
          <h1 className="text-3xl md:text-4xl font-bold mb-1">{channelInfo?.username}</h1>
          <div className="flex items-center justify-center md:justify-start gap-1 text-gray-400 text-sm mb-2">
            <span>{channelInfo?.handle}</span>
            <span className="mx-1">•</span>
            <span>{channelInfo?.videoCount} videos</span>
          </div>
          <p className="text-gray-400 text-sm mb-6">{channelInfo?.bio}</p>
          
          <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm w-fit mx-auto md:mx-0 hover:bg-gray-200 transition"
          onClick={()=>{
            handleLogoutuser();
            dispatch(logout());
            navigate("/")
          }}
          >
            Log out
          </button>
        </div>
      </div>

      <hr className="border-white/10 mb-2" />

      {/* 2. Tabs Section */}
      <div className="flex items-center gap-4 md:gap-8 border-b border-white/10 overflow-x-auto no-scrollbar">
        {['videos', 'playlists', 'community'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-medium uppercase tracking-wider transition-all duration-200 whitespace-nowrap border-b-2 ${
              activeTab === tab 
              ? 'border-white text-white' 
              : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3. Conditional Content Rendering */}
      <div className="mt-8">
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 animate-in fade-in duration-500">
             {channelVideos.length > 0 &&  channelVideos.map((video) => (
              /* Added onClick here to make the whole card clickable */
              <div 
                key={video._id} 
                onClick={() => handleVideoClick(video)}
                className="flex flex-col gap-2 group cursor-pointer"
              >
                <div className="aspect-video rounded-xl overflow-hidden bg-gray-800 relative">
                  <img 
                    src={video.thumbnailUrl} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                    alt={video.title} 
                  />
                </div>
                <div className="mt-1">
                  <h3 className="font-bold text-sm line-clamp-2 leading-snug mb-1 group-hover:text-blue-400 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-400 text-[11px] font-mono">Create at {video.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'playlists' && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in-95 duration-300">
            <div className="bg-white/5 p-6 rounded-full mb-4">
              <FolderOpen size={48} className="text-gray-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">No playlist is available</h2>
            <p className="text-gray-400 text-sm max-w-xs">
              This channel hasn't created any playlists yet.
            </p>
          </div>
        )}

        {activeTab === 'community' && (
          <div className="flex justify-center py-20 text-gray-500 italic">
            Community posts will appear here.
          </div>
        )}
      </div>
    </div>
  );
}

export default ChannelPage;