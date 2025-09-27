import { useEffect, useState } from "react";
import { uploadFile } from "../utils/fileapi";
function Landing() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (file) {
      uploadFile(file);
      console.log("File uploaded:", file.name);
    }
  };

  return (
    <div className="fixed top-0 w-screen p-4 items-center justify-center bg-slate-950 flex h-screen">
      <div className="flex flex-col text-slate-50 items-center gap-4">
        <h1 className="text-3xl font-bold ">MindStream</h1>
        <p className="italic">Turning Notes into Stories You Remember</p>
        <input
          type="file"
          id="fileInput"
          className="p-3 border border-dashed rounded-md text-base file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-slate-100 file:text-slate-900 hover:file:bg-blue-100 file:justify-self-center"
          onChange={(e) => {
            setFile(e.target.files[0]);
          }}
          accept=".pdf"
          multiple={false}
        />
        <button
          className="text-sm italic text-gray-50 hover:text-gray-200 border-2 px-3 py-1"
          onClick={() => {
            handleUpload();
          }}
        >
          Upload
        </button>
      </div>
    </div>
  );
}

export default Landing;
