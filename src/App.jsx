/* FILE: src/App.jsx */
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Project";
import Footer from "./components/Footer";

function App() {
  return (
    // Chúng ta style trực tiếp ở đây để đảm bảo Flexbox hoạt động
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Navbar />

      {/* Thẻ main này sẽ tự giãn ra (flex: 1) để đẩy footer xuống đáy */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

export default App;
