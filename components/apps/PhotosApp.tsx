import React from 'react';

interface PhotosAppProps {
  wallpapers: string[];
}

const PhotosApp: React.FC<PhotosAppProps> = ({ wallpapers }) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 h-full w-full flex flex-col">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Photos</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">All available wallpapers</p>
      </div>
      <div className="flex-grow p-4 overflow-y-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wallpapers.map((url, index) => (
            <div key={index} className="rounded-lg overflow-hidden shadow-lg group aspect-video">
              <img
                src={url}
                alt={`Wallpaper ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotosApp;
