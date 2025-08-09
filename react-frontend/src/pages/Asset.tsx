import { useState } from "react";

export default function Asset() {
  const [assetData, setAssetData] = useState([
    {
      divisi: "Keuangan",
      coa: "1501",
      namaBarang: "Laptop Dell",
      qty: 5,
      harga: 12000000,
      kategori: "Elektronik",
      tanggal: "2024-08-01",
    },
    {
      divisi: "Operasional",
      coa: "1502",
      namaBarang: "Meja Kantor",
      qty: 10,
      harga: 1500000,
      kategori: "Furniture",
      tanggal: "2024-07-15",
    },
  ]);

  const handleTambahAsset = () => {
    alert("Fungsi tambah asset di sini, bisa pakai modal input form");
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Daftar Asset</h1>
        <button
          onClick={handleTambahAsset}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          + Tambah Asset
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">DIVISI</th>
              <th className="border px-4 py-2 text-left">COA</th>
              <th className="border px-4 py-2 text-left">NAMA BARANG</th>
              <th className="border px-4 py-2 text-right">QTY</th>
              <th className="border px-4 py-2 text-right">HARGA PEROLEHAN</th>
              <th className="border px-4 py-2 text-left">KATEGORI</th>
              <th className="border px-4 py-2 text-left">TANGGAL PEROLEHAN</th>
            </tr>
          </thead>
          <tbody>
            {assetData.map((item, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{item.divisi}</td>
                <td className="border px-4 py-2">{item.coa}</td>
                <td className="border px-4 py-2">{item.namaBarang}</td>
                <td className="border px-4 py-2 text-right">{item.qty}</td>
                <td className="border px-4 py-2 text-right">
                  {item.harga.toLocaleString("id-ID")}
                </td>
                <td className="border px-4 py-2">{item.kategori}</td>
                <td className="border px-4 py-2">{item.tanggal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
