import React from "react";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "10px",
  textAlign: "center",
  width: "150px",
};

const imgStyle = {
  width: "100%",
  borderRadius: "8px",
};

const Character = ({ character }) => {
  return (
    <div style={cardStyle}>
      <img src={character.image} alt={character.name} style={imgStyle} />
      <h4>{character.name}</h4>
      <p>{character.status}</p>
    </div>
  );
};

export default Character;
