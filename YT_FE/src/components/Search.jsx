import React from 'react';
import { useSearchParams } from 'react-router-dom';
import VideoCard from '../components/VideoCard'; // Reuse your card component

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');

    // In a real app, you'd fetch data here using the query.
    // For now, let's just show that we captured the term.
    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Search results for: "{query}"</h2>
            
            <div className="flex flex-col gap-4">
                {/* Search results usually look better as a list rather than a grid */}
                <p className="text-gray-500">Loading results for {query}...</p>
                {/* Map your filtered videos here */}
            </div>
        </div>
    );
};

export default Search;