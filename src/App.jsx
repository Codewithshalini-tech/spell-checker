import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const checkSpelling = async () => {
    if (!text.trim()) return alert("Type some text first!");
    setLoading(true);
    setErrors([]);

    try {
      const res = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          text,
          language: "en-US",
        }),
      });

      const data = await res.json();
      setErrors(data.matches || []);
    } catch (err) {
      alert("API Error! Check your internet.");
    }

    setLoading(false);
  };

  const applySuggestion = (offset, length, suggestion) => {
    const before = text.slice(0, offset);
    const after = text.slice(offset + length);
    setText(before + suggestion + after);
  };

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="site-header">
  <div className="logo">SpellCheck Pro</div>

  <nav className="nav-links">
    <a href="#home">Home</a>
    <a href="#features">Features</a>
    <a href="#contact">Contact</a>
  </nav>
</header>


      {/* HOME / APP */}
      <section className="full-section home" id="home">
        <div className="home-content">
          <h1>📝 Online Spelling & Grammar Checker</h1>
          <p>Write error-free content instantly with SpellCheck Pro!</p>
          <textarea
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={checkSpelling}>
            {loading ? "Checking..." : "Check Spelling"}
          </button>

          {errors.length > 0 && (
            <div className="errors-wrapper">
              <h2>Results</h2>
              {errors.map((err, i) => (
                <div key={i} className="error-card">
                  <p>
                    <b>Mistake:</b> {text.substr(err.offset, err.length)}
                  </p>
                  <p>
                    <b>Message:</b> {err.message}
                  </p>
                  {err.replacements.length > 0 && (
                    <div className="suggestions">
                      {err.replacements.slice(0, 5).map((s, j) => (
                        <button
                          key={j}
                          onClick={() =>
                            applySuggestion(err.offset, err.length, s.value)
                          }
                        >
                          {s.value}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="full-section about" id="about">
        <h1>About Us</h1>
        <p>
          SpellCheck Pro is an advanced online spelling and grammar checking
          platform built for students, professionals, and content creators.
          Improve your writing instantly with AI-powered suggestions.
        </p>
      </section>

      {/* FEATURES */}
      <section className="full-section features" id="features">
        <h1>Features</h1>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Real-Time Spelling</h3>
            <p>Get instant spelling corrections as you type.</p>
          </div>
          <div className="feature-card">
            <h3>Grammar Suggestions</h3>
            <p>Enhance your writing with smart grammar fixes.</p>
          </div>
          <div className="feature-card">
            <h3>One-Click Correction</h3>
            <p>Apply suggested changes with just one click.</p>
          </div>
          <div className="feature-card">
            <h3>Responsive</h3>
            <p>Works perfectly on desktop, tablet, and mobile.</p>
          </div>
          <div className="feature-card">
            <h3>Free Tool</h3>
            <p>Use SpellCheck Pro for free, anytime, anywhere.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="full-section contact" id="contact">
        <h1>Contact Us</h1>
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message..." />
          <button>Send Message</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <h3>SpellCheck Pro</h3>
        <p>Write smarter. Write better.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} SpellCheck Pro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
