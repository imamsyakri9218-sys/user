import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import PageTransition from "../components/PageTransition";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <PageTransition>
        <div className="p-5 min-h-screen flex flex-col justify-between">
          <div className="text-center mt-10">
            <img src="/logo.png" className="h-12 mx-auto mb-4" />

            <h1 className="text-[22px] font-semibold tracking-tight text-gray-900 mb-1">
              Booking Pengambilan KTM
            </h1>

            <p className="text-[13px] text-gray-500">
              Pesan jadwal pengambilan KTM secara online tanpa antre.
            </p>

            <img
              src="/illustration-booking.png"
              className="mx-auto mt-4 mb-4 max-h-48"
            />
          </div>

          <div className="card p-5 space-y-4">
            <Step n="1" t="Isi Data" d="Masukkan data mahasiswa" />
            <Step n="2" t="Pilih Jadwal" d="Tanggal & jam pengambilan" />
            <Step n="3" t="Verifikasi" d="Disetujui oleh admin" />
            <Step n="4" t="Ambil KTM" d="Datang sesuai jadwal" />
          </div>

          <button onClick={() => navigate("/booking")} className="btn-primary">
            Mulai Booking
          </button>
        </div>
      </PageTransition>
    </MobileLayout>
  );
}

function Step({ n, t, d }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
        {n}
      </div>
      <div>
        <p className="text-[14px] font-semibold">{t}</p>
        <p className="text-[12px] text-gray-500">{d}</p>
      </div>
    </div>
  );
}
