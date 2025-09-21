// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { data, useSearchParams } from "react-router";
// import { addToPastes, updateToPastes } from "../redux/pasteSlice";
// import toast from "react-hot-toast";

// function Home() {
//   const [title, setTitle] = useState("");
//   const [value, setValue] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();
//   const pasteId = searchParams.get("pasteId");
//   const dispatch = useDispatch();

//   const allPastes = useSelector((state) => state.paste.pastes);

//   console.log("all pastes in Home", allPastes);

//   function createPaste() {
//     const paste = {
//       title: title,
//       content: value,
//       _id: pasteId || Date.now().toString(36),
//       createdAt: new Date().toISOString(),
//     };

//     if (paste.title == "" || paste.content == "") {
//       toast.error("paste should not be Empty");
//       return;
//     }
//     if (pasteId) {
//       //update

//       dispatch(updateToPastes(paste));
//     } else {
//       //create
//       dispatch(addToPastes(paste));
//     }

//     //after creation or updation

//     setTitle("");
//     setValue("");
//     setSearchParams({});
//   }

//   useEffect(() => {
//     console.log("inside the UseEffect");

//     if (pasteId) {
//       const paste = allPastes.find((e) => e._id == pasteId);

//       console.log(paste);

//       setTitle(paste.title);
//       setValue(paste.content);
//     }
//   }, [pasteId]);

//   return (
//     <div>
//       <div className="flex flex-row gap-7 place-content-between">
//         <input
//           className="p-2 rounded-2xl mt-2 w-[66%] pl-4 bg-black"
//           type="text"
//           placeholder="enter title here"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <button onClick={createPaste} className="bg-black p-2 rounded-2xl mt-2">
//           {" "}
//           {pasteId ? "Update Paste" : "Create My Paste"}
//         </button>
//       </div>

//       <div className="mt-8">
//         <textarea
//           className=" bg-black rounded-2xl mt-4 min-w-[500px] p-4"
//           value={value}
//           placeholder="enter content here"
//           onChange={(e) => setValue(e.target.value)}
//           rows={20}
//         ></textarea>
//       </div>
//     </div>
//   );
// }

// export default Home;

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

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { data, useSearchParams } from "react-router";
// import { addToPastes, updateToPastes } from "../redux/pasteSlice";
// import toast from "react-hot-toast";

// function Home() {
//   const [title, setTitle] = useState("");
//   const [value, setValue] = useState("");
//   const [searchParams, setSearchParams] = useSearchParams();
//   const pasteId = searchParams.get("pasteId");
//   const dispatch = useDispatch();

//   const allPastes = useSelector((state) => state.paste.pastes);

//   console.log("all pastes in Home", allPastes);

//   function createPaste() {
//     const paste = {
//       title: title,
//       content: value,
//       _id: pasteId || Date.now().toString(36),
//       createdAt: new Date().toISOString(),
//     };

//     if (paste.title == "" || paste.content == "") {
//       toast.error("paste should not be Empty");
//       return;
//     }
//     if (pasteId) {
//       //update
//       dispatch(updateToPastes(paste));
//     } else {
//       //create
//       dispatch(addToPastes(paste));
//     }

//     //after creation or updation
//     setTitle("");
//     setValue("");
//     setSearchParams({});
//   }

//   useEffect(() => {
//     console.log("inside the UseEffect");

//     if (pasteId) {
//       const paste = allPastes.find((e) => e._id == pasteId);

//       console.log(paste);

//       setTitle(paste.title);
//       setValue(paste.content);
//     }
//   }, [pasteId]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         {/* Header Section */}
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-light text-slate-800 mb-4 tracking-tight">
//             {pasteId ? "Edit Document" : "Create New Document"}
//           </h1>
//           <div className="w-24 h-px bg-slate-300 mx-auto mb-6"></div>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
//             {pasteId
//               ? "Refine and update your existing document"
//               : "Craft and share your ideas with precision and elegance"}
//           </p>
//         </div>

//         {/* Main Content Container */}
//         <div className="max-w-5xl mx-auto">
//           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
//             {/* Form Header */}
//             <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
//               <div className="flex flex-col lg:flex-row lg:items-end gap-6">
//                 <div className="flex-1">
//                   <label className="block text-sm font-medium text-slate-700 mb-3">
//                     Document Title
//                   </label>
//                   <input
//                     className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 text-lg"
//                     type="text"
//                     placeholder="Enter a descriptive title..."
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                   />
//                 </div>
//                 <div className="lg:flex-shrink-0">
//                   <button
//                     onClick={createPaste}
//                     className="w-full lg:w-auto px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
//                   >
//                     {pasteId ? "Update Document" : "Save Document"}
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Content Section */}
//             <div className="p-8">
//               <div className="mb-4">
//                 <label className="block text-sm font-medium text-slate-700 mb-3">
//                   Document Content
//                 </label>
//               </div>
//               <div className="relative">
//                 <textarea
//                   className="w-full px-4 py-4 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 resize-none font-mono text-sm leading-relaxed"
//                   value={value}
//                   placeholder="Start typing your content here..."
//                   onChange={(e) => setValue(e.target.value)}
//                   rows={24}
//                 />
//                 {/* Character Counter */}
//                 <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-md shadow-sm border border-slate-200">
//                   <span className="text-xs text-slate-500 font-medium">
//                     {value.length.toLocaleString()} characters
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Stats Section */}
//           <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="bg-white rounded-lg border border-slate-200 p-6 text-center shadow-sm">
//               <div className="text-2xl font-light text-slate-800 mb-1">
//                 {allPastes.length}
//               </div>
//               <div className="text-sm text-slate-600 font-medium">
//                 Total Documents
//               </div>
//             </div>
//             <div className="bg-white rounded-lg border border-slate-200 p-6 text-center shadow-sm">
//               <div className="text-2xl font-light text-slate-800 mb-1">
//                 {pasteId ? "Edit" : "Create"}
//               </div>
//               <div className="text-sm text-slate-600 font-medium">
//                 Current Mode
//               </div>
//             </div>
//             <div className="bg-white rounded-lg border border-slate-200 p-6 text-center shadow-sm">
//               <div className="text-2xl font-light text-slate-800 mb-1">
//                 {value.split(/\s+/).filter((word) => word.length > 0).length}
//               </div>
//               <div className="text-sm text-slate-600 font-medium">
//                 Word Count
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Home;
