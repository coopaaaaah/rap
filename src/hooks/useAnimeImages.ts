import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchRandomAnimeImages } from '../services/animeApi';
import { AnimeImage } from '../types';

// Query key for anime images
export const ANIME_IMAGES_QUERY_KEY = 'animeImages';

/**
 * Custom hook to fetch random anime images with caching
 * Each batch is cached separately with a unique key
 */
export function useAnimeImages(batchId: number | null) {
  return useQuery({
    queryKey: [ANIME_IMAGES_QUERY_KEY, batchId],
    queryFn: fetchRandomAnimeImages,
    enabled: batchId !== null, // Only fetch when batchId is set
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}

/**
 * Hook to prefetch the next batch of images
 */
export function usePrefetchAnimeImages() {
  const queryClient = useQueryClient();

  const prefetchNextBatch = (nextBatchId: number) => {
    queryClient.prefetchQuery({
      queryKey: [ANIME_IMAGES_QUERY_KEY, nextBatchId],
      queryFn: fetchRandomAnimeImages,
    });
  };

  return { prefetchNextBatch };
}

/**
 * Hook to get all cached images across all batches
 */
export function useAllCachedImages() {
  const queryClient = useQueryClient();

  const getAllCachedImages = (): AnimeImage[] => {
    const queryCache = queryClient.getQueryCache();
    const allImages: AnimeImage[] = [];

    queryCache.getAll().forEach((query) => {
      const queryKey = query.queryKey;
      // Check if this is an anime images query
      if (Array.isArray(queryKey) && queryKey[0] === ANIME_IMAGES_QUERY_KEY) {
        const data = query.state.data as AnimeImage[] | undefined;
        if (data) {
          allImages.push(...data);
        }
      }
    });

    return allImages;
  };

  return { getAllCachedImages };
}
