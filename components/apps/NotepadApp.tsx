import React, { useState } from 'react';

const NotepadApp: React.FC = () => {
  const [text, setText] = useState('');

  return (
    <textarea
      className="w-full h-full p-2 border-none resize-none focus:outline-none bg-white dark:bg-gray-700 text-black dark:text-white font-sans text-base"
      value={text}
      onChange={(e) => setText(e.target.value)}
      spellCheck="false"
    />
  );
};

export default NotepadApp;
