// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="w-full bg-white border-t">
      <div className="mx-auto max-w-7xl px-4 py-3 text-sm text-gray-600">
        © {new Date().getFullYear()} Admin Panel
      </div>
    </footer>
  );
}


