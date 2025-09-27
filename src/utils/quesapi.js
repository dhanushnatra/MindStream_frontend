const askQuestion = async (question) => {
  try {
    const response = await fetch("http://localhost:8000/ask/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, model: "male" }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    if (data && data["data"]) {
      return data["data"];
    }
  } catch (error) {
    console.error("Error asking question:", error);
    throw error;
  }
};

export { askQuestion };
