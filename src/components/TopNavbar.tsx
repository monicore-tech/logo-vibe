'use client';

import React from 'react';
import { Download, FileJson } from 'lucide-react';

interface TopNavbarProps {
  onExportPNG: () => void;
  onExportSVG: () => void;
}

const TopNavbar: React.FC<TopNavbarProps> = ({ onExportPNG, onExportSVG }) => {
  return (
    <nav className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">
          V
        </div>
        <span className="font-bold text-xl tracking-tight">VectorForge</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onExportPNG}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-medium rounded-md transition-colors"
        >
          <Download size={16} />
          Export Raster (PNG)
        </button>
        <button
          onClick={onExportSVG}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-sm font-medium rounded-md transition-colors"
        >
          <FileJson size={16} />
          Download Vector (SVG)
        </button>
      </div>
    </nav>
  );
};

export default TopNavbar;
