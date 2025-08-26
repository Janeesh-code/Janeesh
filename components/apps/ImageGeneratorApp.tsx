import React, { useState } from 'react';
import { generateImage } from '../../services/geminiService';

const ImageGeneratorApp: React.FC = () => {
  const [prompt, setPrompt] = useState('A futuristic city skyline at sunset, with flying cars and holographic advertisements, photorealistic, 8k');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setImageUrl(null);
    try {
      const url = await generateImage(prompt);
      setImageUrl(url);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(`Generation failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-100 dark:bg-gray-800 h-full flex flex-col text-gray-900 dark:text-white">
      <h2 className="text-lg font-bold mb-2">AI Image Generator (Powered by Imagen 3)</h2>
      <div className="flex flex-col space-y-2">
        <label htmlFor="prompt-input" className="font-semibold text-sm">Enter a detailed prompt:</label>
        <textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="p-2 border border-gray-300 dark:border-gray-600 rounded-md w-full resize-none h-24 bg-white dark:bg-gray-700"
          placeholder="e.g., A blue robot drinking coffee on Mars"
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Generate Image'}
        </button>
      </div>

      <div className="mt-4 flex-grow flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden relative">
        {isLoading && (
            <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
                <p className="mt-4 text-gray-600 dark:text-gray-300">Evoking creative energies...</p>
            </div>
        )}
        {error && <p className="text-red-500 text-center p-4 font-semibold">{error}</p>}
        {imageUrl && (
          <img src={imageUrl} alt={prompt} className="object-contain max-w-full max-h-full" />
        )}
        {!isLoading && !error && !imageUrl && (
            <p className="text-gray-500 dark:text-gray-400">Your generated 16:9 image will appear here.</p>
        )}
      </div>
    </div>
  );
};

export default ImageGeneratorApp;
