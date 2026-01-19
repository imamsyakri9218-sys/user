import { useLocation, useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import PageTransition from "../components/PageTransition";
import BookingStepper from "../components/BookingStepper";

export default function Success() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/booking");
    return null;
  }

  return (
    <MobileLayout>
      <PageTransition>
        <div className="p-5">
          <BookingStepper step={3} />

          <img
            src="/illustration-success.png"
            className="mx-auto mb-4 max-h-40"
          />

          <h1 className="text-[20px] font-semibold tracking-tight text-center mb-2">
            Booking Berhasil
          </h1>

          <p className="text-[13px] text-gray-500 text-center mb-4">
            Permohonan booking Anda sedang menunggu verifikasi admin.
          </p>

          <div className="card p-4 space-y-2 mb-6">
            <Row label="Status" value={state.status} />
            <Row label="Nama" value={state.nama} />
            <Row label="NIM" value={state.nim} />
            <Row label="Tanggal" value={state.tanggal} />
            <Row label="Jam" value={state.jam} />
          </div>

          <button
            onClick={() => navigate("/booking")}
            className="btn-primary"
          >
            Booking Baru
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
