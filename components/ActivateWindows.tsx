import React from 'react';

const ActivateWindows: React.FC = () => {
  return (
    <div className="absolute bottom-4 right-4 text-white text-right text-sm pointer-events-none" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.9)' }}>
      <p>Activate Windows</p>
      <p className="text-xs">Activate windows for best performance and more accessibility.</p>
    </div>
  );
};

export default ActivateWindows;
