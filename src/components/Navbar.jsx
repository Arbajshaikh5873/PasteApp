// import React from "react";
// import { NavLink } from "react-router";
// import Home from "./Home";

// function Navbar() {
//   return (
//     <div className="flex flex-row gap-4 place-content-evenly">
//       <NavLink to={"/"}>Home</NavLink>
//       <NavLink to={"/pastes"}> Pastes</NavLink>
//     </div>
//   );
// }

// export default Navbar;

import React from "react";
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-lg border-b border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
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
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              PasteApp
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-6 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`
              }
            >
              <div className="flex items-center space-x-2">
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
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <span>Create</span>
              </div>
            </NavLink>

            <NavLink
              to="/pastes"
              className={({ isActive }) =>
                `px-6 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`
              }
            >
              <div className="flex items-center space-x-2">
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
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
                <span>My Pastes</span>
              </div>
            </NavLink>
          </div>

          {/* Mobile Menu Button (for future mobile implementation) */}
          <div className="md:hidden">
            <button className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

// import React from "react";
// import { NavLink } from "react-router";

// function Navbar() {
//   return (
//     <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <div className="flex items-center space-x-3">
//             <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center">
//               <svg
//                 className="w-4 h-4 text-white"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                 />
//               </svg>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-xl font-light text-slate-800 tracking-tight">
//                 DocuPaste
//               </span>
//               <span className="text-xs text-slate-500 -mt-1 tracking-wide">
//                 Professional Document Management
//               </span>
//             </div>
//           </div>

//           {/* Navigation Links */}
//           <div className="flex items-center space-x-1">
//             <NavLink
//               to="/"
//               className={({ isActive }) =>
//                 `px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
//                   isActive
//                     ? "bg-slate-800 text-white shadow-md"
//                     : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
//                 }`
//               }
//             >
//               <div className="flex items-center space-x-2">
//                 <svg
//                   className="w-4 h-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M12 4v16m8-8H4"
//                   />
//                 </svg>
//                 <span>Create</span>
//               </div>
//             </NavLink>

//             <NavLink
//               to="/pastes"
//               className={({ isActive }) =>
//                 `px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
//                   isActive
//                     ? "bg-slate-800 text-white shadow-md"
//                     : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
//                 }`
//               }
//             >
//               <div className="flex items-center space-x-2">
//                 <svg
//                   className="w-4 h-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
//                   />
//                 </svg>
//                 <span>Documents</span>
//               </div>
//             </NavLink>
//           </div>

//           {/* User Section (placeholder for future features) */}
//           <div className="flex items-center">
//             <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
//               <svg
//                 className="w-4 h-4 text-slate-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={1.5}
//                   d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                 />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
