import { useEffect, useState } from "react";
function DragSection() {
  const [file, setFile] = useState(null);
  const [fileslist, setFileslist] = useState([]);
  const fetchFiles = async () => {
    try {
      const response = await fetch("http://localhost:8000/file/listfiles/", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (data && Array.isArray(data.files)) {
        console.log("Fetched files:", data.files);
        setFileslist(data.files);
      } else {
        console.error("Invalid data format:", data);
      }
    } catch (error) {
      console.error("Error fetching files:", error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);
  useEffect(() => {
    console.log("Files list updated:", fileslist);
  }, [file]);
  return (
    <div className="fixed h-screen w-70 bg-slate-800 left-0 top-0 z-20 ">
      <div className="flex flex-col p-4 border-b border-gray-700 gap-2 mx-3">
        <h2 className="text-lg font-bold text-slate-100">MindStream</h2>
        <p className="text-sm text-gray-400 italic">
          Turning Notes into Stories You Remember
        </p>
      </div>
      <div
        className="flex flex-col gap-4 mt-10 h-20 scroll-auto"
        style={{
          maxHeight: "70vh",
          overflowY: "scroll",
          scrollbarWidth: "thin",
          overflowX: "hidden",
          paddingRight: "10px",
          width: "100%",
          height: "200px",
          boxSizing: "content-box",
        }}
      >
        <span className="text-sm text-gray-100 ml-10">Files</span>
        {fileslist.map((file, index) => (
          <div
            key={index}
            className="flex flex-row justify-between bg-gray-700 px-2 py-2 items-center rounded-md w-60 mx-5 h-7 text-white"
          >
            <span className="text-sm">{file}</span>
            <img
              src="https://img.icons8.com/?size=100&id=9lB4p3bBjCNX&format=png&color=000000"
              alt="fileIcon"
              className="w-4"
              onClick={async () => {
                const response = await fetch(
                  `http://localhost:8000/file/delete/${file}`,
                  {
                    method: "DELETE",
                  }
                );
                if (response.ok) {
                  fetchFiles();
                } else {
                  console.error("Error deleting file");
                }
              }}
            />
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 flex flex-col gap-4 items-center">
        <input
          id="file_upload"
          type="file"
          accept=".pdf"
          multiple={false}
          className="file:bg-slate-200 file:px-3 file:py-1 file:rounded-md file:border-0 file:text-sm file:cursor-pointer file:text-slate-900 hover:file:bg-blue-100 ml-5 text-white bg-slate-700 px-3 py-2 rounded-md w-60"
          onChange={(e) => {
            setFile(e.target.files[0]);
          }}
        />
        <button
          className="text-sm italic text-gray-50 hover:text-gray-200 border-2 px-3 py-1 ml-5 w-40"
          onClick={async () => {
            if (file) {
              const formData = new FormData();
              formData.append("file", file);
              const response = await fetch(
                "http://localhost:8000/file/uploadfile/",
                {
                  method: "POST",
                  body: formData,
                }
              );
              if (response.ok) {
                setFile(null);
                fetchFiles();
              } else {
                console.error("Error uploading file");
              }
            }
          }}
        >
          Upload
        </button>
      </div>
    </div>
  );
}

function QuestionDiv({
  question,
  setQuestion,
  setInitQ,
  setshowVideo,
  setData,
}) {
  const handleKeyDown = async (e) => {
    if (e.key === "Enter") {
      setInitQ(false);
      e.preventDefault();
      const response = await fetch("http://localhost:8000/ask/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: question, model: "male" }),
      });
      if (!response.ok) {
        console.error("Error submitting question");
      }
      const data = await response.json();
      if (data["status"] === "success") {
        console.log("Response from server:", data);
        setData(data);
        setshowVideo(true);
      }
      setQuestion("");
      console.log("Enter key pressed, question submitted:", question);
    }
  };
  useEffect(() => {
    document
      .getElementById("question-div")
      .scrollIntoView({ behavior: "smooth" });
    const input = document
      .getElementById("question-div")
      .querySelector("input");
    if (input) {
      input.focus();
      handleKeyDown();
      input.addEventListener("keydown", handleKeyDown);
    }
  }, []);

  return (
    <div
      id="question-div"
      className="flex flex-row  ml-40 gap-4 bg-slate-800 border-2 border-gray-500 rounded-3xl lg:w-xl 2xl:w-200 mt-10"
    >
      <input
        type="text"
        placeholder="Ask a question"
        className="p-5 rounded-md z-1 w-full text-slate-100 focus:outline-none"
        value={question}
        onSubmit={(e) => {
          e.preventDefault();
          setInitQ(false);
        }}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button className="p-1 text-white rounded-md z-1 mr-4">
        <img
          src="https://img.icons8.com/?size=100&id=85891&format=png&color=FFFFFF"
          alt="sendIcon"
          className="w-8"
          onClick={() => {
            setInitQ(false);
            handleKeyDown();
          }}
        />
      </button>
    </div>
  );
}

function MainPage() {
  const [question, setQuestion] = useState("");
  const [initQ, setInitQ] = useState(true);
  const [showVideo, setshowVideo] = useState(false);
  const [data, setData] = useState(null);
  useEffect(() => {
    if (showVideo) {
      const video = document.getElementById("videoDiv");
      if (video) {
        video.play();
      }
    }
  }, [showVideo]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 ">
      <DragSection />
      {initQ ? (
        <QuestionDiv
          question={question}
          setQuestion={setQuestion}
          setInitQ={setInitQ}
          setshowVideo={setshowVideo}
          setData={setData}
        />
      ) : (
        <div className="flex flex-col items-center h-screen">
          <QuestionDiv
            question={question}
            setQuestion={setQuestion}
            setInitQ={setInitQ}
            setshowVideo={setshowVideo}
            setData={setData}
          />
          {showVideo ? (
            <div className="ml-50 flex flex-col justify-center items-center">
              <video
                id="videoDiv"
                className="mt-10 rounded-lg shadow-lg"
                width="640"
                height="360"
                controls
              >
                <source
                  src="http://localhost:8000/output/video.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
              <div
                className="text-white py-3 px-4 rounded-3xl text-lg font-semibold mt-5 ml-10 w-200 bg-slate-700"
                style={{ maxWidth: "800px" }}
              >
                {data["data"]["text"]}
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center mt-20">
              <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-32 w-32"></div>
              <p className="text-gray-400 text-lg font-semibold mt-10">
                Generating video from your notes...
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default MainPage;
