export default function MobileLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-[420px] min-h-screen bg-gray-100">
        {children}
        <footer className="text-center text-xs text-gray-400 py-4">
          © 2026 Sistem Booking KTM Bank Syariah Indonesia KCP Universitas Andalas
        </footer>
      </div>
    </div>
  );
}
