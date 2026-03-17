const VideoPlayerSkeleton = () => {
  return (
    <div className="bg-[#0F0F0F] min-h-screen p-4 pt-8 animate-pulse">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          {/* Player Box */}
          <div className="aspect-video bg-[#272727] rounded-xl w-full" />
          
          {/* Title bar */}
          <div className="h-6 bg-[#272727] w-3/4 mt-6 rounded" />
          
          <div className="flex justify-between items-center mt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#272727]" />
              <div className="space-y-2">
                <div className="h-4 w-24 bg-[#272727] rounded" />
                <div className="h-3 w-16 bg-[#272727] rounded" />
              </div>
            </div>
            <div className="h-10 w-32 bg-[#272727] rounded-full" />
          </div>
        </div>
        
        <div className="lg:w-[350px] space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-2">
              <div className="w-40 h-24 bg-[#272727] rounded-lg shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-[#272727] rounded w-full" />
                <div className="h-3 bg-[#272727] rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default VideoPlayerSkeleton;