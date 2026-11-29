'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Search } from 'lucide-react';
import { CURRICULUM, ChapterItem } from '@/data/curriculum';

interface SidebarNavProps {
  selectedChapter: ChapterItem;
  onSelectChapter: (chapter: ChapterItem) => void;
}

export default function SidebarNav({ selectedChapter, onSelectChapter }: SidebarNavProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedParts, setExpandedParts] = useState<Record<string, boolean>>({
    'Part I': true,
    'Part II': true,
    'Part III': true,
    'Part IV': false,
    'Part V': false,
    'Part VI': false,
    'Part VII': false,
  });

  const togglePart = (part: string) => {
    setExpandedParts((prev) => ({ ...prev, [part]: !prev[part] }));
  };

  const filteredCurriculum = CURRICULUM.map((group) => ({
    ...group,
    chapters: group.chapters.filter(
      (c) =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.num.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.tag.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((group) => group.chapters.length > 0);

  return (
    <aside className="w-72 shrink-0 border-r border-neutral-200 bg-white flex flex-col h-full z-20">
      <div className="h-12 px-4 border-b border-neutral-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-neutral-900" />
          <span className="text-xs font-mono font-bold tracking-tight uppercase">
            FOROUZAN // NET-LAB
          </span>
        </div>
        <span className="text-[10px] font-mono text-neutral-400">5E CANVAS</span>
      </div>

      <div className="p-2.5 border-b border-neutral-200">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="챕터, 프로토콜 검색..."
            className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto divide-y divide-neutral-100">
        {filteredCurriculum.map((group) => {
          const isOpen = searchQuery ? true : expandedParts[group.part];
          return (
            <div key={group.part} className="py-1">
              <button
                onClick={() => togglePart(group.part)}
                className="w-full px-3.5 py-2 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 block">
                    {group.part}
                  </span>
                  <span className="text-xs font-semibold text-neutral-800">
                    {group.title}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                )}
              </button>

              {isOpen && (
                <ul className="mt-0.5 mb-1.5 space-y-0.5 px-2">
                  {group.chapters.map((chap) => {
                    const active = selectedChapter.id === chap.id;
                    return (
                      <li key={chap.id}>
                        <button
                          onClick={() => onSelectChapter(chap)}
                          className={`w-full px-2.5 py-1.5 text-left flex items-center justify-between text-xs transition-colors ${
                            active
                              ? 'bg-neutral-900 text-white font-medium'
                              : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                          }`}
                        >
                          <div className="truncate pr-2">
                            <span
                              className={`font-mono text-[11px] mr-1.5 ${
                                active ? 'text-neutral-300' : 'text-neutral-400'
                              }`}
                            >
                              {chap.num}
                            </span>
                            <span>{chap.title}</span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="px-4 py-2.5 border-t border-neutral-200 text-[11px] font-mono text-neutral-500 flex items-center justify-between bg-neutral-50/60">
        <span>MODULES: 24 READY</span>
        <span>CLIENT-SIDE</span>
      </div>
    </aside>
  );
}