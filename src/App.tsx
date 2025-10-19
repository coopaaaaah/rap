import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ImageGrid } from './components/ImageGrid';
import { ImageModal } from './components/ImageModal';
import { useAnimeImages } from './hooks/useAnimeImages';
import { AnimeImage } from './types';
import { GlobalStyles } from './styles/GlobalStyles';

const AppContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.header`
  text-align: center;
  color: white;
  margin-bottom: 2rem;

  h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  }

  p {
    font-size: 1.2rem;
    opacity: 0.9;
  }
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;

  ${({ $variant }) =>
    $variant === 'secondary'
      ? `
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border: 2px solid white;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
    }
  `
      : `
    background: white;
    color: #667eea;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
  `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ImageCount = styled.span`
  color: white;
  font-weight: 500;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
`;

function App() {
  const [images, setImages] = useState<AnimeImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<AnimeImage | null>(null);
  const [currentBatchId, setCurrentBatchId] = useState<number | null>(null);
  const [batchCounter, setBatchCounter] = useState(0);

  // Fetch images using react-query
  const { data: fetchedImages, isLoading } = useAnimeImages(currentBatchId);

  // When new images are fetched, add them to the state
  useEffect(() => {
    if (fetchedImages && fetchedImages.length > 0) {
      setImages((prev) => {
        const existingUrls = new Set(prev.map(img => img.url));
        const uniqueNewImages = fetchedImages.filter(img => !existingUrls.has(img.url));
        return [...prev, ...uniqueNewImages];
      });
      // Reset currentBatchId to prevent refetching
      setCurrentBatchId(null);
    }
  }, [fetchedImages]);

  const loadImages = () => {
    // Trigger a new batch fetch by incrementing the batch counter
    setBatchCounter(prev => prev + 1);
    setCurrentBatchId(batchCounter + 1);
  };

  const handleImageClick = (image: AnimeImage) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleClearImages = () => {
    setImages([]);
  };

  return (
    <>
      <GlobalStyles />
      <AppContainer>
        <Header>
          <h1>Random Anime Profile</h1>
          <p>Discover random anime character portraits</p>
        </Header>

        <Controls>
          <Button onClick={loadImages} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Load More'}
          </Button>
          {images.length > 0 && (
            <Button $variant="secondary" onClick={handleClearImages}>
              Clear All
            </Button>
          )}
          {images.length > 0 && (
            <ImageCount>{images.length} images loaded</ImageCount>
          )}
        </Controls>

        <ImageGrid
          images={images}
          onImageClick={handleImageClick}
          loading={isLoading}
        />

        <ImageModal image={selectedImage} onClose={handleCloseModal} />
      </AppContainer>
    </>
  );
}

export default App;
