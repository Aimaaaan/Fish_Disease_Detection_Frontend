"use client";

import React from "react";

type BGType = "mesh" | "caustics" | "waves" | "reef" | "animated";

export default function BackgroundWrapper({
  background = "mesh",
  children,
}: {
  background?: BGType;
  children: React.ReactNode;
}) {
  const bgMap: Record<Exclude<BGType, "animated">, string> = {
    mesh: "/bg-mesh.jpg",
    caustics: "/bg-caustics.jpg",
    waves: "/bg-waves.jpg",
    reef: "/bg-reef.jpg",
  };

  const isAnimated = background === "animated";

  return (
    <div
      className={`min-h-screen w-full relative overflow-hidden ${
        isAnimated ? "bg-gradient-to-r from-blue-600 via-indigo-900 to-violet-800 bg-[length:200%_200%] animate-[animatedBackground_20s_ease_infinite]" : ""
      }`}
      style={
        isAnimated
          ? {}
          : {
              backgroundImage: `url(${bgMap[background as Exclude<BGType, "animated">]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
      }
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      <div className="relative z-10 min-h-screen w-full">
        {children}
      </div>
    </div>
  );
}
