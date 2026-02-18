import React from "react";

function ProfileCard(props) {
  return (
    <div className="card">
      <h2>{`Name: ${props.name}`}</h2>
      <p>{`Email: ${props.email}`}</p>
      <p>{`Age: ${props.age} years old`}</p>
      <p>{`Location: ${props.location}`}</p>
    </div>
  );
}

export default ProfileCard;