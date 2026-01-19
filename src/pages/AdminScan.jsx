import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import MobileLayout from "../components/MobileLayout";

export default function Success() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // kalau user akses langsung
  if (!state) {
    navigate("/booking");
    return null;
  }

  // ===== SIMPAN KE ADMIN (WAJIB) =====
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("adminBookings")) || [];

    // Cegah double insert (kalau refresh)
    const exists = stored.some(
      (item) =>
        item.nim === state.nim &&
        item.tanggal === state.tanggal &&
        item.jam === state.jam
    );

    if (!exists) {
      stored.push({
        ...state,
        status: "pending",
      });

      localStorage.setItem(
        "adminBookings",
        JSON.stringify(stored)
      );
    }
  }, [state]);

  // status default
  const status = "pending";

  const statusConfig = {
    pending: {
      label: "Menunggu Persetujuan",
      color: "text-yellow-600",
      bg: "bg-yellow-50 border-yellow-200",
      icon: "⏳",
    },
    approved: {
      label: "Disetujui",
      color: "text-green-600",
      bg: "bg-green-50 border-green-200",
      icon: "✅",
    },
    rejected: {
      label: "Ditolak",
      color: "text-red-600",
      bg: "bg-red-50 border-red-200",
      icon: "❌",
    },
  };

  const current = statusConfig[status];

  return (
    <MobileLayout>
      <div className="p-4">
        {/* HEADER */}
        <h1 className="text-xl font-bold mb-1">
          Booking Berhasil
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Simpan informasi booking berikut
        </p>

        {/* STATUS */}
        <div
          className={`border rounded-xl p-4 mb-6 ${current.bg}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{current.icon}</span>
            <div>
              <p className={`font-semibold ${current.color}`}>
                {current.label}
              </p>
              <p className="text-xs text-gray-500">
                Status akan diperbarui oleh admin
              </p>
            </div>
          </div>
        </div>

        {/* DETAIL */}
        <div className="bg-white border rounded-xl p-4 space-y-3">
          <Item label="Nama Lengkap" value={state.nama} />
          <Item label="NIM" value={state.nim} />
          <Item label="Fakultas" value={state.fakultas} />
          <Item label="Tanggal" value={state.tanggal} />
          <Item label="Jam" value={state.jam} />
        </div>

        {/* ACTION */}
        <div className="mt-6 space-y-3">
          <button
            onClick={() => navigate("/admin")}
            className="btn-primary"
          >
            Lihat Status (Admin)
          </button>

          <button
            onClick={() => navigate("/booking")}
            className="w-full border border-gray-300 py-3 rounded-xl font-medium"
          >
            Booking Baru
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}

function Item({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}
