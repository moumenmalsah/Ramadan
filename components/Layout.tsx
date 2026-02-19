import React from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-ramadan-dark text-gray-100 overflow-x-hidden font-sans">
      {/* Top Decoration */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-ramadan-deep via-ramadan-gold to-ramadan-deep z-50"></div>

      <header className="sticky top-0 z-40 bg-ramadan-dark/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-center px-6">
          <h1 className="font-serif text-2xl font-bold text-ramadan-gold">
            رفيق رمضان
          </h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 mb-10">
        {children}
      </main>

      <footer className="py-6 text-center text-xs text-gray-500">
        <p>رمضان كريم</p>
      </footer>
    </div>
  );
};

export default Layout;