// src/App.tsx
import "./App.css";

export default function App() {
  return (
    <section className="landing">

      {/* Signature */}
      <img src="/mekwuye.svg" alt="Mekunye Logo" className="mekunye-logo" />

      {/* Central horse image */}
      <img
        src="/salikutushi.png"
        alt="Gold Horse"
        className="horse"
      />

      {/* Main logo SVG */}
      <img src="/vvd-main.svg" alt="Vivid Imagination Logo" className="main-logo" />

      {/* Footnotes */}
      <img src="/footnote.svg" alt="Footnote text" className="footnote-svg" />

    </section>
  );
}

