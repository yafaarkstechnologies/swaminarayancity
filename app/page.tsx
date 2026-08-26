"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Modals from "./components/Modals";

export default function HomePage() {
  const [enquireModalOpen, setEnquireModalOpen] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<string>("2 BHK");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [motionFinished, setMotionFinished] = useState(false);

  const handleOpenEnquireModal = (config?: string) => {
    if (config) {
      setSelectedConfig(config);
    }
    setEnquireModalOpen(true);
  };

  return (
    <div
      style={{
        height: "100dvh",
        minHeight: "100vh",
        width: "100vw",
        overflow: "hidden",
        position: "relative",
        backgroundColor: "#04070a",
      }}
    >
      {/* Navigation Header */}
      <Navbar
        onOpenEnquireModal={handleOpenEnquireModal}
        onOpenVideoModal={() => setVideoModalOpen(true)}
        motionFinished={motionFinished}
      />

      {/* Standalone Immersive Motion Hero */}
      <main style={{ height: "100%", width: "100%", overflow: "hidden" }}>
        <Hero
          onOpenEnquireModal={handleOpenEnquireModal}
          onOpenVideoModal={() => setVideoModalOpen(true)}
          onMotionComplete={() => setMotionFinished(true)}
          onMotionReverse={() => setMotionFinished(false)}
        />
      </main>

      {/* Interactive Modals */}
      <Modals
        enquireModalOpen={enquireModalOpen}
        selectedConfig={selectedConfig}
        onCloseEnquireModal={() => setEnquireModalOpen(false)}
        videoModalOpen={videoModalOpen}
        onCloseVideoModal={() => setVideoModalOpen(false)}
      />
    </div>
  );
}
