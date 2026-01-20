import { FaStar } from "react-icons/fa";
import { useState } from "react";

export default function StarRatingCard() {
  const [rating, setRating] = useState(0);

  return (
    <div className="w-72 p-4 border rounded-2xl">
      <h3 className="mb-2 font-semibold">Product</h3>

      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            size={24}
            onClick={() => setRating(star)}
            style={{ color: star <= rating ? "#facc15" : "#000" }}
            className="cursor-pointer"
          />
        ))}
      </div>

      <p className="mt-2 text-sm">
        Rating: <b>{rating}</b>/5
      </p>
    </div>
  );
}
