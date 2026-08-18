import Books from "./components/Books";
import Websites from "./components/Websites";
import YouTubeChannels from "./components/YouTubeChannels";

function App() {
  return (
    <div className="page">
      <h1>My Favourite Learning Resources</h1>
      <p className="subtitle">
        Resources that help me learn programming and web development
      </p>

      <div className="resources-container">
        <Books />
        <Websites />
        <YouTubeChannels />
      </div>
    </div>
  );
}

export default App;