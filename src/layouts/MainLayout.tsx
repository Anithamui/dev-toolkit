import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-row grow">
        <Sidebar />
        <main className="bg-slate-50 grow p-6">
          <span>Welcome to DevToolkit</span>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
