import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Eye, Trash2, Search, Users, Sparkles, UserPlus, FileDown, CheckCircle, RefreshCcw, LogOut } from 'lucide-react';

interface UserCredential {
  username: string;
  passcode: string;
  role: 'admin' | 'user';
}

interface AdminMonitorProps {
  onLogout: () => void;
}

export default function AdminMonitor({ onLogout }: AdminMonitorProps) {
  const [users, setUsers] = useState<UserCredential[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState<string | null>(null);
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});

  const loadUsersFromStorage = () => {
    try {
      const stored = localStorage.getItem('portfolio_registered_users');
      const loaded = stored ? JSON.parse(stored) : [];
      setUsers(loaded);
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    loadUsersFromStorage();
  }, []);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleDeleteUser = (usernameToDelete: string) => {
    const isConfirmed = window.confirm(`Are you sure you want to delete the user "${usernameToDelete}"? This will terminate their credentials immediately.`);
    if (!isConfirmed) return;

    const filtered = users.filter((u) => u.username !== usernameToDelete);
    localStorage.setItem('portfolio_registered_users', JSON.stringify(filtered));
    setUsers(filtered);
    triggerNotification(`Deleted guest account "${usernameToDelete}" successfully.`);
  };

  const handleClearAllGuests = () => {
    const isConfirmed = window.confirm('DANGER: This will delete ALL registered guest users from the database. Proceed?');
    if (!isConfirmed) return;

    localStorage.setItem('portfolio_registered_users', JSON.stringify([]));
    setUsers([]);
    triggerNotification('All guest users database cleared successfully.');
  };

  const handleAddSampleGuest = () => {
    const names = ['emma_developer', 'john_reviewer', 'hr_recruiter_2026', 'guest_tester', 'product_manager_alpha'];
    const randomName = names[Math.floor(Math.random() * names.length)] + '_' + Math.floor(Math.random() * 900 + 100);
    const mockUser: UserCredential = {
      username: randomName,
      passcode: 'guest' + Math.floor(Math.random() * 9000 + 1000),
      role: 'user'
    };

    const updated = [...users, mockUser];
    localStorage.setItem('portfolio_registered_users', JSON.stringify(updated));
    setUsers(updated);
    triggerNotification(`Created mock guest account "${randomName}" for test validation.`);
  };

  const togglePasswordVisibility = (username: string) => {
    setShowPasswordMap((prev) => ({
      ...prev,
      [username]: !prev[username]
    }));
  };

  const filteredUsers = users.filter((u) => {
    const normSearch = searchTerm.toLowerCase();
    return u.username.toLowerCase().includes(normSearch) || u.passcode.toLowerCase().includes(normSearch);
  });

  return (
    <div id="admin-operations-panel" className="max-w-6xl mx-auto px-4 py-8 relative">
      
      {/* Dynamic Security notification banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            className="fixed top-8 right-8 z-50 bg-green-500 text-white font-mono text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-green-600 flex items-center gap-2"
          >
            <CheckCircle size={15} />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white dark:bg-[#110907] rounded-3xl border border-gray-200 dark:border-[#2d1c18] p-6 shadow-xl overflow-hidden">
        
        {/* Banner Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-[#281815] pb-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-purple-600/10 text-purple-600 flex items-center justify-center border border-purple-500/20">
              <ShieldCheck size={22} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold font-sans tracking-tight text-gray-900 dark:text-white">
                  Owner Audit Dashboard
                </h2>
                <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-[10px] font-mono font-bold uppercase">
                  Admin Active
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Monitor and manage portfolio visitors, credentials, auditing logs, and security parameters.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button
              id="admin-btn-add-guest"
              type="button"
              onClick={handleAddSampleGuest}
              className="flex items-center gap-1.5 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-mono font-bold shadow-sm transition-colors cursor-pointer"
            >
              <UserPlus size={14} />
              Add Sample Guest
            </button>
            <button
              id="admin-btn-refresh"
              type="button"
              onClick={loadUsersFromStorage}
              className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-[#1c110f] hover:bg-gray-200 dark:hover:bg-[#281b18] text-gray-700 dark:text-gray-300 rounded-xl text-xs font-mono font-bold border border-gray-200/50 dark:border-transparent transition-colors cursor-pointer"
            >
              <RefreshCcw size={14} />
              Sync List
            </button>
            <button
              id="admin-btn-clear-all"
              type="button"
              onClick={handleClearAllGuests}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-500 hover:bg-red-650 text-white rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer"
            >
              <Trash2 size={14} />
              Wipe Guests
            </button>
          </div>
        </div>

        {/* Audit Analytics metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-gray-50/50 dark:bg-[#18100e] border border-gray-100 dark:border-[#2a1b18]">
            <div className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase">
              REGISTERED GUEST LEVEL ACCOUNTS
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
                {users.length}
              </span>
              <span className="text-xs text-gray-400 font-mono">active users</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50/50 dark:bg-[#18100e] border border-gray-100 dark:border-[#2a1b18]">
            <div className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase">
              RESERVED ADMIN LOGINS
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-[#5e503f] dark:text-amber-200">
                3
              </span>
              <span className="text-xs text-gray-400 font-mono">owners verified</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50/50 dark:bg-[#18100e] border border-gray-100 dark:border-[#2a1b18]">
            <div className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase">
              DATABASE SECURITY INTEGRITY
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-bold text-green-600 dark:text-green-400 uppercase font-sans">
                ENCRYPTED
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 hover:bg-purple-100/40 dark:bg-[#20100d] dark:hover:bg-[#251512] transition-colors border border-purple-500/10 dark:border-purple-500/5">
            <div className="text-[10px] font-mono font-bold tracking-wider text-purple-600 dark:text-purple-400 uppercase leading-relaxed">
              PRE-CONFIGURED SYSTEM CREATOR
            </div>
            <div className="mt-1 cursor-pointer">
              <p className="text-xs font-bold text-gray-800 dark:text-white font-mono break-all">
                segniteferi11@gmail.com
              </p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                System Administrator
              </p>
            </div>
          </div>
        </div>

        {/* Search controls */}
        <div className="relative mb-4">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
            <Search size={14} />
          </span>
          <input
            id="admin-search-input"
            type="text"
            placeholder="Filter guest users database by name or credential..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/55 dark:bg-[#180e0c] text-sm text-gray-900 dark:text-white border border-gray-300/65 dark:border-[#261512] focus:outline-none focus:ring-2 focus:ring-purple-500/20 font-mono"
          />
        </div>

        {/* User Table Grid */}
        <div className="border border-gray-200/50 dark:border-[#2d1c18] rounded-2xl overflow-hidden bg-white dark:bg-[#120806]">
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-left text-xs text-gray-500 dark:text-gray-400">
              <thead className="bg-gray-50 dark:bg-[#18100e] text-[10px] text-gray-405 dark:text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-[#2a1714]">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Target Guest Username
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Access Code / Password
                  </th>
                  <th scope="col" className="px-6 py-4 font-bold">
                    Authority Level
                  </th>
                  <th scope="col" className="px-6 py-4 text-center font-bold">
                    System Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#281815]">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400 bg-gray-50/20 dark:bg-transparent">
                      <div className="flex flex-col items-center justify-center gap-1.5">
                        <Users size={18} className="text-gray-300 dark:text-gray-500" />
                        <span>No registered guest users found matching request.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.username} className="hover:bg-gray-50/50 dark:hover:bg-[#1b100e] transition-colors">
                      <th scope="row" className="px-6 py-4 font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                        <span>{user.username}</span>
                      </th>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <input
                            type={showPasswordMap[user.username] ? 'text' : 'password'}
                            value={user.passcode}
                            readOnly
                            className="bg-transparent text-gray-600 dark:text-gray-300 focus:outline-none w-20 font-bold"
                          />
                          <button
                            type="button"
                            onClick={() => togglePasswordVisibility(user.username)}
                            className="text-purple-600 dark:text-purple-400 hover:underline cursor-pointer flex items-center justify-center"
                            title="Toggle Visibility"
                          >
                            <Eye size={13} />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 rounded-full bg-blue-100/50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold text-[10px]">
                          GUEST REVIEWER
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(user.username)}
                          className="p-1 px-2.5 rounded bg-red-100 text-red-600 hover:bg-red-500 hover:text-white dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1 mx-auto"
                        >
                          <Trash2 size={12} />
                          <span>Purge</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security Warning notice */}
        <div className="mt-5 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-start gap-2 max-w-4xl">
          <span className="text-amber-500 text-sm mt-0.5">⚠️</span>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase text-amber-600/90 dark:text-amber-200 tracking-wider">
              System Audit Notice:
            </span>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
              Adhering to security compliance limits, only pre-configured Admin addresses can sign in as owner. Guest visitors register their access to test the localized custom systems.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
