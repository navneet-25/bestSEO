export default function SuccessStories() {
  const youtubeVideos = [
    { id: "W9ca_o6nEi8", title: "IVF Success Story 1" },
    { id: "Itlizmeqk2w", title: "IVF Success Story 2" },
    { id: "KpovZZ9HyBI", title: "IVF Success Story 3" },
    { id: "vCWRXcWlY2A", title: "IVF Success Story 4" },
    { id: "Eb_NMXS5kUc", title: "IVF Success Story 5" },
    { id: "TShXGsnXqsY", title: "IVF Success Story 6" },
  ];

  return (
    <section className="py-24 px-6 bg-navy-deep text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white">Our IVF Success Stories</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Hearing from those who have walked this path before can be incredibly inspiring. Here are some of our patients who have generously shared their journeys to parenthood.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {youtubeVideos.map((video, index) => (
            <div key={index} className="aspect-video bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-primary/50 transition-all shadow-lg">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${video.id}`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
