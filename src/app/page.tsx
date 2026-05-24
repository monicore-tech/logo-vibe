'use client';

import { useState } from 'react';
import { PALETTES, FONTS } from '@/lib/constants';
import { LayoutMode, Palette } from '@/lib/types';
import TopNavbar from '@/components/TopNavbar';
import ControlPanel from '@/components/ControlPanel';
import CanvasWorkspace from '@/components/CanvasWorkspace';

export default function Home() {
  const [companyName, setCompanyName] = useState('VectorForge');
  const [tagline, setTagline] = useState('DESIGN SIMPLIFIED');
  const [fontFamily, setFontFamily] = useState(FONTS[0]);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('stacked');
  const [palette, setPalette] = useState<Palette>(PALETTES[0]);
  const [iconSvg, setIconSvg] = useState<string | undefined>();

  return (
    <main className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col">
      <TopNavbar
        onExportPNG={() => window.dispatchEvent(new CustomEvent('export-png'))}
        onExportSVG={() => window.dispatchEvent(new CustomEvent('export-svg'))}
      />

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r border-slate-800 overflow-y-auto">
          <ControlPanel
            companyName={companyName}
            setCompanyName={setCompanyName}
            tagline={tagline}
            setTagline={setTagline}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
            layoutMode={layoutMode}
            setLayoutMode={setLayoutMode}
            palette={palette}
            setPalette={setPalette}
            setIconSvg={setIconSvg}
          />
        </aside>

        <section className="flex-1 bg-slate-900 flex items-center justify-center p-8 overflow-auto">
          <CanvasWorkspace
            companyName={companyName}
            tagline={tagline}
            fontFamily={fontFamily}
            layoutMode={layoutMode}
            palette={palette}
            iconSvg={iconSvg}
          />
        </section>
      </div>
    </main>
  );
}
