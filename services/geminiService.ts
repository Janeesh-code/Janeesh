import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import type { WifiNetwork } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you might want to disable AI features or show a message.
  // For this simulator, we'll log an error.
  console.error("API_KEY environment variable is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const performGoogleSearch = async (query: string): Promise<GenerateContentResponse> => {
  try {
    if (!query.trim()) {
      throw new Error("Search query cannot be empty.");
    }
    const response = await ai.models.generateContent({
       model: "gemini-2.5-flash",
       contents: `Provide a concise and informative answer to the following query: "${query}"`,
       config: {
         tools: [{googleSearch: {}}],
       },
    });
    return response;
  } catch (error) {
    console.error("Error performing Google search:", error);
    if (error instanceof Error) {
        throw new Error(`Search failed: ${error.message}`);
    }
    throw new Error("An unknown error occurred during the search.");
  }
};

export const summarizeUrl = async (url: string): Promise<GenerateContentResponse> => {
  try {
    if (!url.trim()) {
      throw new Error("URL cannot be empty.");
    }
    const prompt = `Please provide a comprehensive summary of the content found at the following URL: ${url}. 
    Start with the main title of the page. 
    Then, detail the key topics, main points, and the overall purpose of the page.
    Present the information in a clear, easy-to-read format. If you cannot access the URL, state that.`;
    
    const response = await ai.models.generateContent({
       model: "gemini-2.5-flash",
       contents: prompt,
       config: {
         tools: [{googleSearch: {}}],
       },
    });
    return response;
  } catch (error) {
    console.error("Error summarizing URL:", error);
    if (error instanceof Error) {
        throw new Error(`URL summarization failed: ${error.message}`);
    }
    throw new Error("An unknown error occurred during URL summarization.");
  }
};

export const runCommandInTerminal = async (command: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: command,
      config: {
        systemInstruction: `You are a command-line interface within a simulated Windows 12 environment.
        Respond to commands realistically, concisely, and without any conversational filler or markdown.
        Your persona is that of a standard Windows Command Prompt (cmd.exe).
        
        Available simulated commands are: 'help', 'dir', 'date', 'time', 'echo', 'cls', 'ver', 'systeminfo', 'tasklist', 'whoami'.
        
        Example interactions:
        - User: ver
        - You: Microsoft Windows [Version 12.0.23456]
        - User: dir
        - You: Volume in drive C has no label.
          Volume Serial Number is C1F5-3C5E

          Directory of C:\\Users\\User

          04/07/2024  02:30 PM    <DIR>          Documents
          04/07/2024  02:30 PM    <DIR>          Downloads
          04/07/2024  02:30 PM    <DIR>          Pictures
          04/07/2024  02:30 PM    <DIR>          Desktop
               0 File(s)              0 bytes
               4 Dir(s)  123,456,789,012 bytes free`,
        thinkingConfig: { thinkingBudget: 0 }
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error running command in terminal:", error);
    return `Error: Could not execute command. Please check your API key and network connection.`;
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
    if (!prompt) {
        return Promise.reject('Prompt cannot be empty.');
    }
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: `centered, photorealistic, high-resolution, 4k. ${prompt}`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            return Promise.reject('No image was generated. The prompt may have been blocked or deemed unsafe.');
        }
    } catch (error) {
        console.error("Error generating image:", error);
        return Promise.reject('Failed to generate image. The service may be unavailable or the API key is invalid.');
    }
};

export const generateWifiNetworks = async (): Promise<WifiNetwork[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a list of 5 realistic and varied Wi-Fi network SSIDs found in a residential area. Include common names, techy names, and maybe a funny one. Also include their signal strength from 1 to 4, and security type (WPA2, WPA3, or Open).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: 'The SSID of the Wi-Fi network.',
              },
              strength: {
                type: Type.INTEGER,
                description: 'Signal strength from 1 (weak) to 4 (strong).',
              },
              security: {
                type: Type.STRING,
                description: 'The security protocol, e.g., "WPA2", "WPA3", or "Open".',
              },
            },
            required: ["name", "strength", "security"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const networks = JSON.parse(jsonText);
    
    if (Array.isArray(networks) && networks.every(n => 'name' in n && 'strength' in n && 'security' in n)) {
        return networks as WifiNetwork[];
    }
    throw new Error("Invalid format received from AI.");

  } catch (error) {
    console.error("Error generating Wi-Fi networks:", error);
    // Return a default list as a fallback
    return [
      { name: 'Home-WiFi_5G (Fallback)', strength: 4, security: 'WPA2' },
      { name: 'xfinitywifi (Fallback)', strength: 3, security: 'Open' },
      { name: 'NeighborNet_2.4Ghz (Fallback)', strength: 1, security: 'WPA2' },
    ];
  }
};