import React from "react";
import users from "./components/model/User";
import Mycard from "./components/mycard/Mycard";

export default function App() {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "25px",
      justifyContent: "center",
      alignItems: "flex-start"
    }}>
      {users.map((userItem) => (
        <Mycard
          key={userItem.id}
          nom={userItem.name}
          prenom={userItem.prenom}
          imageUrl={userItem.imageUrl}
          imageSize={userItem.imageSize}
        />
      ))}
    </div>
  );
}