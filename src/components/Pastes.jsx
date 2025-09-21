// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { removeFromPastes } from "../redux/pasteSlice";
// import toast from "react-hot-toast";
// import { NavLink } from "react-router";
// import ViewPaste from "./ViewPaste";

// function Pastes() {
//   const pastes = useSelector((state) => state.paste.pastes);
//   console.log("inside the Paste Component...");
//   console.log(pastes);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [showShareModal, setShowShareModal] = useState(false);
//   const [selectedPaste, setSelectedPaste] = useState(null);

//   const dispatch = useDispatch();

//   const filteredData = pastes.filter((paste) =>
//     paste.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   function handleDelete(pasteId) {
//     console.log("Printing paste Id inside the handleDelete..." + pasteId);
//     dispatch(removeFromPastes(pasteId));
//   }

//   return (
//     <div>
//       <input
//         type="search"
//         className="p-2 rounded-2xl min-w-[600px] mt-5"
//         value={searchTerm}
//         placeholder="search here"
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       <div className="flex flex-col gap-5 mt-5">
//         {filteredData.length > 0 &&
//           filteredData.map((paste) => (
//             <div className="border" key={paste._id}>
//               <div>{paste.title}</div>
//               <div>{paste.content}</div>
//               <div className="flex flex-row gap-4 place-content-evenly">
//                 <button>
//                   <a href={`/?pasteId=${paste._id}`}>Edit</a>
//                 </button>
//                 <button>
//                   <a href={`/pastes/${paste._id}`}> View </a>
//                 </button>
//                 <button onClick={() => handleDelete(paste._id)}>Delete</button>
//                 <button
//                   onClick={() => {
//                     navigator.clipboard.writeText(paste.content);
//                     toast.success("copied to clipboard");
//                   }}
//                 >
//                   Copy
//                 </button>
//                 {/* <button>Share</button> */}
//               </div>

//               <div>{paste.createdAt}</div>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// }

// export default Pastes;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router";

function Pastes() {
  const pastes = useSelector((state) => state.paste.pastes);
  console.log("inside the Paste Component...");
  console.log(pastes);

  const [searchTerm, setSearchTerm] = useState("");
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedPaste, setSelectedPaste] = useState(null);

  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    console.log("Printing paste Id inside the handleDelete..." + pasteId);
    dispatch(removeFromPastes(pasteId));
    toast.success("Paste deleted successfully");
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
            My Paste Collection
          </h1>
          <p className="text-slate-300 text-lg">
            Manage and organize all your saved pastes
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-2xl mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="search"
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-800/50 border border-slate-600/50 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200"
              value={searchTerm}
              placeholder="Search your pastes by title..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-700/50">
            <div className="text-slate-300">
              Showing{" "}
              <span className="text-purple-400 font-semibold">
                {filteredData.length}
              </span>{" "}
              of{" "}
              <span className="text-purple-400 font-semibold">
                {pastes.length}
              </span>{" "}
              pastes
            </div>
            <div className="text-slate-400 text-sm">
              {searchTerm && `Filtered by: "${searchTerm}"`}
            </div>
          </div>
        </div>

        {/* Pastes Grid */}
        {filteredData.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredData.map((paste) => (
              <div
                key={paste._id}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 group hover:scale-105"
              >
                {/* Paste Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {paste.title || "Untitled Paste"}
                  </h3>
                  <div className="flex items-center text-slate-400 text-sm space-x-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{formatDate(paste.createdAt)}</span>
                  </div>
                </div>

                {/* Content Preview */}
                <div className="mb-4">
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <pre className="text-slate-300 text-sm line-clamp-3 overflow-hidden font-mono">
                      {paste.content.length > 100
                        ? paste.content.substring(0, 100) + "..."
                        : paste.content}
                    </pre>
                  </div>
                  <div className="text-slate-400 text-xs mt-2">
                    {paste.content.length} characters
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/?pasteId=${paste._id}`}
                    className="flex-1 min-w-0 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 hover:text-blue-300 rounded-lg transition-all duration-200 text-center text-sm font-medium"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      <span>Edit</span>
                    </div>
                  </a>

                  <a
                    href={`/pastes/${paste._id}`}
                    className="flex-1 min-w-0 px-3 py-2 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 hover:text-green-300 rounded-lg transition-all duration-200 text-center text-sm font-medium"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      <span>View</span>
                    </div>
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied to clipboard");
                    }}
                    className="flex-1 min-w-0 px-3 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 hover:text-purple-300 rounded-lg transition-all duration-200 text-center text-sm font-medium"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <span>Copy</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="flex-1 min-w-0 px-3 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 hover:text-red-300 rounded-lg transition-all duration-200 text-center text-sm font-medium"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      <span>Delete</span>
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 shadow-2xl max-w-md mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {searchTerm ? "No pastes found" : "No pastes yet"}
              </h3>
              <p className="text-slate-300 mb-6">
                {searchTerm
                  ? `No pastes match "${searchTerm}". Try a different search term.`
                  : "Create your first paste to get started!"}
              </p>
              {!searchTerm && (
                <NavLink
                  to="/"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                  Create Your First Paste
                </NavLink>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Pastes;

// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { removeFromPastes } from "../redux/pasteSlice";
// import toast from "react-hot-toast";
// import { NavLink } from "react-router";

// function Pastes() {
//   const pastes = useSelector((state) => state.paste.pastes);
//   console.log("inside the Paste Component...");
//   console.log(pastes);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [showShareModal, setShowShareModal] = useState(false);
//   const [selectedPaste, setSelectedPaste] = useState(null);

//   const dispatch = useDispatch();

//   const filteredData = pastes.filter((paste) =>
//     paste.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   function handleDelete(pasteId) {
//     console.log("Printing paste Id inside the handleDelete..." + pasteId);
//     dispatch(removeFromPastes(pasteId));
//     toast.success("Document deleted successfully");
//   }

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         {/* Header Section */}
//         <div className="text-center mb-12">
//           <h1 className="text-5xl font-light text-slate-800 mb-4 tracking-tight">
//             Document Library
//           </h1>
//           <div className="w-24 h-px bg-slate-300 mx-auto mb-6"></div>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
//             Organize, search, and manage your professional documents with ease
//           </p>
//         </div>

//         {/* Search and Filter Section */}
//         <div className="max-w-4xl mx-auto mb-12">
//           <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
//             <div className="relative mb-6">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <svg
//                   className="h-5 w-5 text-slate-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//               <input
//                 type="search"
//                 className="w-full pl-12 pr-4 py-4 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all duration-200 text-lg"
//                 value={searchTerm}
//                 placeholder="Search documents by title..."
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>

//             {/* Stats Bar */}
//             <div className="flex justify-between items-center pt-4 border-t border-slate-200">
//               <div className="text-slate-600">
//                 <span className="font-medium text-slate-800">
//                   {filteredData.length}
//                 </span>{" "}
//                 of{" "}
//                 <span className="font-medium text-slate-800">
//                   {pastes.length}
//                 </span>{" "}
//                 documents
//               </div>
//               {searchTerm && (
//                 <div className="text-slate-500 text-sm">
//                   Filtered by: "{searchTerm}"
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Documents Grid */}
//         {filteredData.length > 0 ? (
//           <div className="max-w-6xl mx-auto">
//             <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
//               {filteredData.map((paste) => (
//                 <div
//                   key={paste._id}
//                   className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
//                 >
//                   {/* Document Header */}
//                   <div className="p-6 pb-4">
//                     <div className="flex items-start justify-between mb-4">
//                       <div className="flex-1 min-w-0">
//                         <h3 className="text-lg font-medium text-slate-800 mb-2 truncate group-hover:text-slate-900">
//                           {paste.title || "Untitled Document"}
//                         </h3>
//                         <div className="flex items-center text-slate-500 text-sm">
//                           <svg
//                             className="w-4 h-4 mr-2"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth={1.5}
//                               d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                             />
//                           </svg>
//                           {formatDate(paste.createdAt)}
//                         </div>
//                       </div>
//                       <div className="ml-4">
//                         <div className="w-2 h-2 bg-green-400 rounded-full"></div>
//                       </div>
//                     </div>

//                     {/* Content Preview */}
//                     <div className="mb-4">
//                       <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
//                         <pre
//                           className="text-slate-600 text-sm leading-relaxed font-mono overflow-hidden"
//                           style={{
//                             display: "-webkit-box",
//                             WebkitLineClamp: 4,
//                             WebkitBoxOrient: "vertical",
//                           }}
//                         >
//                           {paste.content.length > 120
//                             ? paste.content.substring(0, 120) + "..."
//                             : paste.content}
//                         </pre>
//                       </div>
//                       <div className="text-slate-400 text-xs mt-2 flex justify-between">
//                         <span>
//                           {paste.content.length.toLocaleString()} characters
//                         </span>
//                         <span>
//                           {
//                             paste.content
//                               .split(/\s+/)
//                               .filter((word) => word.length > 0).length
//                           }{" "}
//                           words
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="px-6 pb-6">
//                     <div className="grid grid-cols-2 gap-2 mb-3">
//                       <a
//                         href={`/pastes/${paste._id}`}
//                         className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-all duration-200 text-center"
//                       >
//                         View
//                       </a>
//                       <a
//                         href={`/?pasteId=${paste._id}`}
//                         className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium rounded-lg transition-all duration-200 text-center border border-slate-200"
//                       >
//                         Edit
//                       </a>
//                     </div>

//                     <div className="grid grid-cols-2 gap-2">
//                       <button
//                         onClick={() => {
//                           navigator.clipboard.writeText(paste.content);
//                           toast.success("Copied to clipboard");
//                         }}
//                         className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium rounded-lg transition-all duration-200 border border-blue-200"
//                       >
//                         Copy
//                       </button>
//                       <button
//                         onClick={() => handleDelete(paste._id)}
//                         className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium rounded-lg transition-all duration-200 border border-red-200"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ) : (
//           /* Empty State */
//           <div className="max-w-2xl mx-auto text-center">
//             <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12">
//               <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
//                 <svg
//                   className="w-8 h-8 text-slate-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-medium text-slate-800 mb-4">
//                 {searchTerm ? "No matching documents" : "No documents yet"}
//               </h3>
//               <p className="text-slate-600 mb-8 leading-relaxed">
//                 {searchTerm
//                   ? `No documents match "${searchTerm}". Try adjusting your search terms.`
//                   : "Start building your document library by creating your first professional document."}
//               </p>
//               {!searchTerm && (
//                 <NavLink
//                   to="/"
//                   className="inline-flex items-center px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
//                 >
//                   <svg
//                     className="w-4 h-4 mr-2"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M12 4v16m8-8H4"
//                     />
//                   </svg>
//                   Create First Document
//                 </NavLink>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Pastes;
