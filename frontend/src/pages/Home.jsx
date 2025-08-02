
import React from 'react';
import { Button, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import ElearningImg from '../asset/elearning-png-image_11906196.png';

const Root = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#0d1b2a',
  color: '#ffffff',
  padding: '0 5%',
  boxSizing: 'border-box',
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    textAlign: 'center',
    padding: '2rem',
  },
}));

const LeftSection = styled(Box)(() => ({
  maxWidth: '500px',
}));

const RightSection = styled('img')(({ theme }) => ({
  width: '50%',
  maxWidth: '600px',
  [theme.breakpoints.down('md')]: {
    width: '80%',
    marginTop: '2rem',
  },
}));

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/login');
  };

  return (
    <Root>
      <LeftSection>
        <Typography variant="h4" fontWeight="300" gutterBottom>
          Welcome to
        </Typography>
        <Typography variant="h3" fontWeight="700" gutterBottom>
          E-Learning Platform
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Learn anytime, anywhere.
        </Typography>
        <Button
          variant="contained"
          onClick={handleGetStarted}
          sx={{
            marginTop: '1.5rem',
            backgroundColor: '#ff7f3f',
            color: '#fff',
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: '#ff9b61',
            },
          }}
        >
          Get Started
        </Button>
      </LeftSection>
      <RightSection src={ElearningImg} alt="E-learning illustration" />
    </Root>
  );
};

export default Home;
