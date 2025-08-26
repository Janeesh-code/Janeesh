import React from 'react';

const FakeYouTube: React.FC = () => {
    const videos = [
        { id: 1, title: 'React in 100 Seconds', channel: 'Fireship', views: '2.1M views', time: '2 years ago', thumbnail: 'https://i.ytimg.com/vi/Tn6-PIqc4UM/hq720.jpg' },
        { id: 2, title: 'Building a SaaS with Next.js', channel: 'Theo - T3.gg', views: '432K views', time: '5 months ago', thumbnail: 'https://i.ytimg.com/vi/YkOSUVzOAA4/hq720.jpg' },
        { id: 3, title: 'Windows 11 UI/UX Review', channel: 'DesignTheory', views: '1.5M views', time: '1 year ago', thumbnail: 'https://i.ytimg.com/vi/q5c1s2bJ4zU/hq720.jpg' },
        { id: 4, title: 'Lofi Hip Hop Radio - Beats to Relax/Study to', channel: 'Lofi Girl', views: '1.4B views', time: 'Live', thumbnail: 'https://i.ytimg.com/vi/jfKfPfyJRdk/hq720.jpg' },
        { id: 5, title: 'The Most Beautiful Equation in Math', channel: 'Veritasium', views: '28M views', time: '3 years ago', thumbnail: 'https://i.ytimg.com/vi/gMlf1ELvRzc/hq720.jpg' },
        { id: 6, title: 'How to make the PERFECT grilled cheese', channel: 'Binging with Babish', views: '11M views', time: '4 years ago', thumbnail: 'https://i.ytimg.com/vi/0I6cwWfU3g4/hq720.jpg' },
        { id: 7, title: 'What if you were swallowed by a whale?', channel: 'TED-Ed', views: '4.5M views', time: '10 months ago', thumbnail: 'https://i.ytimg.com/vi/3g-3-zX8qXw/hq720.jpg' },
        { id: 8, title: 'My Top 5 Desk Accessories', channel: 'Marques Brownlee', views: '5.2M views', time: '2 years ago', thumbnail: 'https://i.ytimg.com/vi/tsxaB1I-c1k/hq720.jpg' },
    ];
    return (
        <div className="bg-[#0f0f0f] text-white h-full w-full flex flex-col overflow-hidden">
            <header className="p-2 flex items-center justify-between border-b border-gray-700 flex-shrink-0">
                <div className="flex items-center space-x-4">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" alt="YouTube" className="h-5 filter invert"/>
                </div>
                <div className="text-center text-sm font-semibold text-red-500 bg-red-500/10 px-3 py-1 rounded-md">
                    Video playback is disabled in this simulator.
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-500"></div>
            </header>
            <main className="flex-grow p-4 overflow-y-auto">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {videos.map(video => (
                        <div key={video.id} className="cursor-pointer group">
                            <img src={video.thumbnail} alt={video.title} className="w-full h-auto object-cover rounded-lg aspect-video transition-transform duration-200 group-hover:scale-105 group-hover:rounded-none"/>
                            <div className="mt-2 flex space-x-2">
                                <div className="w-8 h-8 rounded-full bg-gray-600 flex-shrink-0"></div>
                                <div>
                                    <h3 className="font-semibold text-sm leading-tight text-gray-100">{video.title}</h3>
                                    <p className="text-xs text-gray-400 mt-1">{video.channel}</p>
                                    <p className="text-xs text-gray-400">{video.views} &bull; {video.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default FakeYouTube;
