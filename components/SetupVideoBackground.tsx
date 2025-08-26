import React from 'react';

interface SetupVideoBackgroundProps {
    src: string;
}

const SetupVideoBackground: React.FC<SetupVideoBackgroundProps> = ({ src }) => {
    return (
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-1/2 left-1/2 w-auto h-auto min-w-full min-h-full max-w-none -translate-x-1/2 -translate-y-1/2 filter blur-sm scale-110"
            src={src}
        />
    );
};

export default SetupVideoBackground;
