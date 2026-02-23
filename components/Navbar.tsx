'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-2xl border-b border-border-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center font-orbitron font-bold text-sm">
              BA
            </div>
            <span className="font-orbitron font-bold text-accent-primary hidden sm:inline">BATTLE ARENA</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-8 list-none">
            <li>
              <Link href="/" className="text-text-secondary hover:text-accent-primary transition-colors font-medium text-sm">
                Home
              </Link>
            </li>
            <li>
              <Link href="/tournaments" className="text-text-secondary hover:text-accent-primary transition-colors font-medium text-sm">
                Tournaments
              </Link>
            </li>
            <li>
              <Link href="/teams" className="text-text-secondary hover:text-accent-primary transition-colors font-medium text-sm">
                Teams
              </Link>
            </li>
            <li>
              <Link href="/find-players" className="text-text-secondary hover:text-accent-primary transition-colors font-medium text-sm">
                Find Players
              </Link>
            </li>
            <li>
              <Link href="/leaderboard" className="text-text-secondary hover:text-accent-primary transition-colors font-medium text-sm">
                Leaderboard
              </Link>
            </li>
          </ul>

          {/* Auth Buttons */}
          <div className="hidden md:flex gap-4">
            <button className="px-6 py-2 rounded-lg font-semibold border border-border-color text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all text-sm">
              Login
            </button>
            <button className="px-6 py-2 rounded-lg font-semibold bg-accent-primary text-white hover:bg-accent-primary/80 transition-all text-sm">
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-primary text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border-color">
            <ul className="flex flex-col gap-3 py-4 list-none">
              <li>
                <Link href="/" className="text-text-secondary hover:text-accent-primary transition-colors block py-2">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tournaments" className="text-text-secondary hover:text-accent-primary transition-colors block py-2">
                  Tournaments
                </Link>
              </li>
              <li>
                <Link href="/teams" className="text-text-secondary hover:text-accent-primary transition-colors block py-2">
                  Teams
                </Link>
              </li>
              <li>
                <Link href="/find-players" className="text-text-secondary hover:text-accent-primary transition-colors block py-2">
                  Find Players
                </Link>
              </li>
              <li>
                <Link href="/leaderboard" className="text-text-secondary hover:text-accent-primary transition-colors block py-2">
                  Leaderboard
                </Link>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <button className="flex-1 px-4 py-2 rounded-lg font-semibold border border-border-color text-text-primary">
                Login
              </button>
              <button className="flex-1 px-4 py-2 rounded-lg font-semibold bg-accent-primary text-white">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
