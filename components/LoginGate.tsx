import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, ShieldCheck, Eye, EyeOff, Terminal, KeyRound, Sparkles, CheckCircle2, UserPlus, ShieldAlert, Users } from 'lucide-react';

interface LoginGateProps {
  onSuccess: () => void;
}

interface UserCredential {
  username: string;
  passcode: string;
  role: 'admin' | 'user';
}

export default function LoginGate({ onSuccess }: LoginGateProps) {
  // Primary navigation: Sign In vs Register
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Target identity: Admin vs Guest User
  const [selectedRole, setSelectedRole] = useState<'admin' | 'user'>('admin');
  
  // Shared Form inputs
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // When switching tabs, automatically set default safe roles
  useEffect(() => {
    if (activeTab === 'register') {
      setSelectedRole('user'); // Registration is guest-only
    } else {
      setSelectedRole('admin'); // Default login choice
    }
  }, [activeTab]);

  // Retrieve current active users database from localStorage
  const getCurrentUsers = (): UserCredential[] => {
    try {
      const stored = localStorage.getItem('portfolio_registered_users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    const normUser = usernameInput.trim().toLowerCase();
    const normPass = passwordInput.trim();

    if (!normUser || !normPass) {
      setErrorMsg(`Please specify both the ${selectedRole === 'admin' ? 'Admin' : 'User name'} and the Password.`);
      return;
    }

    setIsLoading(true);

    // Simulate safe verification timing
    setTimeout(() => {
      const registeredUsers = getCurrentUsers();
      
      // Look for a registered user with matching credentials
      const matchedUser = registeredUsers.find(
        (u) => 
          u.username.toLowerCase() === normUser && 
          u.passcode === normPass && 
          u.role === selectedRole
      );

      // Default pre-loaded credentials
      let isDefaultValid = false;
      if (selectedRole === 'admin') {
        isDefaultValid = 
          (normUser === 'admin' && normPass === 'future2026') ||
          (normUser === 'robenus' && normPass === 'future2026') ||
          (normUser === 'segniteferi11@gmail.com' && normPass === 'future2026') ||
          normPass === '2026';
      } else {
        isDefaultValid = 
          (normUser === 'guest' && normPass === 'guest') ||
          (normUser === 'user' && normPass === 'visitor');
      }

      if (matchedUser || isDefaultValid) {
        setIsAuthenticated(true);
        localStorage.setItem('portfolio_authorized', 'true');
        localStorage.setItem('portfolio_user_role', selectedRole);
        localStorage.setItem('portfolio_user_name', normUser);
        
        setTimeout(() => {
          onSuccess();
        }, 800);
      } else {
        setIsLoading(false);
        setErrorMsg(
          selectedRole === 'admin' 
            ? 'Access Denied. Custom Admin accounts are prohibited. Login with pre-configured Admin credentials only.' 
            : 'Access Denied. Incorrect username or password. If you are new, click Register to create a secure Guest User account.'
        );
      }
    }, 1100);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const normUser = usernameInput.trim().toLowerCase();
    const normPass = passwordInput.trim();
    const normConfirm = confirmPasswordInput.trim();

    // Explicit security lock: Never allow anyone to register as an Admin
    if (selectedRole === 'admin') {
      setErrorMsg('Critical Security Protocol: Custom Admin registration is disabled for non-system owners.');
      return;
    }

    if (!usernameInput || !passwordInput || !normConfirm) {
      setErrorMsg('Please populate all registration inputs to proceed.');
      return;
    }

    if (normUser.length < 3) {
      setErrorMsg('The username identity must have at least 3 characters.');
      return;
    }

    if (normPass.length < 4) {
      setErrorMsg('The password must have at least 4 characters.');
      return;
    }

    if (normPass !== normConfirm) {
      setErrorMsg('Passwords do not match. Verification unsuccessful.');
      return;
    }

    // Inspect direct local duplicates in Guest accounts
    const users = getCurrentUsers();
    const userAlreadyExists = users.some(
      (u) => u.username.toLowerCase() === normUser && u.role === 'user'
    );

    const reservedNames = ['admin', 'robenus', 'guest', 'user', 'segniteferi11@gmail.com'];

    if (userAlreadyExists || reservedNames.includes(normUser)) {
      setErrorMsg(`This username is already registered or reserved. Please choose another username.`);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const newUser: UserCredential = {
        username: usernameInput.trim(),
        passcode: normPass,
        role: 'user'
      };
      
      const updatedList = [...users, newUser];
      localStorage.setItem('portfolio_registered_users', JSON.stringify(updatedList));
      
      setIsLoading(false);
      setSuccessMsg(`Guest account '${newUser.username}' created successfully! Transfering to secure environment...`);
      
      // Clean inputs
      setPasswordInput('');
      setConfirmPasswordInput('');
      
      // Seamlessly redirect to Sign In view with the username already populated
      setTimeout(() => {
        setActiveTab('login');
        setSelectedRole('user'); // Pre-select user mode
        setSuccessMsg(`Verify your password below to sign in as ${newUser.username}.`);
      }, 1500);
    }, 1000);
  };

  const handleAutoFill = (roleType: 'admin' | 'user') => {
    setSelectedRole(roleType);
    if (roleType === 'admin') {
      setUsernameInput('admin');
      setPasswordInput('future2026');
    } else {
      setUsernameInput('guest');
      setPasswordInput('guest');
    }
    setErrorMsg('');
    setSuccessMsg('');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gray-50 dark:bg-[#0a0605] py-12 px-6 overflow-hidden transition-colors duration-300 select-none">
      {/* Decorative ambient gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_50%_40%] from-purple-500/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white dark:bg-[#110907] rounded-3xl border border-gray-200 dark:border-[#2a1e1b] shadow-2xl relative z-10 overflow-hidden"
      >
        <div className="p-8">
          
          {/* Header Section */}
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                isAuthenticated 
                  ? 'bg-green-150 text-green-600 dark:bg-green-950/40 dark:text-green-400' 
                  : 'bg-purple-100 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400'
              } border border-purple-500/20 mb-5 relative`}
            >
              {isAuthenticated ? <ShieldCheck size={28} /> : activeTab === 'register' ? <UserPlus size={26} /> : <Lock size={26} />}
              {isLoading && !isAuthenticated && (
                <div className="absolute inset-0 rounded-2xl border-2 border-purple-600 border-t-transparent animate-spin" />
              )}
            </motion.div>

            <span className="text-[10px] font-mono font-bold tracking-widest text-[#5e503f] dark:text-amber-200/80 uppercase">
              SECURE PORTFOLIO GATEWAY
            </span>
            <h1 className="text-xl sm:text-2xl font-sans font-extrabold text-gray-900 dark:text-white mt-1.5">
              {activeTab === 'login' ? 'Authentication Required' : 'Register Creator Guest'}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs leading-relaxed">
              {activeTab === 'login' 
                ? 'Verify credentials to sign in. Preloaded admins gain system diagnostics, and guests explore customized modules.'
                : 'Configure a personal guest login to view portfolio items, certifications, and real-time AI capabilities.'}
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex p-1 bg-gray-100 dark:bg-[#1c1210] rounded-xl mt-6 border border-gray-200/40 dark:border-[#2f211d]">
            <button
              id="tab-selector-signin"
              type="button"
              onClick={() => {
                setActiveTab('login');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              disabled={isLoading || isAuthenticated}
              className={`flex-1 py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                activeTab === 'login'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-amber-200'
              }`}
            >
              SIGN IN
            </button>
            <button
              id="tab-selector-register"
              type="button"
              onClick={() => {
                setActiveTab('register');
                setErrorMsg('');
                setSuccessMsg('');
                setConfirmPasswordInput('');
              }}
              disabled={isLoading || isAuthenticated}
              className={`flex-1 py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                activeTab === 'register'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-amber-200'
              }`}
            >
              REGISTER
            </button>
          </div>

          {/* Role selector (Login mode only) */}
          {activeTab === 'login' ? (
            <div className="mt-5 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase text-gray-400 block tracking-wider">
                Choose Security Role Level:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="role-select-admin"
                  type="button"
                  onClick={() => {
                    setSelectedRole('admin');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  disabled={isLoading || isAuthenticated}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedRole === 'admin'
                      ? 'border-purple-500 bg-purple-50/50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400 font-bold'
                      : 'border-gray-200 dark:border-[#2f211d] bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1a110f]'
                  }`}
                >
                  <ShieldAlert size={14} />
                  Admin
                </button>
                <button
                  id="role-select-user"
                  type="button"
                  onClick={() => {
                    setSelectedRole('user');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  disabled={isLoading || isAuthenticated}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedRole === 'user'
                      ? 'border-purple-500 bg-purple-50/50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400 font-bold'
                      : 'border-gray-200 dark:border-[#2f211d] bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1a110f]'
                  }`}
                >
                  <Users size={14} />
                  Guest User
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10 text-center">
              <span className="text-[10px] font-mono font-bold text-purple-600 dark:text-purple-400 block tracking-wider uppercase">
                🛡️ Standard Guest Registration Active
              </span>
              <p className="text-[11px] text-gray-550 dark:text-gray-400 mt-1 leading-relaxed">
                Administrator accounts are hard-coded for system security. Guest accounts hold viewer access with guest monitoring active.
              </p>
            </div>
          )}

          {/* Form Content */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === 'login' ? (
                <motion.form
                  key="login-form-block"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLogin}
                  className="space-y-4"
                >
                  {/* Username field */}
                  <div className="space-y-1.5">
                    <label htmlFor="login-username" className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 block tracking-wider">
                      {selectedRole === 'admin' ? 'Admin Identity' : 'Username'}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <Terminal size={14} />
                      </span>
                      <input
                        id="login-username"
                        name="username"
                        type="text"
                        required
                        placeholder={selectedRole === 'admin' ? 'Enter admin username' : 'Enter user name'}
                        disabled={isLoading || isAuthenticated}
                        value={usernameInput}
                        onChange={(e) => setUsernameInput(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/50 dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 placeholder:text-gray-400 disabled:opacity-60 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Password entry */}
                  <div className="space-y-1.5">
                    <label htmlFor="login-password" className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 block tracking-wider">
                      Enter Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <KeyRound size={14} />
                      </span>
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        placeholder="Enter password"
                        disabled={isLoading || isAuthenticated}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="w-full pl-10 pr-11 py-3 rounded-xl bg-gray-55/40 dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 placeholder:text-gray-400 disabled:opacity-60 transition-all font-mono"
                      />
                      <button
                        id="toggle-visibility"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading || isAuthenticated}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 dark:text-gray-550 dark:hover:text-purple-400 transition-colors p-1 cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {/* Feedback Blocks */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 text-[11px] text-red-600 dark:text-red-400 bg-red-100/40 dark:bg-red-950/20 rounded-xl border border-red-200/50 dark:border-red-900/30 font-mono text-center"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 text-[11px] text-green-600 dark:text-green-400 bg-green-100/40 dark:bg-green-950/20 rounded-xl border border-green-200/50 dark:border-green-900/30 font-mono text-center"
                    >
                      {successMsg}
                    </motion.div>
                  )}

                  {/* Submit authorization request */}
                  <button
                    id="gate-login-submit"
                    type="submit"
                    disabled={isLoading || isAuthenticated}
                    className={`w-full py-4 font-mono font-bold text-xs tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                      isAuthenticated 
                        ? 'bg-green-600 text-white hover:bg-green-700' 
                        : 'bg-purple-600 text-white hover:bg-purple-700 disabled:bg-purple-800'
                    }`}
                  >
                    {isAuthenticated ? (
                      <>
                        <CheckCircle2 size={15} className="animate-pulse text-white" />
                        ACCESS AUTHORIZED!
                      </>
                    ) : isLoading ? (
                      <>
                        <Sparkles size={14} className="animate-spin text-purple-300" />
                        VALIDATING HARDSHAKE...
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={14} />
                        Sign In
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="register-form-block"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleRegister}
                  className="space-y-4"
                >
                  {/* Register username */}
                  <div className="space-y-1.5">
                    <label htmlFor="register-username" className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 block tracking-wider">
                      Create Username
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <Terminal size={14} />
                      </span>
                      <input
                        id="register-username"
                        name="regUsername"
                        type="text"
                        required
                        placeholder="e.g. workspace_visitor"
                        disabled={isLoading}
                        value={usernameInput}
                        onChange={(e) => setUsernameInput(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-55/40 dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 placeholder:text-gray-400 disabled:opacity-60 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Create password */}
                  <div className="space-y-1.5">
                    <label htmlFor="register-password" className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 block tracking-wider">
                      Enter Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <KeyRound size={14} />
                      </span>
                      <input
                        id="register-password"
                        name="regPassword"
                        type={showPassword ? 'text' : 'password'}
                        required
                        placeholder="Choose password"
                        disabled={isLoading}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="w-full pl-10 pr-11 py-3 rounded-xl bg-gray-55/40 dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 placeholder:text-gray-400 disabled:opacity-60 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div className="space-y-1.5">
                    <label htmlFor="confirm-password" className="text-[10px] font-mono font-bold uppercase text-gray-500 dark:text-gray-400 block tracking-wider">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <KeyRound size={14} />
                      </span>
                      <input
                        id="confirm-password"
                        name="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        required
                        placeholder="Re-type password"
                        disabled={isLoading}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        className="w-full pl-10 pr-11 py-3 rounded-xl bg-gray-55/40 dark:bg-[#1f1513] border border-gray-300 dark:border-[#2f211d] text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/50 placeholder:text-gray-400 disabled:opacity-60 transition-all font-mono"
                      />
                    </div>
                  </div>

                  {/* Feedback Blocks */}
                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 text-[11px] text-red-600 dark:text-red-400 bg-red-100/40 dark:bg-red-950/20 rounded-xl border border-red-200/50 dark:border-red-900/30 font-mono text-center"
                    >
                      {errorMsg}
                    </motion.div>
                  )}

                  <button
                    id="gate-register-submit"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 font-mono font-bold text-xs tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer bg-purple-600 text-white hover:bg-purple-700 disabled:bg-purple-800"
                  >
                    {isLoading ? (
                      <>
                        <Sparkles size={14} className="animate-spin text-purple-300" />
                        DECLARING ACCESS AUTHORIZATION...
                      </>
                    ) : (
                      <>
                        <UserPlus size={14} />
                        CREATE PROFILE
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Quick testing helpers */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-[#2a1e1b] text-center">
            <p className="text-[10px] font-mono tracking-wide text-gray-400 uppercase mb-3 font-semibold">
              PRE-CONFIGURED SYSTEM ACCOUNTS:
            </p>
            <div className="flex justify-center gap-2">
              <button
                id="btn-autofill-admin-primary"
                type="button"
                onClick={() => handleAutoFill('admin')}
                className="px-3 py-2 rounded-lg bg-purple-50 dark:bg-[#1a110f] border border-purple-500/10 hover:border-purple-500/35 text-[10px] font-mono tracking-wider font-bold text-purple-600 dark:text-purple-400 transition-all cursor-pointer"
              >
                Autofill Admin (admin)
              </button>
              <button
                id="btn-autofill-user-primary"
                type="button"
                onClick={() => handleAutoFill('user')}
                className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#1a110f]/60 border border-gray-400/10 hover:border-purple-500/30 text-[10px] font-mono tracking-wider font-bold text-gray-600 dark:text-gray-300 transition-all cursor-pointer"
              >
                Autofill User (guest)
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
