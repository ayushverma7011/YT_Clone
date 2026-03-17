import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import { FilterBar } from "./Filterbar";

export const SearchResult = () => {
  const { keyword } = useParams();
  const [allResults, setAllResults] = useState([]);

  const getResultByKeyword = async () => {
    try {
      const result = await axios.get(`/api/search/${keyword}`);
      setAllResults(result.data.videos);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getResultByKeyword();
  }, [keyword]);

  return (
    <div className="flex-1 bg-black !w-full min-h-screen overflow-x-hidden transition-all duration-300 pl-4">

        <div className="my-2"><FilterBar/></div>

        <div className={`
        p-4 grid gap-x-4 gap-y-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`}>
      {allResults?.length > 0 &&
        allResults.map((video) => (
          <VideoCard
            key={video._id}
            video={{
              ...video,
              videoId: video._id,
              uploadDate: video.createdAt
                ? new Date(video.createdAt).toLocaleDateString()
                : "Recently"
            }}
          />
        ))}
        </div>
    </div>
  );
};