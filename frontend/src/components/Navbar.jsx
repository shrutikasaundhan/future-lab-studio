import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Music,
  LayoutGrid,
  PlayCircle,
  Menu,
  X,
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import { FutureLabLogo } from './BrandAssets';
import { MUSIC_DISTRIBUTION_DROPDOWN } from '../data/siteData';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  const renderDropdownIcon = (icon) => {
    switch (icon) {
      case 'music':
        return <Music className="w-4 h-4 text-white/85" />;
      case 'dashboard':
        return <LayoutGrid className="w-4 h-4 text-white/85" />;
      case 'play':
        return <PlayCircle className="w-4 h-4 text-white/85" />;
      default:
        return <Music className="w-4 h-4 text-white/85" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070709]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0 focus:outline-none">
          <FutureLabLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-white/90">
          <Link
            to="/"
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('/') ? 'text-white font-semibold' : 'text-white/80'
            }`}
          >
            Home
            {isActive('/') && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ee1f71]" />
            )}
          </Link>

          <Link
            to="/services"
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('/services') ? 'text-white font-semibold' : 'text-white/80'
            }`}
          >
            Services
            {isActive('/services') && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ee1f71]" />
            )}
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className={`relative py-2 inline-flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer ${
                isActive('/music-distribution') ? 'text-white font-semibold' : 'text-white/80'
              }`}
            >
              <span>Music Distribution</span>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full bg-gradient-to-r from-[#ff2e83] to-[#d9115f] text-white leading-none shadow-sm">
                NEW
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#ee1f71]' : 'text-white/70'
                }`}
              />
              {isActive('/music-distribution') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ee1f71]" />
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-[285px] animate-fls-dropdown">
                <div className="rounded-xl bg-[#161015]/95 backdrop-blur-xl border border-[#ee1f71]/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-2 overflow-hidden">
                  {MUSIC_DISTRIBUTION_DROPDOWN.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-start gap-3.5 px-3.5 py-3 rounded-lg hover:bg-white/10 transition-colors group"
                    >
                      <div className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#ee1f71]/60 group-hover:bg-[#ee1f71]/15 transition-colors shrink-0">
                        {renderDropdownIcon(item.icon)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[13.5px] font-semibold text-white group-hover:text-[#ff579a] transition-colors">
                          {item.title}
                        </span>
                        <span className="text-[11.5px] text-white/60 leading-snug">
                          {item.subtitle}
                        </span>
                      </div>
                    </Link>
                  ))}
                  {!user && (
                    <div className="mt-1 pt-1.5 border-t border-white/10 flex items-center justify-between px-3.5 py-2 text-xs">
                      <Link
                        to="/signin"
                        className="font-semibold text-white/85 hover:text-[#ff579a] transition-colors"
                      >
                        Artist Sign In
                      </Link>
                      <Link
                        to="/signup"
                        className="font-semibold text-[#ff579a] hover:underline"
                      >
                        Sign Up →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('/about') ? 'text-white font-semibold' : 'text-white/80'
            }`}
          >
            About Us
            {isActive('/about') && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ee1f71]" />
            )}
          </Link>

          <Link
            to="/clients"
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('/clients') ? 'text-white font-semibold' : 'text-white/80'
            }`}
          >
            Our Clients
            {isActive('/clients') && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#ee1f71]" />
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {user ? (
            <>
              <Link
                to="/music-distribution/dashboard"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold bg-white/10 text-white border border-white/15 hover:border-[#ee1f71]/60 transition-colors"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#ff579a]" />
                <span className="max-w-[110px] truncate">{user.fullName}</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold border border-white/25 text-white/85 hover:text-white hover:border-white/60 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-[13.5px] font-semibold border transition-colors ${
                  isActive('/signin')
                    ? 'border-[#ee1f71] text-[#ff579a] bg-[#ee1f71]/10'
                    : 'border-white/25 text-white/90 hover:border-white/60 hover:text-white'
                }`}
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-white fls-gradient-btn"
              >
                <span>Sign Up</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0c0a0d] border-t border-white/10 px-4 py-4 space-y-2">
          <Link to="/" className="block px-3 py-2.5 rounded-lg text-white/90 hover:bg-white/10 font-medium">
            Home
          </Link>
          <Link to="/services" className="block px-3 py-2.5 rounded-lg text-white/90 hover:bg-white/10 font-medium">
            Services
          </Link>
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 text-white/95 font-semibold text-sm mb-2">
              <span>Music Distribution</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#ee1f71] text-white">
                NEW
              </span>
            </div>
            <div className="pl-3 space-y-1 border-l border-[#ee1f71]/40">
              {MUSIC_DISTRIBUTION_DROPDOWN.map((item) => (
                <Link key={item.to} to={item.to} className="block py-1.5 text-sm text-white/75 hover:text-white">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/about" className="block px-3 py-2.5 rounded-lg text-white/90 hover:bg-white/10 font-medium">
            About Us
          </Link>
          <Link to="/clients" className="block px-3 py-2.5 rounded-lg text-white/90 hover:bg-white/10 font-medium">
            Our Clients
          </Link>

          {user ? (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/music-distribution/dashboard"
                className="text-center px-3 py-2.5 rounded-full text-sm font-semibold text-white bg-white/10 border border-white/15 truncate"
              >
                {user.fullName}
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-center px-3 py-2.5 rounded-full text-sm font-semibold text-[#ff579a] border border-[#ee1f71]/40 hover:bg-[#ee1f71]/10 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/signin"
                className="text-center px-3 py-2.5 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Sign Up</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
