import React from 'react';

export default function Footer() {
  return (
    <footer className="text-center font-bold text-white/70 mt-12 pb-8">
      <p>© {new Date().getFullYear()} Shabeer Rehman. All rights reserved.</p>
    </footer>
  );
}
