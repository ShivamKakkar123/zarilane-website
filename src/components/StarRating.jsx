// src/components/StarRating.jsx
import React from 'react';

// This component can be used for both displaying and setting a rating
function StarRating({ rating, setRating, isInteractive = true }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= rating ? 'filled' : ''} ${isInteractive ? 'interactive' : ''}`}
          onClick={() => isInteractive && setRating && setRating(star)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;