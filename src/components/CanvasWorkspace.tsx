'use client';

import React, { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import { Palette, LayoutMode } from '@/lib/types';

interface CanvasWorkspaceProps {
  companyName: string;
  tagline: string;
  fontFamily: string;
  layoutMode: LayoutMode;
  palette: Palette;
  iconSvg?: string;
}

const CanvasWorkspace: React.FC<CanvasWorkspaceProps> = ({
  companyName,
  tagline,
  fontFamily,
  layoutMode,
  palette,
  iconSvg,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvas = useRef<fabric.Canvas | null>(null);

  useEffect(() => {
    if (canvasRef.current && !fabricCanvas.current) {
      fabricCanvas.current = new fabric.Canvas(canvasRef.current, {
        width: 600,
        height: 600,
        backgroundColor: palette.canvasBackground,
        selection: false,
      });
    }

    const handleExportPNG = () => {
      if (!fabricCanvas.current) return;
      const originalBg = fabricCanvas.current.backgroundColor;
      fabricCanvas.current.set({ backgroundColor: 'rgba(0,0,0,0)' });
      fabricCanvas.current.renderAll();

      const dataURL = fabricCanvas.current.toDataURL({
        format: 'png',
        multiplier: 2,
      });

      const link = document.createElement('a');
      link.download = `logo-${Date.now()}.png`;
      link.href = dataURL;
      link.click();

      fabricCanvas.current.set({ backgroundColor: originalBg });
      fabricCanvas.current.renderAll();
    };

    const handleExportSVG = () => {
      if (!fabricCanvas.current) return;
      const svg = fabricCanvas.current.toSVG();
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `logo-${Date.now()}.svg`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    };

    window.addEventListener('export-png', handleExportPNG);
    window.addEventListener('export-svg', handleExportSVG);

    return () => {
      window.removeEventListener('export-png', handleExportPNG);
      window.removeEventListener('export-svg', handleExportSVG);
      if (fabricCanvas.current) {
        fabricCanvas.current.dispose();
        fabricCanvas.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!fabricCanvas.current) return;
    let isCancelled = false;

    const renderLogo = async () => {
      const canvas = fabricCanvas.current!;

      // Load Google Font
      if (fontFamily) {
        const linkId = `font-${fontFamily.replace(/ /g, '-')}`;
        if (!document.getElementById(linkId)) {
          const link = document.createElement('link');
          link.id = linkId;
          link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, '+')}:wght@400;700&display=swap`;
          link.rel = 'stylesheet';
          document.head.appendChild(link);
        }
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      if (isCancelled) return;

      let iconGroup: fabric.Group | fabric.Object | null = null;
      if (iconSvg && layoutMode !== 'text-only') {
        const { objects } = await fabric.loadSVGFromString(iconSvg);
        if (isCancelled) return;

        const filteredObjects = objects.filter((obj): obj is fabric.FabricObject => obj !== null);
        iconGroup = fabric.util.groupSVGElements(filteredObjects);
        iconGroup.set({
          fill: palette.primaryIcon,
        });
        // Recursively set fill for all paths in the SVG
        const setFill = (obj: any) => {
          if (obj.getObjects) {
            obj.getObjects().forEach(setFill);
          } else if (obj._objects) {
            obj._objects.forEach(setFill);
          } else {
            obj.set({ fill: palette.primaryIcon });
          }
        };
        setFill(iconGroup);
      }

      if (isCancelled) return;

      canvas.clear();
      canvas.set({ backgroundColor: palette.canvasBackground });

      const mainText = new fabric.Text(companyName, {
        fontFamily: fontFamily,
        fontSize: 48,
        fontWeight: 'bold',
        fill: palette.mainText,
        originX: 'center',
      });

      const taglineText = new fabric.Text(tagline.toUpperCase(), {
        fontFamily: fontFamily,
        fontSize: 14,
        charSpacing: 200,
        fill: palette.tagline,
        originX: 'center',
      });

      if (layoutMode === 'stacked') {
        let currentY = 150;
        if (iconGroup) {
          iconGroup.scaleToWidth(120);
          iconGroup.set({ left: 300, top: currentY, originX: 'center' });
          canvas.add(iconGroup);
          currentY += (iconGroup.getScaledHeight() + 30);
        }
        mainText.set({ left: 300, top: currentY });
        canvas.add(mainText);
        currentY += (mainText.height! + 10);
        taglineText.set({ left: 300, top: currentY });
        canvas.add(taglineText);
      } else if (layoutMode === 'horizontal') {
        if (iconGroup) {
          iconGroup.scaleToWidth(100);
          const totalWidth = iconGroup.getScaledWidth() + 30 + Math.max(mainText.width!, taglineText.width!);
          const startX = (600 - totalWidth) / 2 + iconGroup.getScaledWidth() / 2;

          iconGroup.set({ left: startX, top: 300, originX: 'center', originY: 'center' });
          canvas.add(iconGroup);

          const textX = startX + iconGroup.getScaledWidth() / 2 + 30;
          mainText.set({ left: textX, top: 300 - 10, originX: 'left', originY: 'bottom' });
          taglineText.set({ left: textX, top: 300 + 5, originX: 'left', originY: 'top' });
          canvas.add(mainText, taglineText);
        } else {
          mainText.set({ left: 300, top: 280, originX: 'center' });
          taglineText.set({ left: 300, top: 330, originX: 'center' });
          canvas.add(mainText, taglineText);
        }
      } else if (layoutMode === 'text-only') {
        mainText.set({ left: 300, top: 270 });
        taglineText.set({ left: 300, top: 330 });
        canvas.add(mainText, taglineText);
      }

      canvas.renderAll();
    };

    renderLogo();
    return () => { isCancelled = true; };
  }, [companyName, tagline, fontFamily, layoutMode, palette, iconSvg]);

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden" style={{ width: 600, height: 600 }}>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default CanvasWorkspace;
