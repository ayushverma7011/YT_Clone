import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Upload, Type, AlignLeft, Film, ImageIcon } from "lucide-react";

const VideoUpload = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        videoUrl: "",
        thumbnailUrl: ""
    });

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // ✅ GET categories directly from input
        const categoryInput = e.target.categories.value;

        const finalData = {
            ...formData,
            categories: categoryInput
                .toLowerCase()
                .split(",")
                .map((c) => c.trim().replace(/\s+/g, "-"))
        };


        try {
            const res = await axios.post(
                "http://localhost:8080/api/video",
                finalData
            );

            console.log(res.data);
            alert("Video uploaded successfully!");
            navigate("/");
        } catch (err) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-4 sm:p-8 flex justify-center">
            <div className="w-full max-w-2xl bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                
                <div className="flex items-center gap-3 mb-8">
                    <Upload className="text-red-600" size={32} />
                    <h1 className="text-2xl font-bold">Upload Video</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Title */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-400">
                            <Type size={18} /> Title
                        </label>
                        <input
                            required
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter a catchy title"
                            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-400">
                            <AlignLeft size={18} /> Description
                        </label>
                        <textarea
                            required
                            name="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="What's your video about?"
                            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 resize-none"
                        />
                    </div>

                    {/* Video + Thumbnail */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-400">
                                <Film size={18} /> Video URL
                            </label>
                            <input
                                required
                                name="videoUrl"
                                value={formData.videoUrl}
                                onChange={handleChange}
                                placeholder="Video Link"
                                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-400">
                                <ImageIcon size={18} /> Thumbnail URL
                            </label>
                            <input
                                required
                                name="thumbnailUrl"
                                value={formData.thumbnailUrl}
                                onChange={handleChange}
                                placeholder="Image Link"
                                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
                            />
                        </div>
                    </div>

                    {/* ✅ Categories Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">
                            Categories
                        </label>
                        <input
                            name="categories"  // 🔥 critical
                            placeholder="react js, web development"
                            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 rounded-lg font-bold text-lg ${
                            loading
                                ? "bg-zinc-700 cursor-not-allowed"
                                : "bg-red-600 hover:bg-red-700"
                        }`}
                    >
                        {loading ? "Publishing..." : "Publish Video"}
                    </button>

                </form>
            </div>
        </div>
    );
};

export default VideoUpload;