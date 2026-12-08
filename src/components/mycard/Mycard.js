import React from "react";
import LikeDislike from "./LikeDislike";

export default function Mycard(props) {

  const nom = props.nom;
  const prenom = props.prenom;
  const imageUrl = props.imageUrl;
  const imageSize = props.imageSize;

  return (
    <div className="container myContainer">
      <div className="card">

        <img
          src={imageUrl}
          alt={nom}
          style={{
            width: imageSize,
            marginBottom: "15px"
          }}
        />

        <div className="card-body">

          <p className="card-text">Nom: {nom}</p>
          <p className="card-text">Prénom: {prenom}</p>

          <LikeDislike />

        </div>
      </div>
    </div>
  );
}