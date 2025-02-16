/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { Box, CardContent, CardMedia, Grid } from '@mui/material';
import { UserCard } from './user-card';
import { userProfileImgData } from 'src/types';
import placeholderImg from '../../../public/assets/images/avatar/dummy-img-3.png';
import { useDispatch } from 'react-redux';
import { setSelectedImage } from 'src/redux/slider-slice';

export const ImagesCard = ({ data, setIsSlider }: userProfileImgData) => {
  const dispatch = useDispatch();

  const sliderHandle = (index?: number) => {
    if (data?.profileImage) {
      dispatch(setSelectedImage(index));
      setIsSlider(true);
    }
  };

  return (
    <Box>
      <UserCard title="Images">
        <CardContent sx={{ padding: { lg: '20px 0px', xs: '20px 0px' } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { lg: 'row', sm: 'column', xs: 'column' },
              gap: '10px',
            }}
          >
            {/* Main Large Image */}
            <Box
              sx={{
                width: { lg: '30%', xs: '100%' },
                display: 'flex',
                flexDirection: 'row',
              }}
            >
              <Box
                component="img"
                onClick={() => sliderHandle(0)}
                src={data?.profileImage || placeholderImg}
                alt="main"
                sx={{
                  width: '100%',
                  height: '100%',
                  cursor: data?.profileImage ? 'pointer' : 'auto',
                  borderRadius: '8px',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  maxHeight: { sm: '150px', xs: '200px', md: '200px', lg: '201px', xl: '290px' },
                }}
              />
            </Box>

            <Box
              sx={{
                width: { lg: '70%', xs: '100%' },
              }}
            >
              <Grid container spacing={1}>
                {data?.additionalFiles?.map((image, index) => (
                  <Grid
                    sx={{
                      gridrowGap: '40px',
                      padding: '0px',
                      maxWidth: {
                        xs: '180px',
                        sm: '180px',
                        md: '180px',
                        lg: '150px',
                        xl: '100%',
                      },
                      maxHeight: {
                        xs: '96px',
                        sm: '80px',
                        md: '100px',
                        lg: '105px',
                        xl: '150px',
                      },
                    }}
                    item
                    xs={4}
                    sm={4}
                    md={4}
                    key={index}
                  >
                    {' '}
                    {image.url.includes('jpg', 'png', 'gif') && (
                      <Box
                        component="img"
                        onClick={() => sliderHandle(index + 1)}
                        src={image?.url || placeholderImg}
                        alt="additional_images"
                        sx={{
                          width: '100%',
                          height: '100%',
                          cursor: 'pointer',
                          borderRadius: '8px',
                          objectFit: 'cover',
                        }}
                      />
                    )}
                    {image.url.includes('mp4') && (
                      <CardMedia
                        component="video"
                        alt="additional_images"
                        {...image}
                        onClick={() => sliderHandle(index + 1)}
                        src={image?.url}
                        key={image?._id}
                        sx={{
                          width: '100%',
                          height: '100%',
                          maxHeight: {
                            xs: '90px',
                            sm: '72px',
                            md: '140px',
                            lg: '96px',
                            xl: '150px',
                          },
                          cursor: 'pointer',
                          borderRadius: '8px',
                          objectFit: 'cover',
                          objectPosition: 'center',
                        }}
                      >
                        <track kind="captions" />
                      </CardMedia>
                    )}
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        </CardContent>
      </UserCard>
    </Box>
  );
};

