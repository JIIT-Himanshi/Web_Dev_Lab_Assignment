import Header from "./components/Header";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="page">
      <div className="college-container">
        <Header />
        <About />
        <Footer />
      </div>
    </div>
  );
}

export default App;