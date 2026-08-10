import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="admin-content">

        <Navbar />

        <main className="admin-main">
          {children}
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;