import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

let pastes = [];
try {
  const stored = localStorage.getItem("pastes");
  console.log(stored);
  if (stored) pastes = JSON.parse(stored);
} catch (error) {
  console.error("Error parsing pastes from localStorage:", error);
}
const initialState = { pastes };

export const PasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;

      state.pastes.forEach((element) => {
        if (element.title == paste.title) {
          toast("paste of this title is already exist...");
          return;
        }
      });
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste is added");
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes = state.pastes.map((e) => {
        if (e._id == paste._id) {
          return paste;
        } else {
          return e;
        }
      });

      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste is updated");
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      state.pastes = state.pastes.filter((element) => element._id != pasteId);

      localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast.success(`Paste with id ${pasteId} is removed `);
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.setItem("pastes", []);
      toast.success(`Paste are reseted`);
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToPastes, removeFromPastes, updateToPastes, resetAllPastes } =
  PasteSlice.actions;

export default PasteSlice.reducer;
