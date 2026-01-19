import { useState } from "react";
import MobileLayout from "../components/MobileLayout";

export default function Status() {
  const [nim, setNim] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  async function cekStatus() {
    if (!nim) {
      alert("Masukkan NIM terlebih dahulu");
      return;
    }

    setLoading(true);
    setError("");
    setBookings([]);

    try {
      const res = await fetch(
        `http://localhost:5000/api/bookings/user/${nim}`
      );
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Data tidak ditemukan");
        setLoading(false);
        return;
      }

      setBookings(data);
    } catch (err) {
      setError("Gagal menghubungi server");
    } finally {
      setLoading(false);
    }
  }

  function statusColor(status) {
    if (status === "approved") return "text-green-600";
    if (status === "rejected") return "text-red-600";
    return "text-yellow-600";
  }

  return (
    <MobileLayout>
      <div className="p-4">
        <h1 className="text-xl font-bold mb-2">
          Cek Status Booking KTM
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Masukkan NIM untuk melihat status booking
        </p>

        {/* INPUT NIM */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Masukkan NIM"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            className="w-full border px-4 py-3 rounded-xl"
          />
        </div>

        <button
          onClick={cekStatus}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-medium
            ${
              loading
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700"
            }
          `}
        >
          {loading ? "Memeriksa..." : "Cek Status"}
        </button>

        {/* ERROR */}
        {error && (
          <p className="text-red-500 text-sm mt-4">
            {error}
          </p>
        )}

        {/* HASIL */}
        <div className="mt-6 space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border rounded-xl p-4"
            >
              <p className="text-sm">
                <b>Nama:</b> {b.nama}
              </p>
              <p className="text-sm">
                <b>Tanggal:</b> {b.tanggal}
              </p>
              <p className="text-sm">
                <b>Jam:</b> {b.jam}
              </p>
              <p className="text-sm">
                <b>Status:</b>{" "}
                <span
                  className={`font-semibold ${statusColor(
                    b.status
                  )}`}
                >
                  {b.status.toUpperCase()}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}
