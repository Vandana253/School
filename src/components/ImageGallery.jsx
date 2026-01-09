const ImageGallery = ({ title, images, template }) => {

  const titleStyles = {
    modern:
      "text-4xl font-light text-gray-900 tracking-wide",
    
    classic:
      "text-4xl font-serif font-bold text-amber-900 border-b-4 border-amber-800 inline-block pb-3",
    
    vibrant:
      "text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-pulse"
  };

  return (
    <section className="py-16">
      <div className="text-center mb-10">
        <h2 className={`${titleStyles[template]}`}>
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-6">
        {images.map((img, index) => (
          <div key={index} className="relative group">
            <img
              src={img.src}
              alt={img.alt}
              className="rounded-lg shadow-md object-cover h-48 w-full"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 text-sm font-semibold">
              {img.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageGallery;
