'use client';

import React, { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash.debounce';
import { FONTS, PALETTES, LAYOUTS } from '@/lib/constants';
import { LayoutMode, Palette } from '@/lib/types';
import { Search, Loader2 } from 'lucide-react';

interface ControlPanelProps {
  companyName: string;
  setCompanyName: (val: string) => void;
  tagline: string;
  setTagline: (val: string) => void;
  fontFamily: string;
  setFontFamily: (val: string) => void;
  layoutMode: LayoutMode;
  setLayoutMode: (val: LayoutMode) => void;
  palette: Palette;
  setPalette: (val: Palette) => void;
  setIconSvg: (val: string | undefined) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  companyName, setCompanyName,
  tagline, setTagline,
  fontFamily, setFontFamily,
  layoutMode, setLayoutMode,
  palette, setPalette,
  setIconSvg
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [icons, setIcons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchIcons = async (query: string) => {
    if (!query) {
      setIcons([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://api.iconify.design/search?query=${query}&limit=16`);
      const data = await res.json();
      setIcons(data.icons || []);
    } catch (err) {
      console.error('Error fetching icons:', err);
    } finally {
      setLoading(false);
    }
  };

  const debouncedFetch = useCallback(debounce(fetchIcons, 400), []);

  useEffect(() => {
    debouncedFetch(searchTerm);
  }, [searchTerm, debouncedFetch]);

  const selectIcon = async (iconName: string) => {
    try {
      const res = await fetch(`https://api.iconify.design/${iconName}.svg`);
      const svg = await res.text();
      setIconSvg(svg);
    } catch (err) {
      console.error('Error fetching SVG:', err);
    }
  };

  return (
    <div className="p-6 space-y-8">
      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Brand Identity</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter company name"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter tagline"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Typography</h3>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Layout</h3>
        <div className="grid grid-cols-1 gap-2">
          {LAYOUTS.map(l => (
            <button
              key={l.value}
              onClick={() => setLayoutMode(l.value)}
              className={`text-left px-3 py-2 rounded text-sm border ${layoutMode === l.value ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Color Palette</h3>
        <div className="grid grid-cols-2 gap-2">
          {PALETTES.map(p => (
            <button
              key={p.name}
              onClick={() => setPalette(p)}
              className={`p-2 rounded border text-xs flex flex-col items-center gap-2 transition-all ${palette.name === p.name ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-700 hover:border-slate-600'}`}
            >
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded-full" style={{ background: p.primaryIcon }}></div>
                <div className="w-4 h-4 rounded-full" style={{ background: p.mainText }}></div>
                <div className="w-4 h-4 rounded-full border border-slate-700" style={{ background: p.canvasBackground }}></div>
              </div>
              <span className="truncate w-full text-center">{p.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 pb-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Symbol Discovery</h3>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="Search icons (e.g. pizza)"
          />
        </div>

        <div className="grid grid-cols-4 gap-2 min-h-[100px] items-center justify-center">
          {loading ? (
            <div className="col-span-4 flex justify-center py-4">
              <Loader2 className="animate-spin text-blue-500" size={24} />
            </div>
          ) : icons.length > 0 ? (
            icons.map(icon => (
              <button
                key={icon}
                onClick={() => selectIcon(icon)}
                className="aspect-square bg-slate-800 rounded border border-slate-700 hover:border-blue-500 flex items-center justify-center p-2 group transition-colors"
              >
                <img
                  src={`https://api.iconify.design/${icon}.svg`}
                  alt={icon}
                  className="w-full h-full invert opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all"
                />
              </button>
            ))
          ) : (
            searchTerm && !loading && <div className="col-span-4 text-center text-xs text-slate-500">No icons found</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ControlPanel;
