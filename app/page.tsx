"use client";

import { useState } from "react";

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovie = async () => {
    const trimmedId = imdbId.trim();
  
    // Empty check
    if (!trimmedId) {
      setError("Please enter an IMDb ID.");
      return;
    }
  
    // Format check
    const imdbRegex = /^tt\d{5,}$/;
  
    if (!imdbRegex.test(trimmedId)) {
      setError("Invalid IMDb ID format. Example: tt0133093");
      return;
    }
  
    setLoading(true);
    setError("");
    setMovie(null);

    setLoading(true);
    setError("");
    setMovie(null);

    try {
      const res = await fetch(`/api/movie?id=${imdbId}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setMovie(data);
        setImdbId("");
      }
    } catch (err) {
      setError("Failed to fetch movie");
    }

    setLoading(false);
  };
  return (
    <div className="min-h-screen  p-8 bg-gray-50">
  
      <h1 className="text-3xl font-bold mb-6">
        AI Movie Insight Builder
      </h1>
  
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter IMDb ID (e.g., tt0133093)"
          value={imdbId}
          onChange={(e) => setImdbId(e.target.value)}
          className="border px-4 py-2 rounded w-72"
        />
  
        <button
          type="button" 
          onClick={fetchMovie}
          disabled={loading}
          className={`px-4 py-2 rounded text-white ${
          loading ? "bg-gray-400" : "bg-black"
         }`}
        >
         {loading ? "Loading..." : "Search"}
        </button>
      </div>
  
      {loading && (
        <div className="animate-pulse text-gray-500">
          Fetching movie insights...
        </div>
      )}
  
      {error && (
      <div className="bg-red-100 text-red-600 px-4 py-2 rounded mb-4">
        {error}
      </div>
      )}
  
      {movie && (
        <div className="max-w-4xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
  
          <div className="grid md:grid-cols-2 gap-6">
          
          
  
            <div>
              <img
                src={movie.movie.Poster}
                alt={movie.movie.Title}
                className="rounded-lg w-full"/>
              </div>
  
              <div className="space-y-3">
               <h2 className="text-2xl font-bold">
                {movie.movie.Title}
               </h2>
  
               <p><strong>Year:</strong> {movie.movie.Year}</p>
               <p><strong>IMDb Rating:</strong> {movie.movie.imdbRating}</p>
               <p><strong>Cast:</strong> {movie.movie.Actors}</p>
  
               <p className="text-gray-700">
                {movie.movie.Plot}
               </p>
              </div>
           </div>
  
           <div className="mt-8 p-6 rounded-lg bg-gray-100">
            <h3 className="text-lg font-semibold mb-3">
              AI Audience Insight
            </h3>
  
            <p className="text-gray-700">
              {movie.sentiment.summary}
            </p>
  
            <p
              className={`mt-4 font-bold ${
                movie.sentiment.classification === "positive"
                  ? "text-green-600"
                  : movie.sentiment.classification === "negative"
                  ? "text-red-600"
                  : "text-yellow-600"
              }`}
            >
              Overall Sentiment: {movie.sentiment.classification}
            </p>
          </div>
  
        </div>
      )}
  
    </div>
  );    
  
}