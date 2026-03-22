import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import type { PhotoItem } from '../types';

const photos: PhotoItem[] = [
  {
    id: 1,
    url: 'photos\\abstract.jpg',
    title: 'Lazy Afternoon',
    category: 'Abstract',
  },
  {
    id: 2,
    url: 'photos\\beach.jpg',
    title: 'Beach Day',
    category: 'Landscape',
  },
  {
    id: 3,
    url: 'photos\\water.jpg',
    title: 'Water waves',
    category: 'Nature',
  },
  {
    id: 4,
    url: 'photos\\deer.jpg',
    title: 'Deer in the Woods',
    category: 'Nature',
  },
  {
    id: 5,
    url: 'photos\\road.jpg',
    title: 'Road Trip',
    category: 'Street',
  },
  {
    id: 6,
    url: 'photos\\spider.jpg',
    title: 'Spider closeup',
    category: 'Nature',
  },
  {
    id: 7,
    url: 'photos\\star_1.jpg',
    title: 'Starry Night',
    category: 'Astro',
  },
  {
    id: 8,
    url: 'photos\\motion.jpg',
    title: 'Steel Wool Motion',
    category: 'Abstract',
  },
  {
    id: 9,
    url: 'photos\\star_2.jpg',
    title: 'Orion Nebula',
    category: 'Astro',
  },
];

const categories = ['All', ...new Set(photos.map(photo => photo.category))];

export const Photography: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPhotos =
    activeCategory === 'All' ? photos : photos.filter(photo => photo.category === activeCategory);

  return (
    <section id="photography" className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-3"
      >
        Photography
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white mb-4"
      >
        Moments through the lens.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed font-light"
      >
        Personal work — landscapes, nature, and long exposures when the light cooperates.
      </motion.p>

      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map(category => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === category
                ? 'bg-gray-950 dark:bg-white text-white dark:text-gray-950'
                : 'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <PhotoProvider>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <PhotoView src={photo.url}>
                <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-200/80 dark:border-gray-800 cursor-pointer group">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gray-950/0 group-hover:bg-gray-950/55 transition-colors duration-300 flex items-end">
                    <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-medium text-sm">{photo.title}</h3>
                      <p className="text-xs font-mono text-gray-300 mt-0.5">{photo.category}</p>
                    </div>
                  </div>
                </div>
              </PhotoView>
            </motion.div>
          ))}
        </div>
      </PhotoProvider>
    </section>
  );
};
