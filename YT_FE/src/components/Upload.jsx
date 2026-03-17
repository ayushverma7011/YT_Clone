import React, { useState, useRef, useEffect } from 'react';
import { X, ImageIcon, Film, Play, Loader2 } from 'lucide-react';
import axios from 'axios';

const Upload = ({ isOpen, onClose }) => {
  const [videoData, setVideoData] = useState({ title: '', description: '' });
  const [thumbnail, setThumbnail] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [previews, setPreviews] = useState({ thumbnail: null, video: null });
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const thumbInputRef = useRef(null);
  const videoInputRef = useRef(null);

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previews.thumbnail) URL.revokeObjectURL(previews.thumbnail);
      if (previews.video) URL.revokeObjectURL(previews.video);
    };
  }, [previews]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    setVideoData({ ...videoData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      // Revoke old preview if it exists
      if (previews[type]) URL.revokeObjectURL(previews[type]);

      const url = URL.createObjectURL(file);
      if (type === 'thumbnail') {
        setThumbnail(file);
        setPreviews(prev => ({ ...prev, thumbnail: url }));
      } else {
        setVideoFile(file);
        setPreviews(prev => ({ ...prev, video: url }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!videoFile || !videoData.title) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('title', videoData.title);
    formData.append('description', videoData.description);
    formData.append('video', videoFile);
    formData.append('thumbnail', thumbnail);

    try {
      const response = await axios.post("http://localhost:8080/api/video/publish", formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(percentCompleted);
        }
      });

      alert("Video published successfully!");
      // Reset State
      setVideoData({ title: '', description: '' });
      setThumbnail(null);
      setVideoFile(null);
      setPreviews({ thumbnail: null, video: null });
      setProgress(0);
      onClose();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#282828] w-full max-w-4xl rounded-2xl overflow-hidden border border-gray-700 shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-[#282828] sticky top-0 z-10">
          <h2 className="text-xl font-bold text-white">Upload video</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Form Body - Scrollable */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-lg font-semibold text-white">Details</h3>
              
              <div className="space-y-4">
                <div className="relative group">
                  <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Title (required)</label>
                  <input 
                    name="title"
                    required
                    placeholder="Add a title"
                    value={videoData.title}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-gray-600 rounded-md p-3 text-white focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div className="relative group">
                  <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Description</label>
                  <textarea 
                    name="description"
                    rows="4"
                    placeholder="Tell viewers about your video"
                    value={videoData.description}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-gray-600 rounded-md p-3 text-white focus:border-blue-500 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              {/* Thumbnail Section */}
              <div className="space-y-3">
                <label className="block text-xs font-medium text-gray-400 uppercase">Thumbnail</label>
                <input type="file" accept="image/*" className="hidden" ref={thumbInputRef} onChange={(e) => handleFileChange(e, 'thumbnail')} />
                <div 
                  onClick={() => thumbInputRef.current.click()}
                  className={`w-40 aspect-video rounded-md border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${previews.thumbnail ? 'border-transparent' : 'border-gray-600 hover:border-gray-400 bg-[#121212]'}`}
                >
                  {previews.thumbnail ? (
                    <img src={previews.thumbnail} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-gray-500 flex flex-col items-center">
                      <ImageIcon size={24} />
                      <span className="text-[10px] mt-1 font-bold">Upload</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Video Preview */}
            <div className="space-y-6">
              <div className="bg-[#121212] rounded-xl overflow-hidden aspect-video border border-gray-700 flex flex-col items-center justify-center relative group">
                {previews.video ? (
                  <video src={previews.video} className="w-full h-full object-contain" controls />
                ) : (
                  <div className="flex flex-col items-center text-gray-500">
                    <Play size={40} className="mb-2 opacity-20" />
                    <p className="text-xs font-medium">No video selected</p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={(e) => handleFileChange(e, 'video')} />
                <button 
                  type="button"
                  onClick={() => videoInputRef.current.click()}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2 rounded-md font-medium transition-colors"
                >
                  <Film size={18} />
                  {videoFile ? 'Change Video' : 'Select Video'}
                </button>
                {videoFile && <p className="text-[10px] text-gray-500 truncate text-center italic">{videoFile.name}</p>}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {isUploading && (
            <div className="mt-8 space-y-2">
              <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500 h-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-blue-400 text-right font-medium">Uploading: {progress}%</p>
            </div>
          )}

          {/* Footer */}
          <div className="pt-6 flex items-center justify-between border-t border-gray-700 mt-8">
            <p className="text-[10px] text-gray-500 max-w-sm">
              By submitting your videos, you agree to the Terms of Service.
            </p>
            <div className="flex gap-3">
               <button 
                 type="button" 
                 onClick={onClose} 
                 disabled={isUploading}
                 className="px-4 py-2 text-white font-bold text-sm hover:text-gray-300 disabled:opacity-50"
               >
                 Cancel
               </button>
               <button 
                type="submit"
                disabled={!videoFile || !videoData.title || isUploading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-8 py-2 rounded-full font-bold transition-all shadow-lg flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Publishing...
                  </>
                ) : 'Publish'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;