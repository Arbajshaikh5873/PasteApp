import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Pastes from "./components/Pastes";
import Home from "./components/Home";
import ViewPaste from "./components/ViewPaste";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <Navbar />
                <Home />
              </div>
            }
          />
          <Route
            path="/pastes"
            element={
              <div>
                <Navbar />
                <Pastes />
              </div>
            }
          />
          <Route
            path="/pastes/:id"
            element={
              <div>
                <Navbar />
                <ViewPaste />
              </div>
            }
          />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;
