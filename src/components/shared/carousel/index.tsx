/* eslint-disable @typescript-eslint/no-explicit-any */
import Slider from 'react-slick';
import React, { useEffect, useRef } from 'react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { SliderType } from 'src/types';
import { Box, Dialog } from '@mui/material';

const NextArrow = ({ onClick }: any) => (
  <Box
    sx={{
      display: 'block',
      padding: '4px 2px',
      borderRadius: '90%',
      color: 'common.white',
      right: { sm: '-40px', xs: '-20px' },
    }}
    onClick={onClick}
    className="slick-arrow slick-next"
  >
    {' '}
  </Box>
);

const PrevArrow = ({ onClick }: any) => (
  <Box
    sx={{
      display: 'block',
      padding: 0.8,
      borderRadius: '80%',
      color: 'white',
      left: { sm: '-70px', xs: '-50px' },
      zIndex: 999,
    }}
    onClick={onClick}
    className="slick-arrow slick-prev"
  />
);
const Carousel: React.FC<SliderType> = ({ children, isSlider, setIsSlider }) => {
  const slideCount = React.Children.count(children);
  const sliderRef = useRef<Slider | null>(null);
  const settings = {
    infinite: slideCount > 1,
    speed: 500,
    slidesToShow: 1,
    accessibility: true,
    slidesToScroll: 1,
    autoplay: false,
    nextArrow: slideCount > 1 ? <NextArrow /> : undefined,
    prevArrow: slideCount > 1 ? <PrevArrow /> : undefined,
    autoplaySpeed: 3000,
    draggable: true,
    swipe: true,
    touchMove: true,
    responsive: [
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          draggable: true,
          swipe: false,
          touchMove: true,
        },
      },
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          draggable: true,
          swipe: false,
          accessibility: true,
          touchMove: true,
        },
      },
    ],
  };
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        sliderRef.current?.slickNext();
      }
      if (event.key === 'ArrowLeft') {
        sliderRef.current?.slickPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  return (
    <Dialog
      maxWidth="xs"
      open={isSlider ?? false}
      sx={{
        '& .MuiModal-backdrop': {
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
        '& .MuiDialog-paper': {
          overflow: 'visible',
          background: 'transparent',
          boxShadow: 0,
        },
        width: '100%',
        objectPosition: 'center',
        height: {
          lg: '100%',
          md: '100%',
          sm: slideCount > 1 ? '100%' : '60%',
          xs: slideCount > 1 ? '100%' : '60%',
        },
      }}
      onClose={() => setIsSlider && setIsSlider(false)}
      aria-labelledby="responsive-dialog-title"
    >
      {slideCount > 1 ? (
        <Box
          sx={{
            width: { xs: '50%', md: '80%', sm: '80%', lg: '100%' },

            margin: { xs: '0px auto' },
            objectFit: 'center',
          }}
        >
          <Slider
            ref={(slider) => {
              sliderRef.current = slider;
            }}
            {...settings}
          >
            {children}
          </Slider>
        </Box>
      ) : (
        <Box
          sx={{
            objectPosition: { md: 'center', xs: 'start' },
            width: '100%',
            maxHeight: { md: '600px', xs: '200px' },
            objectFit: 'cover',
          }}
        >
          {children}
        </Box>
      )}
    </Dialog>
  );
};

export default Carousel;
