import React from 'react';

export default function Testimonials() {
  const youtubeVideos = [
    { id: "W9ca_o6nEi8", title: "IVF Success Story 1" },
    { id: "Itlizmeqk2w", title: "IVF Success Story 2" },
    { id: "KpovZZ9HyBI", title: "IVF Success Story 3" },
    { id: "vCWRXcWlY2A", title: "IVF Success Story 4" },
    { id: "Eb_NMXS5kUc", title: "IVF Success Story 5" },
    { id: "TShXGsnXqsY", title: "IVF Success Story 6" },
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border-brand-pink border p-4 max-w-xl mx-auto rounded-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            <span className="text-gray-500">Real Patients</span> Real Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {youtubeVideos.map((video, index) => (
             <div key={index} className="aspect-video bg-gray-200 rounded-lg shadow-md overflow-hidden">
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
