"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function BoxChat() {
  const [data, setData] = useState("");
  const [target, setTarget] = useState();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    setTarget(searchParams.get("kirim"));
  }, []);

  const handleClick = () => {
    if (!data.trim()) {
      alert("Chat tidak boleh kosong ❌");
      return;
    }
    sessionStorage.setItem("chat", data);
    router.push(`/list-nama?kirim=${encodeURIComponent(target)}`);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-yellow-300 to-violet-500">
      <div className="w-3/4 max-w-md">
        <h1 className="text-sm font-extrabold text-center text-white drop-shadow-lg mb-6">
          {`Silahkan tulis template chat lu brree buat ${target}.`}
        </h1>
        <div className="space-y-4">
          <textarea
            className="w-full p-2 rounded-xl border border-purple-800 bg-white text-purple-800 focus:outline-none"
            placeholder="Assalamualaikum, selamat siang $[nama] ..."
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
          <button
            onClick={handleClick}
            className="w-full p-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105 transition transform shadow-lg"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}
