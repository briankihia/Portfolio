import React, { useState } from "react";
import { THEME } from "./constants/portfolioData";
import Masthead from "./components/sections/Masthead";
import Hero from "./components/sections/Hero";
import Background from "./components/sections/Background";
import FieldNotes from "./components/sections/FieldNotes";
import Experience from "./components/sections/Experience";
import Products from "./components/sections/Products";
import Toolkit from "./components/sections/Toolkit";
import Contact from "./components/sections/Contact";

export default function App() {
  const [dark, setDark] = useState(false);
  const t = dark ? THEME.dark : THEME.light;

  return (
    <div
      className="min-h-screen font-sans transition-colors duration-500"
      style={{
        backgroundColor: t.paper,
        color: t.ink,
        "--paper": t.paper,
        "--paper2": t.paper2,
        "--ink": t.ink,
        "--ink-muted": t.inkMuted,
        "--accent": t.accent,
        "--line": t.line,
        "--line-strong": t.lineStrong,
      }}
    >
      <Masthead dark={dark} setDark={setDark} />
      <Hero />
      <Background />
      <FieldNotes />
      <Experience />
      <Products />
      <Toolkit />
      <Contact />
    </div>
  );
}
