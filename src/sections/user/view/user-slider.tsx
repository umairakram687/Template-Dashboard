/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { CardMedia, Box } from '@mui/material';
import { useSelector } from 'react-redux';

import Carousel from 'src/components/shared/carousel';
import { SliderState } from 'src/types';

export interface UserImgTypes {
  profileImage: string;
  additionalFiles: additionalFiles[];
  _id: string;
}

export interface additionalFiles {
  url: string;
}

export interface UserImgDataTypes {
  data?: UserImgTypes;
  isSlider?: boolean;
  setIsSlider?: (x: boolean) => void;
}

interface Slide {
  url: string;
  type: 'image' | 'video';
}

export const UserSlider = ({ data, isSlider, setIsSlider }: UserImgDataTypes) => {
  const selectedImage = useSelector((state: SliderState) => state?.sliderImage.selectedImage);
  const allSlides: Slide[] = [
    ...(data?.profileImage ? [{ url: data.profileImage, type: 'image' as const }] : []),

    ...(data?.additionalFiles?.map((file) => ({
      url: file.url,
      type: file.url.includes('.mp4') ? ('video' as const) : ('image' as const),
    })) || []),
  ];

  const safeIndex = selectedImage ?? 0;
  const validIndex = Math.max(0, Math.min(safeIndex, allSlides.length - 1));

  const getReorderedSlides = (index: number): Slide[] => {
    if (allSlides.length === 0 || index < 0 || index >= allSlides.length) return allSlides;
    return [allSlides[index], ...allSlides.slice(index + 1), ...allSlides.slice(0, index)];
  };

  const reorderedSlides = getReorderedSlides(validIndex);

  return (
    <Carousel setIsSlider={setIsSlider} isSlider={isSlider}>
      {reorderedSlides.map((item, index) => (
        <Box
          key={index}
          sx={{
            overflow: 'visible',
          }}
        >
          {item.type === 'image' ? (
            <Box
              component="img"
              src={item.url}
              alt={`slide-${index}`}
              sx={{
                height: 'auto',
                borderRadius: '8px',
                width: '100%',
                
                maxWidth: '600px',
                maxHeight: '600px',
                objectFit: 'center',
              }}
              onClick={() => setIsSlider && setIsSlider(true)}
            />
          ) : (
            <Box>
              <CardMedia
                component="video"
                controls
                src={item.url}
                style={{
                  background: 'black',
                  height: 'auto',
                  borderRadius: '8px',
                  width: '100%',
                  maxHeight: '600px',
                  overflow: 'visible',
                  objectFit: 'contain',
                  position: 'relative',
                }}
                onClick={() => setIsSlider && setIsSlider(true)}
              />
            </Box>
          )}
        </Box>
      ))}
    </Carousel>
  );
};
