import React, { useState } from "react";
import likeImg from "../../assets/like.jpeg";
import dislikeImg from "../../assets/dislike.jpeg";

export default function LikeDislike() {
  const [count, setCount] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  function handleLike() {
    setCount(count + 1);
    setIsLiked(true);
    setIsDisliked(false);
  }

  function handleDislike() {
    setDiscount(discount + 1);
    setIsDisliked(true);
    setIsLiked(false);
  }

  function handleComment() {
    if (comment.trim() !== "") {
      setComments([...comments, comment]);
      setComment("");
    }
  }

  return (
    <div style={{ marginTop: "15px" }}>

      {/* Like and Dislike */}
      <div style={{ display: "flex", gap: "30px" }}>
        <div>
          <img
            src={likeImg}
            alt="Like"
            onClick={handleLike}
            style={{
              width: "20px",
              cursor: "pointer",
              filter: isLiked ? "brightness(0) saturate(100%) invert(45%) sepia(90%) saturate(500%) hue-rotate(85deg)" : "none"
            }}
          />
          <p>Count: {count}</p>
        </div>

        <div>
          <img
            src={dislikeImg}
            alt="Dislike"
            onClick={handleDislike}
            style={{
              width: "20px",
              cursor: "pointer",
              filter: isDisliked ? "brightness(0) saturate(100%) invert(20%) sepia(90%) saturate(3000%) hue-rotate(330deg)" : "none"
            }}
          />
          <p>Discount: {discount}</p>
        </div>
      </div>

      {/* Comment */}
      <div style={{ marginTop: "15px" }}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button onClick={handleComment}>
          Ajouter
        </button>
      </div>

      {/* Display comments */}
      <div className="comments-List">
        {comments.map((item, index) => (
          <p key={index}>💬 {item}</p>
        ))}
      </div>

    </div>
  );
}