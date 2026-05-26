import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Bus, ParkingSquare, ClipboardList, CreditCard, FileText, LogOut } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/owners', label: 'Owners', icon: Users },
  { to: '/buses', label: 'Buses', icon: Bus },
  { to: '/spaces', label: 'Parking Spaces', icon: ParkingSquare },
  { to: '/parking-records', label: 'Parking Records', icon: ClipboardList },
  { to: '/payments', label: 'Payments', icon: CreditCard },
  { to: '/reports', label: 'Reports', icon: FileText },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col fixed left-0 top-16 h-[calc(100vh-64px)] overflow-y-auto">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-bold">TransitPro BPMS</h2>
        <p className="text-xs text-gray-400">Bus Parking Management</p>
      </div>
      <nav className="flex-1 p-2 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'}`}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-2 border-t border-gray-700">
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-gray-800 transition w-full">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
