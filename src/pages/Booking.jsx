import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import PageTransition from "../components/PageTransition";
import BookingStepper from "../components/BookingStepper";

const JAM = ["09:00", "10:00", "11:00", "13:00"];

export default function Booking() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    nim: "",
    fakultas: "",
    jurusan: "",
    angkatan: "",
    jenisKtm: "",
    noHp: "",
    tanggal: "",
    jam: "",
  });

  const valid =
    form.nama &&
    form.nim &&
    form.fakultas &&
    form.jurusan &&
    form.angkatan &&
    form.jenisKtm &&
    form.noHp &&
    form.tanggal &&
    form.jam;

  return (
    <MobileLayout>
      <PageTransition>
        <div className="p-5">
          <BookingStepper step={1} />

          <h1 className="text-[20px] font-semibold tracking-tight mb-4">
            Booking Pengambilan KTM
          </h1>

          <div className="space-y-4">
            <Input label="Nama Mahasiswa" name="nama" form={form} setForm={setForm} />
            <Input label="NIM" name="nim" form={form} setForm={setForm} />
            <Input label="Fakultas" name="fakultas" form={form} setForm={setForm} />
            <Input label="Jurusan" name="jurusan" form={form} setForm={setForm} />
            <Input label="Angkatan" name="angkatan" form={form} setForm={setForm} />
            <Input label="No HP" name="noHp" type="tel" form={form} setForm={setForm} />

            {/* Jenis KTM */}
            <div>
              <label className="text-[13px] font-medium text-gray-700">
                Jenis KTM
              </label>
              <div className="mt-2 space-y-2">
                <Radio
                  label="KTM Baru (belum pernah diterima)"
                  value="baru"
                  checked={form.jenisKtm === "baru"}
                  onChange={() =>
                    setForm({ ...form, jenisKtm: "baru" })
                  }
                />
                <Radio
                  label="KTM Pengganti (rusak / hilang)"
                  value="pengganti"
                  checked={form.jenisKtm === "pengganti"}
                  onChange={() =>
                    setForm({ ...form, jenisKtm: "pengganti" })
                  }
                />
              </div>
            </div>

            {/* Tanggal */}
            <div>
              <label className="text-[13px] font-medium text-gray-700">
                Tanggal Pengambilan
              </label>
              <input
                type="date"
                className="input"
                onChange={(e) =>
                  setForm({ ...form, tanggal: e.target.value, jam: "" })
                }
              />
            </div>

            {/* Jam */}
            {form.tanggal && (
              <div>
                <label className="text-[13px] font-medium text-gray-700">
                  Pilih Jam
                </label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {JAM.map((j) => (
                    <button
                      key={j}
                      onClick={() => setForm({ ...form, jam: j })}
                      className={`py-3 rounded-xl border transition
                        ${
                          form.jam === j
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white border-gray-300"
                        }`}
                    >
                      {j}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            disabled={!valid}
            onClick={() => navigate("/confirm", { state: form })}
            className="btn-primary mt-8 disabled:opacity-50"
          >
            Lanjut ke Konfirmasi
          </button>
        </div>
      </PageTransition>
    </MobileLayout>
  );
}

/* ===== Helper Components ===== */

function Input({ label, name, type = "text", form, setForm }) {
  return (
    <div>
      <label className="text-[13px] font-medium text-gray-700">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        className="input"
        value={form[name]}
        onChange={(e) =>
          setForm({ ...form, [name]: e.target.value })
        }
      />
    </div>
  );
}

function Radio({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4"
      />
      <span className="text-[13px] text-gray-700">{label}</span>
    </label>
  );
}
