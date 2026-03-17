import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom'; // No more Router import needed here
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import Auth from './pages/Auth';
import NavBar from './components/NavBar';
import Sidebar from './components/Sidebar';
import ChannelPage from './pages/ChannelPage';
import Upload from './components/Upload';
import axios from 'axios';
import { SearchResult } from './components/SearchResults';
import { SearchFilterResult } from './components/SearchFilterResult';
import VideoUpload from './components/VideoUpload';

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://localhost:8080';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [user, setUser] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);  
  
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar toggleSidebar={() => setIsSidebarOpen(prev => !prev)} user={user} onUploadClick={()=> setIsUploadOpen(true)} />
        <Upload isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} 
/>
      <div className="flex">
        {isSidebarOpen && (
          <aside className="w-[14%] fixed left-0 top-14 h-[calc(100vh-56px)] border-r hidden md:block bg-white">
            <Sidebar />
          </aside>
        )}
        <main className={`flex-1 !bg-black pt-14 transition-all duration-300 ${isSidebarOpen ? 'md:ml-[14%]' : 'ml-0'}`}>
          <Routes>
            <Route path="/" element={<Home isOpen={isSidebarOpen} />} />
            <Route path="/video/:videoId" element={<VideoPlayer />} />
            <Route path="/auth" element={<Auth setUser={setUser} />} />
            <Route path="/channel/:id" element={<ChannelPage />} />
            <Route path="search/:keyword" element = {<SearchResult/>} />
            <Route path="search-by-category/:key" element = {<SearchFilterResult/>} />
            <Route path= "/upload" element= {<VideoUpload />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;