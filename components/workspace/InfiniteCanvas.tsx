'use client';

import React, { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface InfiniteCanvasProps {
  children: React.ReactNode;
  zoom: number;
  setZoom: React.Dispatch<React.SetStateAction<number>>;
  pan: { x: number; y: number };
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
}

export default function InfiniteCanvas({
  children,
  zoom,
  setZoom,
  pan,
  setPan,
}: InfiniteCanvasProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, input, select')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <main
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ backgroundPosition: `${pan.x}px ${pan.y}px` }}
      className={`flex-1 relative overflow-hidden canvas-dot-grid ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
        }}
        className="w-full h-full flex items-center justify-center transition-transform duration-75"
      >
        {children}
      </div>

      {/* 우측 하단 줌/센터 컨트롤 */}
      <div className="absolute bottom-4 right-4 flex items-center bg-white border border-neutral-200 shadow-sm divide-x divide-neutral-200">
        <button
          onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.1).toFixed(1)))}
          className="p-2 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
          title="축소"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <span className="px-2.5 text-[11px] font-mono text-neutral-700 select-none">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(1)))}
          className="p-2 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
          title="확대"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
          className="p-2 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
          title="캔버스 중앙 정렬"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 좌측 상단 좌표 인디케이터 */}
      <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 border border-neutral-200 text-[10px] font-mono text-neutral-500 pointer-events-none">
        CANVAS // X:{Math.round(pan.x)} Y:{Math.round(pan.y)} · DRAG TO PAN
      </div>
    </main>
  );
}