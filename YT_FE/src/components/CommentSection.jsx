import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, MoreVertical, Edit2, Trash2, X, Check } from 'lucide-react';

export const CommentSection = ({ videoId }) => {
  const [comments, setComments] = useState([]); // Initialized as array
  const [newComment, setNewComment] = useState("");
  const [showButtons, setShowButtons] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // 1. READ - Fixed with Array check
  useEffect(() => {
    const fetchComments = async () => {
      try {
        if (!videoId) return;
        const res = await axios.get(`http://localhost:8080/api/comments/${videoId}`);

        // FIX: Ensure we only set an array to state
        const data = Array.isArray(res.data) ? res.data : (res.data.comments || []);
        console.log(data)
        setComments(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setComments([]); // Fallback to empty array on error
      }
    };
    fetchComments();
  }, [videoId]);

  // 2. CREATE - Updated for potential object responses
  const handleAddComment = async (e) => {
    if (e) e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await axios.post(`http://localhost:8080/api/add-comment`, {
        videoId,
        content: newComment,
        userId: "69adc08f3f77e7b2ffc1e2e0",
      });

      // FIX: Extract the comment object if wrapped in res.data.comment
      const addedComment = res.data.comment || res.data;
      setComments(prev => [addedComment, ...prev]);
      setNewComment("");
      setShowButtons(false);
    } catch (err) {
      console.error("Error posting comment", err);
    }
  };

  const handleCancel = () => {
    setNewComment("");
    setShowButtons(false);
  };

  // 3. DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/comments/${id}`);
      setComments(comments.filter(c => c._id !== id));
    } catch (err) {
      alert("Error deleting comment", err);
    }
  };

  // 4. UPDATE - Updated for potential object responses
  const handleUpdate = async (id) => {
    try {
      const res = await axios.put(`http://localhost:8080/api/comments/${id}`, {
        text: editText
      });

      const updatedComment = res.data.comment || res.data;
      setComments(comments.map(c => (c._id === id ? updatedComment : c)));
      setEditingId(null);
    } catch (err) {
      alert("Error updating comment", err);
    }
  };

  return (
    <div className="mt-8 text-white max-w-4xl">
      <h3 className="text-xl font-bold mb-6">
        {Array.isArray(comments) ? comments.length : 0} Comments
      </h3>

      {/* Create Comment Form */}
      <div className="flex gap-4 mb-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shrink-0" />
        <div className="flex-1">
          <form onSubmit={handleAddComment} className="group">
            <div className="border-b border-white/20 focus-within:border-white transition-all duration-300">
              <input
                value={newComment}
                onFocus={() => setShowButtons(true)}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full bg-transparent outline-none py-2 text-sm"
              />
            </div>

            {showButtons && (
              <div className="flex justify-end gap-3 mt-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-full transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition ${newComment.trim()
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-white/10 text-gray-500 cursor-not-allowed'
                    }`}
                >
                  Comment
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Comments List with Defensive Rendering */}
      <div className="space-y-8">
        {Array.isArray(comments) && comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment._id} className="flex gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gray-700 shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm">
                    {comment.user?.channelName || "Unknown User"}
                  </span>                 
                  <span className="text-xs text-gray-400">just now</span>
                </div>

                {editingId === comment._id ? (
                  <div className="flex flex-col gap-2 mt-2">
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="bg-[#121212] border-b border-blue-500 outline-none p-1 text-sm w-full"
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <button onClick={() => handleUpdate(comment._id)} className="text-blue-500 text-xs flex items-center gap-1 bg-blue-500/10 px-2 py-1 rounded hover:bg-blue-500/20">
                        <Check size={14} /> Save
                      </button>
                      <button onClick={() => setEditingId(null)} className="text-gray-400 text-xs flex items-center gap-1 hover:bg-white/5 px-2 py-1 rounded">
                        <X size={14} /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-200 leading-relaxed">{comment.content}</p>
                )}
              </div>

              <div className="opacity-0 group-hover:opacity-100 flex items-start gap-1 transition">
                <button
                  onClick={() => { setEditingId(comment._id); setEditText(comment.text); }}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(comment._id)}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm italic">No comments yet. Start the conversation!</p>
        )}
      </div>
    </div>
  );
};