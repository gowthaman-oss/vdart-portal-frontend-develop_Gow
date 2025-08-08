// src/components/Loading.jsx

import quotes from "quote-library";

function Loading({ purpose }) {

  const message = purpose || "While we load!"
  const qm = quotes.randomQuote()
  
  return (
    
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold" >
            {message}
          </h1>
          <span className="loading loading-infinity loading-xl"></span>
          <p className="py-6">
            {qm.quoteText}

            - {qm.quoteAuthor}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Loading;