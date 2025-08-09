import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/User";
import Akun from "./pages/Akun";
import Asset from "./pages/Asset";
import Control from "./pages/Control";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Dashboard />} /> {/* default / */}
          <Route path="users" element={<Users />} />
          <Route path="akun" element={<Akun />} />
          <Route path="asset" element={<Asset />} />
          <Route path="control" element={<Control />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
