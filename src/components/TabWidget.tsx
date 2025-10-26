'use client';

import { useState, KeyboardEvent } from 'react';

interface TabWidgetProps {
  tabs: string[];
  defaultTab?: string;
  children: React.ReactNode[];
  className?: string;
  onTabChange?: (tab: string) => void;
}

export default function TabWidget({ tabs, defaultTab, children, className = '', onTabChange }: TabWidgetProps) {
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = defaultTab ? tabs.indexOf(defaultTab) : 0;
    return idx >= 0 ? idx : 0;
  });

  const setActive = (index: number) => {
    setActiveIndex(index);
    onTabChange?.(tabs[index]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') setActive((activeIndex + 1) % tabs.length);
    if (e.key === 'ArrowLeft') setActive((activeIndex - 1 + tabs.length) % tabs.length);
  };

  return (
    <div className={`bg-[#2F3136] rounded-2xl p-6 shadow-2xl ${className}`}>
      <div
        role="tablist"
        aria-label="Profile sections"
        className="flex flex-wrap justify-center md:justify-start items-center gap-3 bg-[#1E2024] rounded-full p-1 w-fit mx-auto md:mx-0"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={active}
              className={`px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
                active
                  ? 'bg-linear-to-b from-[#51555B] to-[#34373C] text-white shadow-lg'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
              onClick={() => setActive(i)}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-5 text-gray-300 leading-relaxed max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800">
        {children.map((child, i) => (
          <section key={tabs[i]} role="tabpanel" className={i === activeIndex ? 'block' : 'hidden'}>
            {child}
          </section>
        ))}
      </div>
    </div>
  );
}