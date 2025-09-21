import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { data, useSearchParams } from "react-router";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  const allPastes = useSelector((state) => state.paste.pastes);

  console.log("all pastes in Home", allPastes);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (paste.title == "" || paste.content == "") {
      toast.error("paste should not be Empty");
      return;
    }
    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //create
      dispatch(addToPastes(paste));
    }

    //after creation or updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  useEffect(() => {
    console.log("inside the UseEffect");

    if (pasteId) {
      const paste = allPastes.find((e) => e._id == pasteId);

      console.log(paste);

      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
            {pasteId ? "Edit Your Paste" : "Create New Paste"}
          </h1>
          <p className="text-slate-300 text-lg">
            {pasteId
              ? "Make changes to your existing paste"
              : "Share your code, notes, or text snippets with the world"}
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-2xl mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Paste Title
              </label>
              <input
                className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-600/50 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200"
                type="text"
                placeholder="Enter a descriptive title for your paste..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={createPaste}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-purple-500/25 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {pasteId ? "Update Paste" : "Create Paste"}
              </button>
            </div>
          </div>

          {/* Content Section */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Paste Content
            </label>
            <div className="relative">
              <textarea
                className="w-full p-4 rounded-xl bg-slate-800/50 border border-slate-600/50 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200 resize-none font-mono text-sm leading-relaxed"
                value={value}
                placeholder="Paste your content here... (code, notes, text, etc.)"
                onChange={(e) => setValue(e.target.value)}
                rows={20}
              />
              <div className="absolute bottom-4 right-4 text-slate-400 text-xs">
                {value.length} characters
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <div className="text-slate-300 text-sm">Total Pastes</div>
            <div className="text-2xl font-bold text-purple-400">
              {allPastes.length}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <div className="text-slate-300 text-sm">Action</div>
            <div className="text-2xl font-bold text-pink-400">
              {pasteId ? "Edit" : "Create"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
