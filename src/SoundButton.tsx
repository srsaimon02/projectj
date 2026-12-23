import { useState } from "react";
import { isMuted, playSound, setMuted } from "./sounds";

export default function SoundButton() {
  const [off, setOff] = useState(isMuted);

  function toggle() {
    setMuted(!off);
    setOff(!off);
    playSound("answer"); // only heard when sound was just turned on
  }

  return (
    <button className="sound" onClick={toggle} aria-pressed={!off} aria-label="Sound" title={off ? "Turn sound on" : "Turn sound off"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5 V14.5 H7.5 L12 18.5 V5.5 L7.5 9.5 Z" fill="currentColor" />
        <path d={off ? "M16 9.5 L21 14.5 M21 9.5 L16 14.5" : "M15.5 9 Q17.5 12 15.5 15 M18.5 6.5 Q22 12 18.5 17.5"} />
      </svg>
    </button>
  );
}
