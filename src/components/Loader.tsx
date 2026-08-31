"use client";

import React from "react";
import Image from "next/image";

const Loader: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div
      className={`flex justify-center items-center bg-white ${
        compact ? "py-16" : "h-screen"
      }`}
    >
      <div className="flex flex-col items-center">
        <Image
          src="/logo-dark.png"
          alt="Loading"
          width={48}
          height={48}
          className="animate-pulse"
        />
        <p className="mt-4 text-gray-600 text-sm">Загрузка...</p>
      </div>
    </div>
  );
};

export default Loader;
