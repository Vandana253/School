import React from 'react';

export default function FeaturedImage({ src, title, subtitle }) {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden">
      <img
        src={src}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center">
        <div className="text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
          <p className="text-lg md:text-2xl">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
