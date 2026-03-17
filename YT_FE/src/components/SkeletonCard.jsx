const SkeletonCard = () => {
  return (
    <div className="flex flex-col gap-3 w-full animate-pulse">
      {/* Thumbnail Placeholder */}
      <div className="aspect-video w-full bg-[#272727] rounded-xl" />
      
      <div className="flex gap-3">
        {/* Avatar Placeholder */}
        <div className="w-9 h-9 rounded-full bg-[#272727] shrink-0" />
        
        <div className="flex flex-col gap-2 w-full">
          {/* Title Lines */}
          <div className="h-4 w-[90%] bg-[#272727] rounded" />
          <div className="h-4 w-[70%] bg-[#272727] rounded" />
          
          {/* Metadata Line */}
          <div className="h-3 w-[50%] bg-[#272727] mt-1 rounded" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;