"use client";

import { dataLink } from "@/utils/dataLink";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ListNamaPage() {
  const [chat, setChat] = useState("");
  const [kirim, setKirim] = useState("");
  const searchParams = useSearchParams();

  useEffect(() => {
    setKirim(searchParams.get("kirim"));
    setChat(sessionStorage.getItem("chat") || "");
  }, []);

  // Data dummy
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch data dengan aman
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(dataLink.DataLink);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const json = await res.json();

        // pastikan format json berupa array
        if (Array.isArray(json)) {
          setData(json);
        } else {
          console.warn("Response bukan array:", json);
          setData([]);
        }
      } catch (err) {
        console.error("Gagal fetch data:", err);
        setError("Gagal memuat data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fungsi replace template
  const generateMessage = (row) => {
    return chat
      .replace(/\$\[nama_siswa\]\$/g, row.nama_siswa)
      .replace(/\$\[jurusan\]\$/g, row.jurusan)
      .replace(/\$\[nama_orang_tua\]\$/g, row.nama_orang_tua);
  };

  // Kirim WA
  const handleKirim = (row, target = kirim) => {
    const nomor =
      target === "siswa" ? row.no_whatsaap_siswa : row.no_whatsaap_orang_tua;

    const pesan = generateMessage(row);
    const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank"); // buka tab baru ke WA
  };

  // Filter data sesuai pilihan
  const filteredData =
    filter === "all" ? data : data.filter((row) => row.kondisi === filter);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-yellow-200 to-violet-400">
      <h1 className="text-2xl font-bold text-center mb-6 text-white drop-shadow">
        📋 List Nama Siswa
      </h1>

      {/* Filter */}
      <div className="flex justify-center mb-6 space-x-3">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 rounded-lg border shadow"
        >
          <option value="all">Semua</option>
          <option value="sudah bimbel">Sudah Bimbel</option>
          <option value="belum bimbel">Belum Bimbel</option>
        </select>
      </div>

      {/* Status Loading & Error */}
      {loading && (
        <p className="text-center text-gray-600 italic">Memuat data...</p>
      )}
      {error && <p className="text-center text-red-600">{error}</p>}

      {/* Table */}
      <div className="overflow-x-auto mt-4">
        <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
          <thead className="bg-violet-500 text-white text-sm">
            <tr>
              <th className="p-3 text-left">Nama Siswa</th>
              <th className="p-3 text-left">Jurusan</th>
              <th className="p-3 text-left">Nama Orang Tua</th>
              <th className="p-3 text-left">Kondisi</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0
              ? filteredData.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b hover:bg-violet-50 transition text-sm text-purple-900"
                  >
                    <td className="p-3">{row.nama_siswa}</td>
                    <td className="p-3">{row.jurusan}</td>
                    <td className="p-3">{row.nama_orang_tua}</td>
                    <td className="p-3 capitalize">{row.kondisi}</td>
                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => handleKirim(row, kirim)}
                        className="px-3 py-1 bg-green-500 text-white rounded-lg shadow hover:scale-105 transform transition"
                      >
                        Kirim
                      </button>
                    </td>
                  </tr>
                ))
              : !loading && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center p-4 text-gray-500 italic"
                    >
                      Tidak ada data
                    </td>
                  </tr>
                )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
