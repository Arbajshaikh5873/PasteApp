// import toast from "react-hot-toast";
// import { useSelector } from "react-redux";
// import { useParams } from "react-router-dom";

// function ViewPaste() {
//   const { id } = useParams(); // Destructure id from useParams
//   const allPastes = useSelector((state) => state.paste.pastes);

//   // Find the paste with the matching ID using strict equality
//   const paste = allPastes.find((p) => p._id === id);

//   console.log("Paste:", paste);
//   console.log("ID:", id);

//   // Handle case where paste is not found
//   if (!paste) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-red-500 mb-2">
//             Paste Not Found
//           </h2>
//           <p className="text-gray-600">
//             The paste you're looking for doesn't exist.
//           </p>
//           <a
//             href="/pastes"
//             className="text-blue-500 underline mt-2 inline-block"
//           >
//             ← Back to Pastes
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="flex flex-row gap-7 place-content-between">
//         <input
//           className="p-2 rounded-2xl mt-2 w-[66%] pl-4 bg-black text-white"
//           type="text"
//           placeholder="enter title here"
//           disabled={true}
//           value={paste.title}
//         />
//       </div>

//       <div className=" mt-8">
//         <button
//           className="bg-black text-white rounded-2xl"
//           onClick={() => {
//             navigator.clipboard.writeText(paste.content);

//             toast.success("copied to clipboard");
//           }}
//         >
//           Copy
//         </button>
//         <div className=" mt-2">
//           <textarea
//             className="bg-black text-white rounded-2xl mt-4 min-w-[500px] p-4"
//             value={paste.content}
//             placeholder="enter content here"
//             rows={20}
//             disabled={true}
//           ></textarea>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ViewPaste;

import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function ViewPaste() {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.find((p) => p._id === id);

  console.log("Paste:", paste);
  console.log("ID:", id);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Handle case where paste is not found
  if (!paste) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 shadow-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.882-.833-2.652 0L3.162 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Paste Not Found
              </h2>
              <p className="text-slate-300 mb-6 max-w-md">
                The paste you're looking for doesn't exist or may have been
                deleted.
              </p>
              <Link
                to="/pastes"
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
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Pastes
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/pastes"
              className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-slate-300 hover:text-white rounded-lg transition-all duration-200"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Pastes
            </Link>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied to clipboard");
                }}
                className="inline-flex items-center px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-400 hover:text-purple-300 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-4 h-4 mr-2"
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
                Copy Content
              </button>

              <a
                href={`/?pasteId=${paste._id}`}
                className="inline-flex items-center px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 hover:text-blue-300 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-4 h-4 mr-2"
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
                Edit Paste
              </a>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {paste.title || "Untitled Paste"}
            </h1>
            <div className="flex items-center justify-center space-x-6 text-slate-300">
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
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
              <div className="flex items-center space-x-2">
                <svg
                  className="w-5 h-5"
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
                <span>{paste.content.length} characters</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          {/* Content Header */}
          <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-slate-300 font-mono text-sm">
                  paste.txt
                </span>
              </div>

              <div className="flex items-center space-x-2 text-slate-400 text-sm">
                <span>Read-only</span>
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
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Content Display */}
          <div className="p-6">
            <div className="relative">
              <textarea
                className="w-full bg-slate-800/30 border border-slate-600/30 rounded-xl p-4 text-white font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                value={paste.content}
                readOnly={true}
                rows={Math.max(20, paste.content.split("\n").length + 2)}
              />

              {/* Copy button overlay */}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(paste.content);
                  toast.success("Copied to clipboard");
                }}
                className="absolute top-4 right-4 p-2 bg-slate-700/50 hover:bg-slate-600/50 backdrop-blur-sm border border-slate-600/30 text-slate-300 hover:text-white rounded-lg transition-all duration-200 opacity-80 hover:opacity-100"
                title="Copy to clipboard"
              >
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
              </button>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="bg-slate-800/50 px-6 py-3 border-t border-slate-700/50">
            <div className="flex justify-between items-center text-slate-400 text-sm">
              <div className="flex items-center space-x-4">
                <span>Lines: {paste.content.split("\n").length}</span>
                <span>
                  Words:{" "}
                  {
                    paste.content.split(/\s+/).filter((word) => word.length > 0)
                      .length
                  }
                </span>
                <span>Characters: {paste.content.length}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Loaded successfully</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <Link
              to="/pastes"
              className="text-slate-300 hover:text-purple-400 transition-colors text-sm"
            >
              ← View All Pastes
            </Link>
            <div className="w-px h-4 bg-slate-600"></div>
            <a
              href={`/?pasteId=${paste._id}`}
              className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
            >
              Edit This Paste →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewPaste;

// import toast from "react-hot-toast";
// import { useSelector } from "react-redux";
// import { useParams, Link } from "react-router-dom";

// function ViewPaste() {
//   const { id } = useParams();
//   const allPastes = useSelector((state) => state.paste.pastes);

//   const paste = allPastes.find((p) => p._id === id);

//   console.log("Paste:", paste);
//   console.log("ID:", id);

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   // Handle case where paste is not found
//   if (!paste) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
//         <div className="max-w-4xl mx-auto px-6 py-24">
//           <div className="text-center bg-white rounded-xl border border-slate-200 shadow-lg p-12">
//             <div className="w-16 h-16 bg-red-50 border border-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
//               <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.882-.833-2.652 0L3.162 16.5c-.77.833.192 2.5 1.732 2.5z" />
//               </svg>
//             </div>
//             <h2 className="text-2xl font-medium text-slate-800 mb-4">
//               Document Not Found
//             </h2>
//             <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
//               The document you're looking for doesn't exist or may have been removed from the system.
//             </p>
//             <Link
//               to="/pastes"
//               className="inline-flex items-center px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
//             >
//               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//               </svg>
//               Return to Library
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100">
//       <div className="max-w-6xl mx-auto px-6 py-12">
//         {/* Header Navigation */}
//         <div className="flex items-center justify-between mb-8">
//           <Link
//             to="/pastes"
//             className="inline-flex items-center px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
//           >
//             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//             </svg>
//             Back to Library
//           </Link>

//           <div className="flex items-center space-x-3">
//             <button
//               onClick={() => {
//                 navigator.clipboard.writeText(paste.content);
//                 toast.success("Copied to clipboard");
//               }}
//               className="inline-flex items-center px-4 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 rounded-lg transition-all duration-200"
//             >
//               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//               </svg>
//               Copy
//             </button>

//             <a
//               href={`/?pasteId=${paste._id}`}
//               className="inline-flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
//             >
//               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//               </svg>
//               Edit Document
//             </a>
//           </div>
//         </div>

//         {/* Document Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-light text-slate-800 mb-6 tracking-tight">
//             {paste.title || "Untitled Document"}
//           </h1>
//           <div className="flex items-center justify-center space-x-8 text-slate-600">
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               <span>{formatDate(paste.createdAt)}</span>
//             </div>
//             <div className="w-px h-4 bg-slate-300"></div>
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               <span>{paste.content.length.toLocaleString()} characters</span>
//             </div>
//             <div className="w-px h-4 bg-slate-300"></div>
//             <div className="flex items-center space-x-2">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//               </svg>
//               <span>{paste.content.split(/\s+/).filter(word => word.length > 0).length} words</span>
//             </div>
//           </div>
//         </div>

//         {/* Main Document Container */}
//         <div className="max-w-5xl mx-auto">
//           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
//             {/* Document Toolbar */}
//             <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <div className="flex space-x-1">
//                     <div className="w-3 h-3 bg-red-400 rounded-full"></div>
//                     <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
//                     <div className="w-3 h-3 bg-green-400 rounded-full"></div>
//                   </div>
//                   <span className="text-slate-500 font-mono text-sm">
//                     {paste.title || "untitled"}.txt
//                   </span>
//                 </div>

//                 <div className="flex items-center space-x-3 text-slate-500 text-sm">
//                   <div className="flex items-center space-x-1">
//                     <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                     <span>Read-only</span>
//                   </div>
//                   <div className="w-px h-4 bg-slate-300"></div>
//                   <span>UTF-8</span>
//                 </div>
//               </div>
//             </div>

//             {/* Document Content */}
//             <div className="p-8">
//               <div className="relative">
//                 <textarea
//                   className="w-full bg-slate-50 border border-slate-200 rounded-lg p-6 text-slate-800 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
//                   value={paste.content}
//                   readOnly={true}
//                   rows={Math.max(20, paste.content.split('\n').length + 3)}
//                 />

//                 {/* Floating Copy Button */}
//                 <button
//                   onClick={() => {
//                     navigator.clipboard.writeText(paste.content);
//                     toast.success("Copied to clipboard");
//                   }}
//                   className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white border border-slate-200 text-slate-600 hover:text-slate-800 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
//                   title="Copy to clipboard"
//                 >
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Document Footer */}
//             <div className="bg-slate-50 border-t border-slate-200 px-6 py-4">
//               <div className="flex justify-between items-center text-slate-500 text-sm">
//                 <div className="flex items-center space-x-6">
//                   <span>Lines: {paste.content.split('\n').length}</span>
//                   <span>Words: {paste.content.split(/\s+/).filter(word => word.length > 0).length.toLocaleString()}</span>
//                   <span>Characters: {paste.content.length.toLocaleString()}</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                   <span>Document loaded</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Quick Navigation */}
//           <div className="mt-8 text-center">
//             <div className="inline-flex items-center space-x-6 bg-white rounded-lg p-4 border border-slate-200 shadow-sm">
//               <Link
//                 to="/pastes"
//                 className="text-slate-500 hover:text-slate-700 transition-colors text-sm font-medium"
//               >
//                 ← Document Library
//               </Link>
//               <div className="w-px h-4 bg-slate-300"></div>
//               <a
//                 href={`/?pasteId=${paste._id}`}
//                 className="text-slate-500 hover:text-slate-700 transition-colors text-sm font-medium"
//               >
//                 Edit Document →
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ViewPaste;
