import { useState } from "react";

export default function Control() {
  const [controlData, setControlData] = useState([
    {
      klasifikasi: "Aset Lancar",
      sn: "001",
      pos: "Debit",
      jumlah: 10000000,
    },
    {
      klasifikasi: "Kewajiban",
      sn: "002",
      pos: "Kredit",
      jumlah: 5000000,
    },
  ]);

  const handleTambahControl = () => {
    alert("Fungsi tambah control di sini, bisa pakai modal input form");
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Data Control</h1>
        <button
          onClick={handleTambahControl}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Tambah Control
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">Klasifikasi Akun</th>
              <th className="border px-4 py-2 text-left">SN</th>
              <th className="border px-4 py-2 text-left">POS</th>
              <th className="border px-4 py-2 text-right">Jumlah</th>
            </tr>
          </thead>
          <tbody>
            {controlData.map((item, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{item.klasifikasi}</td>
                <td className="border px-4 py-2">{item.sn}</td>
                <td className="border px-4 py-2">{item.pos}</td>
                <td className="border px-4 py-2 text-right">
                  {item.jumlah.toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
