"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();

  const handleClick = (target) => {
    router.push(`/box-chat?kirim=${target}`);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-yellow-300 to-violet-500">
      <div className="w-3/4 max-w-md">
        <h1 className="text-2xl font-extrabold text-center text-white drop-shadow-lg mb-6">
          Mau kirim kemana brree?
        </h1>
        <div className="space-y-4">
          <button
            onClick={() => handleClick("orang_tua")}
            className="w-full p-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-cyan-400 to-pink-500 hover:scale-105 transition transform shadow-lg"
          >
            Orang Tua
          </button>
          <button
            onClick={() => handleClick("siswa")}
            className="w-full p-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105 transition transform shadow-lg"
          >
            Siswa
          </button>
        </div>
      </div>
    </div>
  );
}
