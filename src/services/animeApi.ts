import { AnimeImage } from '../types';

// Using waifu.pics API batch endpoint for random anime images
const API_BATCH_ENDPOINT = 'https://api.waifu.pics/many/sfw/waifu';

export async function fetchRandomAnimeImages(): Promise<AnimeImage[]> {
  try {
    const response = await fetch(API_BATCH_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    // The API returns { files: [...array of URLs...] }
    const urls: string[] = data.files || [];

    return urls.map((url, index) => ({
      id: `${Date.now()}-${index}`,
      url,
    }));
  } catch (error) {
    console.error('Failed to fetch anime images:', error);
    return [];
  }
}
