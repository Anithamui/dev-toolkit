import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-row grow">
        <Sidebar />
        <main className="bg-slate-50 grow p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
