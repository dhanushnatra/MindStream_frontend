import { useEffect, useState } from "react";
import trash from "../assets/trash.png";
import send from "../assets/send.png";

function DragSection() {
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
  }, [fileslist]);
  return (
    <div className="fixed h-screen w-70 bg-slate-800 left-0 top-0 z-20 ">
      <div className="flex flex-col p-4 border-b border-gray-700 gap-2 mx-3">
        <h2 className="text-lg font-bold text-slate-100">MindStream</h2>
        <p className="text-sm text-gray-400 italic">
          Turning Notes into Stories You Remember
        </p>
      </div>
      <div
        className="ml-2 border-slate-500 rounded-4xl py-2 flex flex-col gap-4 mt-10 h-20 scroll-auto border-2"
        style={{
          maxHeight: "70vh",
          overflowY: "scroll",
          scrollbarWidth: "thin",
          overflowX: "hidden",
          paddingRight: "10px",
          width: "90%",
          height: "200px",
          boxSizing: "content-box",
          scrollbarColor: "transparent transparent",
        }}
      >
        <span className="text-sm text-gray-100 ml-10">Files</span>
        {fileslist.length === 0 ? (
          <div className="text-gray-500 text-sm italic ml-10">
            No files uploaded
          </div>
        ) : (
          fileslist.map((file, index) => (
            <div
              key={index}
              className="flex flex-row justify-between bg-gray-700 pl-4 pr-2 py-2 items-center w-56 mx-5 h-9 text-white cursor-pointer rounded-2xl hover:bg-gray-600"
            >
              <span
                className="text-sm"
                onClick={() => {
                  window.open(
                    `http://localhost:8000/file/download/${file}`,
                    "_blank"
                  );
                }}
              >
                {file}
              </span>
              <img
                src={trash}
                alt="fileIcon"
                className="w-6 mx-2 cursor-pointer"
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
          ))
        )}
      </div>
      <div className="absolute bottom-10 flex flex-col gap-4 items-center">
        <input
          id="file_upload"
          type="file"
          accept=".pdf"
          multiple={false}
          className="file:bg-slate-200 file:px-3 file:py-1 file:rounded-md file:border-0 file:text-sm file:cursor-pointer file:text-slate-900 hover:file:bg-blue-100 ml-5 text-white bg-slate-700 px-3 py-2 rounded-md w-60"
          onChange={async (e) => {
            if (e.target.files[0]) {
              const formData = new FormData();
              formData.append("file", e.target.files[0]);
              const response = await fetch(
                "http://localhost:8000/file/uploadfile/",
                {
                  method: "POST",
                  body: formData,
                }
              );
              if (response.ok) {
                fetchFiles();
              } else {
                console.error("Error uploading file");
              }
            }
          }}
        />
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
      setshowVideo(false);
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
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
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
      <button
        className="p-1 text-white rounded-md z-1 mr-4"
        onClick={() => {
          setInitQ(false);
          handleKeyDown();
        }}
      >
        <img src={send} alt="sendIcon" className="w-8" />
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
    <div className="flex flex-col items-center justify-center h-screen  ">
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
                className="text-white py-3 px-4 rounded-3xl text-sm font-semibold mt-5 ml-10 w-200 bg-slate-700"
                style={{
                  maxWidth: "800px",
                  maxHeight: "250px",
                  overflowY: "auto",
                  wordBreak: "break-word",
                }}
              >
                {data["data"]["text"]}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center mt-20">
              {/* Cool animated loader */}
              <div className="relative mb-4">
                <div className="w-16 h-16">
                  <span className="absolute top-0 left-0 w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 animate-spin-slow opacity-70"></span>
                  <span className="absolute top-2 left-2 w-12 h-12 rounded-full bg-gray-900"></span>
                  <span className="absolute top-4 left-4 w-4 h-4 rounded-full bg-blue-400 animate-pulse"></span>
                </div>
                <style>{`
                    .animate-spin-slow {
                      animation: spin 1.5s linear infinite;
                    }
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}</style>
              </div>
              <div
                id="videoDiv"
                className="text-gray-400 text-lg font-semibold"
              >
                Generating video...
              </div>
              <div className="text-gray-500 text-sm italic mt-2">
                This may take up to 30 seconds
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default MainPage;
