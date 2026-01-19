export default function BookingStepper({ step }) {
  const steps = ["Isi Data", "Pilih Jadwal", "Konfirmasi", "Selesai"];

  return (
    <div className="flex justify-between mb-6">
      {steps.map((label, i) => (
        <div key={label} className="flex-1 text-center">
          <div
            className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
            ${i <= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-400"}`}
          >
            {i + 1}
          </div>
          <p
            className={`text-[11px] mt-1 ${
              i <= step ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
