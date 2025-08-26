import React from 'react';

interface GettingReadyVideoProps {
    src: string;
}

const GettingReadyVideo: React.FC<GettingReadyVideoProps> = ({ src }) => {
    return (
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 w-auto h-auto min-w-full min-h-full max-w-none -translate-x-1/2 -translate-y-1/2"
            src={src}
        />
    );
};

export default GettingReadyVideo;
