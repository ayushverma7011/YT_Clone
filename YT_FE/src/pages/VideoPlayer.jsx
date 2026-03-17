import { useState, useEffect, useRef } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
import { ThumbsUp, ThumbsDown, Share2, Loader2, MoreHorizontal, AlertCircle } from 'lucide-react';
import { CommentSection } from '../components/CommentSection';
import SmallVideoCard from '../components/SmallVideoCard';

const VideoPlayer = () => {
  const { videoId } = useParams();
  const location = useLocation();
  const handleAPICallRef = useRef(false);
  // State Management
  const [video, setVideo] = useState(location.state?.video || null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(!video);
  const [error, setError] = useState(null);
  // UI States
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  const getEmbedUrl = (url) => {
  const videoId = url.split("v=")[1]?.split("&")[0];
  return `https://www.youtube.com/embed/${videoId}`;
};

  const embedUrl = video?.videoUrl
  ? getEmbedUrl(video.videoUrl)
  : null;

  const formatCompact = (num) => {
    return Intl.NumberFormat('en-US', { notation: 'compact' }).format(num || 0);
  };


  // update views api
  const result = async()=>{
    try{
      const res = await axios.post("/api/update-views-count", {videoId});
      // console.log(res);
    }catch(err){
      console.error("Error updating views", err)
    }
  }


    // update likes api
  const likesResult = async()=>{
    try{
      const res = await axios.post("/api/update-likes-count", {videoId});
      setLikesCount(res?.data?.likesCount);
    }catch(err){
      console.error("Error updating views", err)
    }
  }

  const handleUpdateLike = async() => {
    likesResult();
  }

  useEffect(()=>{
    if(handleAPICallRef.current) return;
    handleAPICallRef.current = true;
    result();
  },[videoId]);

  useEffect(() => {
    console.log("Current videoId from URL:", videoId);
    if (!videoId || videoId === "undefined") return;
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch Main Video
        const res = await axios.get(`http://localhost:8080/api/videoById/${videoId}`);

        // Unwrapping the data from your { video: { ... } } backend response
        const actualVideoData = res.data.video || res.data;

        if (!actualVideoData) throw new Error("Video not found");
        setLikesCount(actualVideoData?.likesCount)
        setVideo(actualVideoData);

        // 2. Fetch Related Videos
        const recsResponse = await axios.get(`http://localhost:8080/api/videos`);
        const allVideos = recsResponse.data.videos || recsResponse.data || [];
        setRelatedVideos(allVideos.filter(v => (v._id || v.id) !== videoId));
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [videoId]);

  

  // --- RENDER LOGIC ---

  // 1. Loading State
  if (loading && !video) {
    return (
      <div className="h-screen bg-[#0f0f0f] flex flex-col items-center justify-center text-white">
        <Loader2 className="animate-spin text-red-600" size={48} />
      </div>
    );
  }

  // 2. Error State
  if (error && !video) {
    return (
      <div className="h-screen bg-[#0f0f0f] flex flex-col items-center justify-center text-white p-4">
        <AlertCircle size={48} className="text-gray-500 mb-4" />
        <h2 className="text-xl font-bold">This video isn't available anymore</h2>
        <p className="text-gray-400 mt-2 text-center">Try searching for something else or return home.</p>
        <button onClick={() => window.location.href = '/'} className="mt-6 px-6 py-2 bg-white text-black rounded-full font-bold">Go Home</button>
      </div>
    );
  }

  console.log(video?.videoUrl);

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:px-12 bg-[#0f0f0f] min-h-screen text-white">
      <div className="flex-1 lg:max-w-[calc(100vw-450px)]">

        {/* VIDEO CONTAINER */}

        <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl">
          {/* {(!isReady || loading) && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 z-10">
              <Loader2 className="animate-spin text-red-600" size={40} />
            </div>
          )} */}

          {embedUrl && (
            <div className="relative aspect-video">
  <iframe
    className="absolute top-0 left-0 w-full h-full"
    src={embedUrl}
    title="YouTube video"
    frameBorder="0"
    allow="autoplay; encrypted-media"
    allowFullScreen
  />
</div>
          )}
        </div>

        {/* INFO SECTION */}
        <h1 className="text-xl font-bold mt-4 line-clamp-2">{video?.title}</h1>

        <div className="flex flex-col md:flex-row md:items-center justify-between mt-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-500 shrink-0" />
            <div>
              {/* Corrected path: video.user.channelName */}
              <p className="font-bold text-base leading-none mb-1">
                {video?.user?.channelName || "Channel Name"}
              </p>
              <p className="text-gray-400 text-xs">
                {formatCompact(video?.user?.subscribersCount || 0)} subscribers
              </p>
            </div>
            <button
              onClick={() => setIsSubscribed(!isSubscribed)}
              className={`ml-4 px-4 py-2 rounded-full font-bold text-sm transition-all ${isSubscribed ? 'bg-white/10 text-white' : 'bg-white text-black hover:bg-gray-200'
                }`}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/10 rounded-full">
              <button className="flex items-center gap-2 px-4 py-2 hover:bg-white/20 border-r border-white/10"
              onClick={handleUpdateLike}
              >
                <ThumbsUp size={18} /> <span className="text-sm">{likesCount}</span>
              </button>
              <button className="px-4 py-2 hover:bg-white/20"><ThumbsDown size={18} /></button>
            </div>
            <button className="bg-white/10 p-2.5 rounded-full hover:bg-white/20"><Share2 size={18} /></button>
            <button className="bg-white/10 p-2.5 rounded-full hover:bg-white/20"><MoreHorizontal size={18} /></button>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div
          className="mt-4 p-3 bg-zinc-800/50 rounded-xl cursor-pointer hover:bg-zinc-800 transition"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex gap-2 text-sm font-bold mb-1">
            <span>{formatCompact(video?.viewsCount)} views</span>
            <span>{video?.createdAt && new Date(video.createdAt).toLocaleDateString()}</span>
          </div>
          <p className={`text-sm text-gray-200 whitespace-pre-wrap ${!isExpanded ? 'line-clamp-2' : ''}`}>
            {video?.description || "No description provided."}
          </p>
          <button className="text-white font-bold text-sm mt-1">
            {isExpanded ? "Show less" : "Show more"}
          </button>
        </div>

        <CommentSection videoId={videoId} />
      </div>

      {/* SIDEBAR */}
      <div className="lg:w-[400px] flex flex-col gap-3 shrink-0">
        <h3 className="font-bold text-sm mb-1 text-gray-300">Up Next</h3>
        {relatedVideos.map((item) => (
          <SmallVideoCard key={item._id} video={item} />
        ))}
      </div>
    </div>
  );
};

export default VideoPlayer;