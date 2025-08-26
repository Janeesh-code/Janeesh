import React, { useState, useEffect } from 'react';

const ClockApp: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const timeString = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  
  const dateString = time.toLocaleDateString([], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-gray-900 text-white h-full w-full flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-thin tracking-widest">{timeString}</h1>
        <p className="text-xl mt-2 text-gray-400">{dateString}</p>
      </div>
    </div>
  );
};

export default ClockApp;
