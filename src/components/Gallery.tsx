'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

interface GalleryProps {
  images: string[]; // initial images
}

export default function Gallery({ images }: GalleryProps) {
  const [items, setItems] = useState<string[]>(images);
  const [page, setPage] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const perPage = 3;
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const start = page * perPage;
  const current = items.slice(start, start + perPage);

  const triggerAdd = () => fileInputRef.current?.click();
  const onFilesSelected: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const urls = files.map((f) => URL.createObjectURL(f));
    setItems((prev) => [...prev, ...urls]);
    // jump to last page so user sees newly added images
    const newPages = Math.ceil((items.length + urls.length) / perPage);
    setPage(newPages - 1);
  };

  const prev = () => setPage((p) => (p - 1 + pages) % pages);
  const next = () => setPage((p) => (p + 1) % pages);

  return (
    <div className="bg-[#2F3136] rounded-2xl p-6 shadow-2xl">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4">
        <div className="flex items-center gap-3 mb-4 sm:mb-0">
          <h2 className="text-xl font-semibold text-white bg-[#1E2024] rounded-full px-4 py-2">Gallery</h2>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={onFilesSelected}
            className="hidden"
          />
          <button
            onClick={triggerAdd}
            className="px-4 py-2 rounded-full bg-[#1E2024] hover:bg-[#2A2D31] text-white text-sm tracking-wide shadow whitespace-nowrap"
          >
            + ADD IMAGE
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button
            aria-label="Previous"
            onClick={prev}
            className="w-10 h-10 rounded-full bg-[#1E2024] hover:bg-[#2A2D31] text-white flex items-center justify-center"
          >
            ←
          </button>
          <button
            aria-label="Next"
            onClick={next}
            className="w-10 h-10 rounded-full bg-[#1E2024] hover:bg-[#2A2D31] text-white flex items-center justify-center"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {current.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="relative h-40 sm:h-32 md:h-24 rounded-lg overflow-hidden bg-[#3B3F45] cursor-pointer transform transition-all duration-200 hover:scale-105 hover:shadow-lg"
          >
            <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}