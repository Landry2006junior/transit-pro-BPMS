import { useAuth } from '../context/AuthContext';
import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { logout, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="px-6 py-3 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">TransitPro BPMS</h1>
          <span className="text-blue-100 text-sm">Bus Parking Management System</span>
        </div>
        
        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-sm text-blue-100">Welcome, {user.UserName || user.Email || 'User'}</span>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition text-sm font-medium"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 hover:bg-blue-500 rounded-lg transition"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="sm:hidden bg-blue-700 border-t border-blue-500 px-6 py-3">
          <button
            onClick={() => {
              logout();
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 w-full px-4 py-2 text-left text-red-300 hover:text-red-100 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
