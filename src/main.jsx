import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { FavoritesProvider } from "./context/FavouritesContext.jsx";
import AudioPlayer from "./components/AudioPlayer/AudioPlayer.jsx";
import { AudioPlayerProvider } from "./context/AudioPlayerContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <FavoritesProvider>
          <AudioPlayerProvider>
            <App />
            <AudioPlayer />
          </AudioPlayerProvider>
        </FavoritesProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
