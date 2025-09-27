import React from "react";

function Anime() {
  const handleAsk = async () => {
    const response = await fetch("http://localhost:8000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: "What is ?",
        model: "male",
      }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    if (data && data["status"] === "success") {
      return data["data"];
    }
  };
  return (
    <div onClick={handleAsk} className="text-white cursor-pointer">
      Anime
    </div>
  );
}

export default Anime;
