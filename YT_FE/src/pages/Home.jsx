import { useEffect, useState } from 'react';
import VideoCard from '../components/VideoCard';
import { FilterBar } from '../components/Filterbar';
import SkeletonCard from '../components/SkeletonCard';
import axios from 'axios';
import { ChevronLeft, ChevronRight } from "lucide-react";

const Home = ({ isOpen }) => {
  const [data, setData] = useState([]);
  const [finalData, setFinalData] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const[page, setPage] = useState(1);
  const[limit, setLimit] = useState(15);


  const fetchDataFromBE = async () => {
  try {
    setIsLoading(true);

    const res = await axios.get(`/api/videos?page=${page}&limit=${limit}`);
    setData(res.data.videos || []);
    setFinalData(res.data.videos || []);

  } catch (err) {
    console.error("failed to get video", err);
    setError("Failed to load videos");
  } finally {
    setIsLoading(false);
  }
};

useEffect(() => {
  fetchDataFromBE();
}, [page]);

  

  


  return (
    <div className={`flex-1 bg-black !w-full min-h-screen overflow-x-hidden transition-all duration-300 ${isOpen ? 'pl-4' : 'pl-1'}`}>
      <FilterBar isOpen={isOpen} />
      
      <div className={`
        p-4 grid gap-x-4 gap-y-8
        ${isOpen 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }
      `}>
        
        {/* --- CONDITIONAL RENDERING LOGIC --- */}

        {isLoading ? (
          // 1. Loading State: Show Skeletons
          [...Array(1)].map((_, i) => <SkeletonCard key={i} />)
        ) : error ? (
          // 2. Error State: Show error message
          <div className="col-span-full text-center py-20">
            <p className="text-gray-400 text-lg">{error}</p>
          </div>
        ) : finalData?.length > 0 ? (
          // 3. Success State: Map through real backend data
          
          data.map((video) => (
            <VideoCard 
              key={video._id || video.videoId} 
              video={{
                ...video,
                // Fallback for fields if your backend naming differs from VideoCard props
                videoId: video._id,
                uploadDate: video.createdAt ? new Date(video.createdAt).toLocaleDateString() : "Recently"
              }} 
            />
            ))
        
            
          
        ) : (
          // 4. Empty State: No videos found in DB
          <div className="col-span-full text-center py-20">
            <p className="text-gray-500 text-xl font-medium">No videos found.</p>
            <p className="text-gray-600 text-sm">Be the first to upload one!</p>
          </div>
        )}

      </div>

      <div className="flex justify-center items-center gap-6 mt-12 mb-8">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          className="flex items-center gap-2 px-5 py-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:hover:bg-zinc-800 disabled:cursor-not-allowed text-white font-medium rounded-full transition-all duration-200 border border-zinc-700 shadow-lg"
        >
        <ChevronLeft size={20} />
        <span>Previous</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-zinc-400 text-sm">Page</span>
          <span className="bg-zinc-800 px-3 py-1 rounded-md text-white font-bold border border-zinc-700">
            {page}
          </span>
        </div>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="flex items-center gap-2 px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium rounded-full transition-all duration-200 border border-zinc-700 shadow-lg"
        >
          <span>Next</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Home;



