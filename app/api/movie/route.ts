import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const imdbId = searchParams.get("id");

  if (!imdbId) {
    return NextResponse.json(
      { error: "IMDb ID is required" },
      { status: 400 }
    );
  }

  try {
    // 1️⃣ Fetch movie details from OMDb
    const omdbRes = await fetch(
      `https://www.omdbapi.com/?i=${imdbId}&apikey=${process.env.OMDB_API_KEY}`
    );
    const movieData = await omdbRes.json();

    if (movieData.Response === "False") {
      return NextResponse.json(
        { error: "Movie not found" },
        { status: 404 }
      );
    }

    // 2️⃣ Convert IMDb ID → TMDB movie ID
    const tmdbFindRes = await fetch(
      `https://api.themoviedb.org/3/find/${imdbId}?api_key=${process.env.TMDB_API_KEY}&external_source=imdb_id`
    );
    const tmdbFindData = await tmdbFindRes.json();

    const tmdbMovie = tmdbFindData.movie_results?.[0];

    let reviewsText = "";

    if (tmdbMovie) {
      // 3️⃣ Fetch reviews from TMDB
      const reviewsRes = await fetch(
        `https://api.themoviedb.org/3/movie/${tmdbMovie.id}/reviews?api_key=${process.env.TMDB_API_KEY}`
      );

      const reviewsData = await reviewsRes.json();

      const reviews = reviewsData.results?.slice(0, 5);

      reviewsText = reviews
        ?.map((r: any) => r.content)
        .join("\n\n");
    }

    let sentimentSummary = "No reviews available.";
    let sentimentClassification = "mixed";
    
    if (reviewsText && reviewsText !== "No reviews available.") {
      const hfResponse = await fetch(
        "https://api-inference.huggingface.co/models/distilbert-base-uncased-finetuned-sst-2-english",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: reviewsText.slice(0, 2000),
          }),
        }
      );
    
      const hfResult = await hfResponse.json();
    
      const predictions = Array.isArray(hfResult) ? hfResult[0] : [];
    
      let positiveScore = 0;
      let negativeScore = 0;
    
      predictions.forEach((p: any) => {
        if (p.label === "POSITIVE") positiveScore = p.score;
        if (p.label === "NEGATIVE") negativeScore = p.score;
      });
    
      if (positiveScore > 0.7) {
        sentimentClassification = "positive";
      } else if (negativeScore > 0.7) {
        sentimentClassification = "negative";
      } else {
        sentimentClassification = "mixed";
      }
    
      sentimentSummary = `Audience sentiment appears ${sentimentClassification}. Positive confidence: ${positiveScore.toFixed(
        2
      )}, Negative confidence: ${negativeScore.toFixed(2)}.`;
    }
    
    return NextResponse.json({
      movie: movieData,
      sentiment: {
        summary: sentimentSummary,
        classification: sentimentClassification,
      },
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}