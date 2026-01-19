import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import MobileLayout from "../components/MobileLayout";
import PageTransition from "../components/PageTransition";
import BookingStepper from "../components/BookingStepper";

export default function Confirm() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!state) {
    navigate("/booking");
    return null;
  }

  async function handleConfirm() {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 700));
    navigate("/success", {
      state: { ...state, status: "pending" },
    });
  }

  return (
    <MobileLayout>
      <PageTransition>
        <div className="p-5">
          <BookingStepper step={2} />

          <h1 className="text-[20px] font-semibold tracking-tight mb-4">
            Konfirmasi Booking
          </h1>

          <div className="card p-4 space-y-2 mb-6">
            <Row label="Nama" value={state.nama} />
            <Row label="NIM" value={state.nim} />
            <Row label="Fakultas" value={state.fakultas} />
            <Row label="Tanggal" value={state.tanggal} />
            <Row label="Jam" value={state.jam} />
          </div>

          <button
            onClick={handleConfirm}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Memproses..." : "Konfirmasi Booking"}
          </button>
        </div>
      </PageTransition>
    </MobileLayout>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-[13px]">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
