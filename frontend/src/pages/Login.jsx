import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ UserName: '', Email: '', Password: '', ConfirmPassword: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const toggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
    setErrors({});
    setServerError('');
  };

  const validate = () => {
    const errs = {};
    const { UserName, Email, Password, ConfirmPassword } = form;
    if (!Email.trim()) errs.Email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) errs.Email = 'Invalid email format';
    if (!Password) errs.Password = 'Password is required';
    else if (Password.length < 6) errs.Password = 'Password must be at least 6 characters';
    if (mode === 'register') {
      if (!UserName.trim()) errs.UserName = 'Username is required';
      if (Password !== ConfirmPassword) errs.ConfirmPassword = 'Passwords do not match';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(form.Email, form.Password);
      } else {
        await register(form.UserName, form.Email, form.Password);
        setMode('login');
        setForm({ UserName: '', Email: '', Password: '', ConfirmPassword: '' });
        setServerError('Registration successful! You can now log in.');
        return;
      }
      navigate('/');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
      errors[field] ? 'border-red-400 focus:ring-red-400' : 'border-gray-300 focus:ring-blue-500'
    }`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-100 rounded-full">
            {mode === 'login' ? <LogIn size={28} className="text-blue-600" /> : <UserPlus size={28} className="text-blue-600" />}
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-1">TransitPro Rwanda</h1>
        <p className="text-gray-500 text-center mb-6 text-sm">Bus Parking Management System</p>

        {serverError && (
          <p className={`text-sm mb-4 text-center p-2 rounded ${serverError.includes('successful') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
            {serverError}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={form.UserName} onChange={set('UserName')} placeholder="Enter your username"
                  className={inputClass('UserName')} />
              </div>
              {errors.UserName && <p className="text-red-500 text-xs mt-1">{errors.UserName}</p>}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" value={form.Email} onChange={set('Email')} placeholder="Enter your email"
                className={inputClass('Email')} />
            </div>
            {errors.Email && <p className="text-red-500 text-xs mt-1">{errors.Email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type={showPwd ? 'text' : 'password'} value={form.Password} onChange={set('Password')}
                placeholder="Enter your password" className={inputClass('Password')} />
              <button type="button" onClick={() => setShowPwd((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.Password && <p className="text-red-500 text-xs mt-1">{errors.Password}</p>}
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPwd ? 'text' : 'password'} value={form.ConfirmPassword} onChange={set('ConfirmPassword')}
                  placeholder="Confirm your password" className={inputClass('ConfirmPassword')} />
              </div>
              {errors.ConfirmPassword && <p className="text-red-500 text-xs mt-1">{errors.ConfirmPassword}</p>}
            </div>
          )}

          <button type="submit" disabled={submitting}
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2">
            {submitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : mode === 'login' ? (
              <><LogIn size={18} /> Sign In</>
            ) : (
              <><UserPlus size={18} /> Create Account</>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          {mode === 'login' ? (
            <p>Don&apos;t have an account?{' '}
              <button onClick={toggleMode} className="text-blue-600 hover:underline font-medium">Register here</button>
            </p>
          ) : (
            <p>Already have an account?{' '}
              <button onClick={toggleMode} className="text-blue-600 hover:underline font-medium">Sign in</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
