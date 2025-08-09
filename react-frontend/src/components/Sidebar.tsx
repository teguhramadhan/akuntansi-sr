import { Link } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  ArchiveBoxIcon,
  Cog6ToothIcon,
  ClipboardDocumentListIcon,
  BookOpenIcon,
  Squares2X2Icon,
  ChartPieIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  BanknotesIcon,
  ArrowPathIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

interface SidebarProps {
  isOpen: boolean;
}

const title = "Admin Panel";

export default function Sidebar({ isOpen }: SidebarProps) {
  const navLinks = [
    { label: "Dashboard", path: "/", icon: HomeIcon },
    { label: "Akun", path: "/akun", icon: UserIcon },
    { label: "Asset", path: "/asset", icon: ArchiveBoxIcon },
    { label: "Control", path: "/control", icon: Cog6ToothIcon },
    { label: "Kartu HPP", path: "/kartu-hpp", icon: ClipboardDocumentListIcon },
    { label: "Jurnal Umum", path: "/jurnal-umum", icon: BookOpenIcon },
    { label: "Buku Besar", path: "/buku-besar", icon: Squares2X2Icon },
    { label: "Neraca Lajur", path: "/neraca-lajur", icon: ChartPieIcon },
    { label: "Neraca Banding", path: "/neraca-banding", icon: ChartBarIcon },
    { label: "Laba Rugi", path: "/laba-rugi", icon: DocumentChartBarIcon },
    { label: "Neraca", path: "/neraca", icon: BanknotesIcon },
    { label: "Perubahan Modal", path: "/perubahan-modal", icon: ArrowPathIcon },
    { label: "Arus Kas", path: "/arus-kas", icon: CurrencyDollarIcon },
  ];

  return (
    <div
      className={`bg-gray-900 text-white h-screen overflow-y-auto scrollbar-hide transition-all duration-300 ${
        isOpen ? "w-72" : "w-20"
      }`}
    >
      <h2
        className={`text-xl font-bold py-6 px-8 flex items-center uppercase transition-all duration-300 ${
          isOpen ? "justify-start" : "justify-center"
        }`}
      >
        {isOpen
          ? title
          : title
              .split(" ")
              .map((word) => word[0])
              .join("")
              .toUpperCase()}
      </h2>

      <nav className="space-y-4 mt-6">
        {navLinks.map(({ label, path, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className="group relative flex items-center gap-3 px-6 py-3 rounded hover:bg-gray-700 transition-colors"
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span>{label}</span>}

            {/* Tooltip muncul kalau sidebar tertutup */}
            {!isOpen && (
              <span className="absolute left-full ml-2 px-2 py-1 text-sm bg-gray-800 text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
                {label}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}
