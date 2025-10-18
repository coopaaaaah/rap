import styled from 'styled-components';
import { AnimeImage } from '../types';

interface ImageGridProps {
  images: AnimeImage[];
  onImageClick: (image: AnimeImage) => void;
  loading: boolean;
}

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  padding: 1rem;
`;

const ImageTile = styled.div`
  position: relative;
  aspect-ratio: 3/4;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: rgba(255, 255, 255, 0.1);

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: white;

  p {
    font-size: 1.1rem;
    font-weight: 500;
  }
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: white;
  font-size: 1.2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  margin: 2rem 0;
`;

export function ImageGrid({ images, onImageClick, loading }: ImageGridProps) {
  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
        <p>Loading anime portraits...</p>
      </LoadingContainer>
    );
  }

  if (images.length === 0) {
    return (
      <EmptyState>
        <p>No images loaded yet. Click "Load More" to fetch anime portraits!</p>
      </EmptyState>
    );
  }

  return (
    <GridContainer>
      {images.map((image) => (
        <ImageTile key={image.id} onClick={() => onImageClick(image)}>
          <img src={image.url} alt="Anime character" loading="lazy" />
        </ImageTile>
      ))}
    </GridContainer>
  );
}
