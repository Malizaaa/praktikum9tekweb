'use client'; 

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const getLinkStyle = (path) => {
    const isActive = pathname === path;
    const baseStyle = "px-10 py-4 rounded-full font-black text-lg transition-all shadow-xl border-2";
    
    return isActive 
      ? `${baseStyle} bg-blue-600 text-white border-blue-700 scale-110 shadow-blue-200` 
      : `${baseStyle} bg-white text-gray-800 border-gray-200 hover:bg-gray-100 hover:scale-105`;
  };

  return (
    <html lang="id">
      <body className="bg-slate-100 min-h-screen">
        
        <header className="flex justify-center mt-40 mb-20">
          <nav className="flex items-center gap-10">
            <Link href="/" className={getLinkStyle('/')}>HOME</Link>
            <Link href="/blog" className={getLinkStyle('/blog')}>BLOG</Link>
            <Link href="/about" className={getLinkStyle('/about')}>ABOUT</Link>
          </nav>
        </header>

        <main className="container mx-auto max-w-5xl px-4">
          <div className="bg-white p-12 rounded-[3rem] shadow-2xl">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}