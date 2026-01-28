import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(true); // Loader state
  const [loadingProgress, setLoadingProgress] = useState(0); // Progress percentage

  const canvasRef = useRef(null);
  const heroSectionRef = useRef(null);
  const logoRef = useRef(null);
  const taglineRef = useRef(null);
  const descriptionRef = useRef(null);
  const subtitleRef = useRef(null);
  const signupRef = useRef(null);
  const launchingRef = useRef(null);
  const comingSoonTitleRef = useRef(null);
  const socialRef = useRef(null);
  const ornamentRef = useRef(null);

  // Image sequence state
  const framesRef = useRef([]);
  const frameCountRef = useRef(206); // Total frames
  const imagesLoadedRef = useRef(0);

  useEffect(() => {
    // Force scroll to top on mount/reload
    window.scrollTo(0, 0);

    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    // Reset loading progress
    imagesLoadedRef.current = 0;
    setLoadingProgress(0);

    // Load all image frames
    const frameCount = frameCountRef.current;
    const frames = [];

    const loadImage = (index) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        // Pad index to 3 digits (001, 002, etc.)
        const frameNumber = String(index + 1).padStart(3, "0");
        img.src = `/assets/videoFrames/ezgif-frame-${frameNumber}.jpg`;

        img.onload = () => {
          frames[index] = img;
          imagesLoadedRef.current++;

          // Update loading progress - using constant 206, not variable
          const progress = Math.min(
            100,
            Math.round((imagesLoadedRef.current / 206) * 100),
          );
          setLoadingProgress(progress);

          resolve();
        };

        img.onerror = reject;
      });
    };

    // Load all frames
    Promise.all(Array.from({ length: frameCount }, (_, i) => loadImage(i)))
      .then(() => {
        framesRef.current = frames;

        // Setup canvas
        const canvas = canvasRef.current;
        if (canvas && frames[0]) {
          canvas.width = 1920; // Match your video resolution
          canvas.height = 1080;

          // Draw first frame
          const context = canvas.getContext("2d");
          context.drawImage(frames[0], 0, 0, canvas.width, canvas.height);

          // Re-enable scrolling after loading
          document.body.style.overflow = "";

          // Hide loader with fade out
          gsap.to(".loader", {
            opacity: 0,
            duration: 0.5,
            ease: "power2.inOut",
            onComplete: () => {
              setLoading(false);

              // Start animations AFTER loader is complete
              startAnimations();
            },
          });
        }
      })
      .catch((err) => console.error("Error loading frames:", err));

    // Animation function - called AFTER loader completes
    const startAnimations = () => {
      // STEP 1: Fade in the canvas background
      gsap.to(".canvas-background", {
        opacity: 0.25,
        duration: 0.5, // Quick but smooth
        ease: "power1.out",
        delay: 0.3,
      });

      // STEP 2 & 3: Logo appears RIGHT AFTER background, then text line by line
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.9, // Start just as background finishes (0.3 delay + 0.5 duration + 0.1 tiny buffer)
      });

      // STEP 2: Logo fades in
      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      })
        // STEP 3: Text reveals line by line
        // STEP 3: Text reveals line by line
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
          },
          "-=0.4", // Start slightly before logo finishes
        )
        .to(
          ornamentRef.current,
          {
            opacity: 0.6,
            scaleX: 1,
            duration: 0.7,
          },
          "-=0.4", // Start before tagline finishes
        )
        .to(
          descriptionRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.3", // Tighter spacing for line-by-line feel
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.4",
        )
        .to(
          signupRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.4",
        )
        .to(
          launchingRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.4",
        )
        .to(
          socialRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.3",
        );
    }; // End of startAnimations function

    // Apple-style image sequence scrubbing
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (canvas && context) {
      let currentFrame = 0;

      const renderFrame = (frameIndex) => {
        const frame = framesRef.current[frameIndex];
        if (frame) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(frame, 0, 0, canvas.width, canvas.height);
        }
      };

      // Setup ScrollTrigger for frame-by-frame scrubbing
      ScrollTrigger.create({
        trigger: heroSectionRef.current,
        start: "top top",
        end: "bottom bottom", // Changed from "bottom top" to let video play completely
        scrub: 0.5, // Smooth scrubbing
        onUpdate: (self) => {
          // Map scroll progress (0-1) to frame index (0-205)
          const frameIndex = Math.min(
            frameCountRef.current - 1,
            Math.floor(self.progress * frameCountRef.current),
          );

          // Only render if frame changed
          if (frameIndex !== currentFrame) {
            currentFrame = frameIndex;
            renderFrame(frameIndex);
          }

          // Increase background opacity as we scroll
          const opacity = Math.min(1, 0.25 + self.progress * 2);
          gsap.to(heroSectionRef.current.querySelector(".canvas-background"), {
            opacity: opacity,
            duration: 0.05,
            ease: "none",
          });
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Spotlight effect for Coming Soon title
  useEffect(() => {
    const title = comingSoonTitleRef.current;
    if (!title) return;

    const handleMouseMove = (e) => {
      const rect = title.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      title.style.setProperty("--mouse-x", `${x}px`);
      title.style.setProperty("--mouse-y", `${y}px`);
    };

    title.addEventListener("mousemove", handleMouseMove);

    return () => {
      title.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Clear previous errors
    setEmailError("");

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setSubmitted(true);

    // Send to Netlify Forms (automatically handled by Netlify)
    // The form will submit naturally with method="POST"

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <div className="app">
      {/* Loading Screen */}
      {loading && (
        <div className="loader">
          <div className="loader-content">
            {/* Chai Image with Rising Vapours */}
            <div className="chai-image-container">
              {/* Vapours rising from chai - more realistic steam */}
              <div className="vapours-container">
                <svg
                  className="vapours"
                  viewBox="0 0 200 140"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Vapour wave 1 - Left wave with curves */}
                  <path
                    d="M 70 120 Q 65 105 72 90 Q 78 75 70 60 Q 62 45 68 30 Q 74 15 68 0"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.4)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="vapour vapour-1"
                  />

                  {/* Vapour wave 2 - Center wave */}
                  <path
                    d="M 90 120 Q 95 105 88 90 Q 82 75 90 60 Q 97 45 90 30 Q 84 15 90 0"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.35)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="vapour vapour-2"
                  />

                  {/* Vapour wave 3 - Right wave with subtle curve */}
                  <path
                    d="M 110 120 Q 115 105 108 90 Q 102 75 110 60 Q 117 45 110 30 Q 104 15 110 0"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.3)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="vapour vapour-3"
                  />

                  {/* Vapour wave 4 - Additional wispy effect */}
                  <path
                    d="M 85 120 Q 80 100 85 80 Q 90 60 85 40 Q 80 20 85 0"
                    fill="none"
                    stroke="rgba(212, 175, 55, 0.2)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="vapour vapour-4"
                  />
                </svg>
              </div>

              {/* Chai loader image */}
              <img
                src="/assets/chai_loader.png"
                alt="Chai brewing"
                className="chai-loader-image"
              />
            </div>

            <p className="loader-text">{loadingProgress}%</p>
            <p className="loader-subtitle">Brewing Excellence...</p>
          </div>
        </div>
      )}

      {/* Hero Section with Parallax Image Sequence */}
      <section className="hero-section" ref={heroSectionRef}>
        {/* Canvas Background - Fixed */}
        <div className="canvas-background">
          <canvas
            ref={canvasRef}
            style={{
              imageRendering: "high-quality",
              transform: "translateZ(0)", // Force GPU acceleration
            }}
          />
        </div>

        {/* Scrolling Content */}
        <div className="hero-content">
          {/* Logo */}
          <div className="logo-container" ref={logoRef}>
            <img
              src="/assets/chaiLogo.avif"
              alt="Chai Tea Logo"
              className="logo"
            />
          </div>

          {/* Hero Text */}
          <div className="hero-text">
            <h1 className="tagline" ref={taglineRef}>
              Brew the Royal Tradition
            </h1>

            <div className="ornament" ref={ornamentRef}></div>

            <p className="description" ref={descriptionRef}>
              Experience the authentic taste of royal Indian chai, crafted from
              centuries-old recipes passed down through generations of palace
              kitchens.
            </p>

            <p className="subtitle" ref={subtitleRef}>
              Premium instant chai premix · Handcrafted blend · Born from
              heritage
            </p>
          </div>
        </div>
      </section>

      {/* Footer Section - After Parallax */}
      <section className="footer-section">
        {/* Grand Coming Soon Heading */}
        <div className="coming-soon-section" ref={launchingRef}>
          <h2 className="coming-soon-title" ref={comingSoonTitleRef}>
            Coming Soon
          </h2>
          <div className="coming-soon-ornament"></div>
          <p className="coming-soon-subtitle">A Royal Experience Awaits</p>
        </div>

        {/* Email Signup */}
        <div className="email-signup" ref={signupRef}>
          <h2 className="signup-title">Join the Royal Circle</h2>
          <p className="signup-subtitle">
            Be the first to taste tradition reimagined
          </p>
          <form
            className="signup-form"
            onSubmit={handleSubmit}
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
          >
            {/* Hidden field for Netlify Forms */}
            <input type="hidden" name="form-name" value="newsletter" />
            <input type="hidden" name="bot-field" />

            <input
              type="email"
              name="email"
              className="email-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={submitted}
            />
            <button type="submit" className="submit-btn" disabled={submitted}>
              {submitted ? "Welcome!" : "Notify Me"}
            </button>
          </form>
          {emailError && <p className="email-error">{emailError}</p>}
        </div>

        {/* Social Links */}
        <div className="social-links" ref={socialRef}>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Instagram"
          >
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Facebook"
          >
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="Twitter"
          >
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p className="footer-text">
            © 2026 Chai Tea. Crafted with tradition 🍵 served with pride.
          </p>
        </footer>
      </section>
    </div>
  );
};

export default App;
