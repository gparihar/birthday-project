import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Confetti from "react-confetti";

function App() {
  const [step, setStep] = useState(0);
  const audioRef = useRef(null);
  const [musicStarted, setMusicStarted] = useState(false);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setMusicStarted(true);
    }
  };

  // STEP 0 — Intro
  if (step === 0) {
    return (
      <motion.div
        style={containerStyle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        onClick={() => setStep(1)}
      >
        Tap to Begin 🎧
      </motion.div>
    );
  }

  // STEP 1 — Text
  if (step === 1) {
    return (
      <motion.div
        style={{ ...containerStyle, background: "#ffe4e6" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <TypeAnimation
          sequence={[
            "Today is special...",
            1000,
            "Because it's YOUR day 💖",
            1000,
          ]}
          speed={50}
          repeat={0}
        />

        <button style={btnStyle} onClick={() => setStep(2)}>
          Next ➡️
        </button>
      </motion.div>
    );
  }

  // STEP 2 — Gift
  if (step === 2) {
    return (
      <motion.div
        style={{ ...containerStyle, background: "#fecdd3" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div style={giftStyle} onClick={() => setStep(3)}>
          🎁
        </div>
        <p>Tap the gift 💝</p>
      </motion.div>
    );
  }

  // STEP 3 — Message
  if (step === 3) {
    return (
      <motion.div
        style={{ ...containerStyle, background: "#fff" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 style={titleStyle}>Happy Birthday 💖🎉</h1>
        <p style={textStyle}>
          You are special. Stay blessed always ✨
        </p>

        <button style={btnStyle} onClick={() => setStep(4)}>
          Final Surprise 🎬
        </button>
      </motion.div>
    );
  }

  // STEP 4 — FINAL
  if (step === 4) {
    return (
      <motion.div
        style={{
          ...containerStyle,
          background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
          position: "relative",
          overflow: "hidden",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* 🎉 Confetti */}
        <div style={{ position: "absolute", zIndex: 1 }}>
          <Confetti />
        </div>

        {/* 🎶 Music */}
        <audio ref={audioRef} loop>
          <source src="/music.mp3" type="audio/mpeg" />
        </audio>

        {!musicStarted && (
          <button style={musicBtn} onClick={playMusic}>
            ▶ Play Music 🎶
          </button>
        )}

        {/* 💫 Hearts */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 100 }}
            animate={{ y: -600 }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
            }}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              zIndex: 1,
            }}
          >
            💖
          </motion.div>
        ))}

        {/* 👩 Image */}
        <motion.img
          src="/her.jpg"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          style={imgStyle}
        />

        <h1 style={titleStyle}>Happy Birthday 💖🎉</h1>
        <p style={textStyle}>
          Stay blessed, keep smiling always ✨
        </p>
      </motion.div>
    );
  }
}

// 🎨 Styles

const containerStyle = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "20px",
};

const btnStyle = {
  marginTop: "20px",
  padding: "12px 24px",
  fontSize: "16px",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  background: "pink",
};

const giftStyle = {
  width: "150px",
  height: "150px",
  background: "red",
  borderRadius: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "40px",
  color: "white",
  cursor: "pointer",
};

const titleStyle = {
  marginTop: "25px",
  fontSize: "32px",
  fontWeight: "600",
};

const textStyle = {
  marginTop: "12px",
  fontSize: "18px",
  opacity: 0.9,
};

const imgStyle = {
  width: "60vw",
  maxWidth: "280px",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  borderRadius: "50%",
  boxShadow: "0 0 50px rgba(255,255,255,0.9)",
  zIndex: 2,
  position: "relative",
};

const musicBtn = {
  position: "absolute",
  top: "20px",
  padding: "10px 20px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  zIndex: 3,
};

export default App;