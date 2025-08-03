import Link from "next/link";
import { LayoutDashboard, Users, Settings } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white fixed top-0 left-0 hidden md:block">
      <div className="p-6 text-2xl font-bold text-blue-400">MyDashboard</div>
      <nav className="flex flex-col space-y-4 p-4">
        <Link href="/" className="flex items-center gap-2 hover:text-blue-400">
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link href="/users" className="flex items-center gap-2 hover:text-blue-400">
          <Users size={18} /> Users
        </Link>
        <Link href="/settings" className="flex items-center gap-2 hover:text-blue-400">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
