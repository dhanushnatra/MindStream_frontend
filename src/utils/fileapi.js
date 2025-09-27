const fileslist = [];

const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const files = await fetch("http://localhost:8000/file/listfiles", {
      method: "GET",
    });
    if (!files.ok) {
      throw new Error("Network response was not ok");
    }
    const filesData = await files.json();
    if (filesData && Array.isArray(filesData["files"])) {
      fileslist.length = 0; // Clear existing list
      filesData["files"].forEach((f) => fileslist.push(f));
    }
    const response = await fetch("http://localhost:8000/file/uploadfile", {
      method: "POST",
      body: formData,
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    if (
      data &&
      data["filename"] &&
      !fileslist.find((f) => f.name === data["filename"])
    ) {
      fileslist.push(data["filename"]);
    }
    return data;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw error;
  }
};
export { uploadFile, fileslist };
