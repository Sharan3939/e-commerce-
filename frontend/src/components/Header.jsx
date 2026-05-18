import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, setUser } from '../redux/authSlice';
import { authService } from '../services/authService';
import {
  ShoppingCart,
  Menu,
  X,
  LogOut,
  LogIn,
  BarChart3,
  Search,
  Heart,
  Moon,
  Sun,
} from 'lucide-react';
import toast from 'react-hot-toast';

const quickCategories = [
  'Electronics',
  'Fashion',
  'Home',
  'Beauty',
  'Sports',
  'Grocery',
  'Toys',
];

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (token && !user) {
        try {
          const response = await authService.getMe();
          dispatch(setUser(response.data.user));
        } catch (error) {
          dispatch(logout());
        }
      }
    };

    fetchUser();
  }, [token, user, dispatch]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('search', searchTerm.trim());
    if (searchCategory && searchCategory !== 'All') params.set('category', searchCategory);
    navigate(`/?${params.toString()}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl shadow-sm dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container-custom py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-brand-500 dark:text-cyan-400">
              Nimbus
            </Link>
            <span className="hidden lg:inline-flex items-center gap-2 rounded-full bg-brand-100/80 px-3 py-1 text-sm font-semibold text-brand-700 shadow-sm dark:bg-slate-800/70 dark:text-cyan-200">
              Premium shopping driven by smart AI search
            </span>
          </div>

          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-2 shadow-sm transition dark:border-slate-700 dark:bg-slate-900">
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="rounded-full bg-transparent px-3 py-2 text-sm text-slate-700 outline-none dark:text-slate-200"
            >
              <option value="All">All</option>
              {quickCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <div className="flex flex-1 items-center gap-2">
              <Search className="h-5 w-5 text-slate-400 dark:text-slate-300" />
              <input
                type="text"
                placeholder="Search products, brands, styles"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>
            <button type="submit" className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600">
              Search
            </button>
          </form>

          <div className="flex items-center gap-3 justify-end">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="hidden rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/products" className="hidden rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-100">
              Shop
            </Link>
            <Link to="/" className="hidden rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              Wishlist
              <Heart className="ml-2 h-4 w-4" />
            </Link>
            <Link to="/cart" className="relative inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
              {items.length > 0 && (
                <span className="absolute -right-2 -top-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-red-500 px-2 text-xs font-semibold text-white">
                  {items.length}
                </span>
              )}
            </Link>
            {user ? (
              <div className="hidden items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:flex">
                <span>Hi, {user.name}</span>
                <button onClick={handleLogout} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-600 dark:text-slate-200 dark:hover:text-red-400">
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:flex">
                <Link to="/login" className="inline-flex items-center gap-2 text-slate-700 hover:text-brand-600 dark:text-slate-200">
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Link>
                <Link to="/register" className="rounded-full bg-brand-500 px-4 py-3 text-white hover:bg-brand-600">
                  Join Now
                </Link>
              </div>
            )}
            <button className="lg:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" onClick={() => setMobileMenuOpen((prev) => !prev)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-950">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
                <Search className="h-5 w-5 text-slate-400 dark:text-slate-300" />
                <input
                  type="text"
                  placeholder="Search products"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
              <div className="grid gap-3">
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="All">All</option>
                  {quickCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <button type="submit" className="w-full rounded-full bg-brand-500 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-600">
                  Search
                </button>
              </div>
            </form>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {quickCategories.slice(0, 6).map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate(`/?category=${encodeURIComponent(category)}`);
                  }}
                  className="rounded-full bg-slate-100 px-4 py-3 text-left text-sm text-slate-700 hover:bg-orange-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
