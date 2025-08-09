import { useState } from "react";

export default function Akun() {
  const [akunData, setAkunData] = useState([
    {
      kode: "101",
      nama: "Kas",
      klasifikasi: "Aktiva Lancar",
      tipe: "Detail",
      sn: "D",
      pos: "Neraca",
      saldoDb: 1000000,
      saldoKr: 0,
    },
    {
      kode: "102",
      nama: "Piutang Usaha",
      klasifikasi: "Aktiva Lancar",
      tipe: "Detail",
      sn: "D",
      pos: "Neraca",
      saldoDb: 500000,
      saldoKr: 0,
    },
  ]);

  const handleTambahAkun = () => {
    alert("Fungsi tambah akun di sini, bisa pakai modal input form");
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Daftar Akun</h1>
        <button
          onClick={handleTambahAkun}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Tambah Akun
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">KODE AKUN</th>
              <th className="border px-4 py-2 text-left">NAMA AKUN</th>
              <th className="border px-4 py-2 text-left">KLASIFIKASI</th>
              <th className="border px-4 py-2 text-left">HEADER/DETAIL</th>
              <th className="border px-4 py-2 text-left">SN</th>
              <th className="border px-4 py-2 text-left">POS</th>
              <th className="border px-4 py-2 text-right">Saldo Awal (Db)</th>
              <th className="border px-4 py-2 text-right">Saldo Awal (Kr)</th>
            </tr>
          </thead>
          <tbody>
            {akunData.map((akun, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{akun.kode}</td>
                <td className="border px-4 py-2">{akun.nama}</td>
                <td className="border px-4 py-2">{akun.klasifikasi}</td>
                <td className="border px-4 py-2">{akun.tipe}</td>
                <td className="border px-4 py-2">{akun.sn}</td>
                <td className="border px-4 py-2">{akun.pos}</td>
                <td className="border px-4 py-2 text-right">
                  {akun.saldoDb.toLocaleString("id-ID")}
                </td>
                <td className="border px-4 py-2 text-right">
                  {akun.saldoKr.toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
