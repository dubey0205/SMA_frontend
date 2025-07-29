import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';

interface VidyaHiveLogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'text' | 'icon' | 'full';
  color?: 'primary' | 'white' | 'dark';
  sx?: any;
}

const VidyaHiveLogo: React.FC<VidyaHiveLogoProps> = ({ 
  size = 'medium', 
  variant = 'full',
  color = 'primary',
  sx = {}
}) => {
  const theme = useTheme();

  const sizeMap = {
    small: { fontSize: 16, iconSize: 24 },
    medium: { fontSize: 20, iconSize: 32 },
    large: { fontSize: 28, iconSize: 40 }
  };

  const colorMap = {
    primary: {
      vidya: '#00B4D8', // Teal
      hive: '#D4AF37', // Golden
      separator: '#D4AF37' // Golden
    },
    white: {
      vidya: '#FFFFFF',
      hive: '#D4AF37',
      separator: '#D4AF37'
    },
    dark: {
      vidya: '#004170',
      hive: '#D4AF37',
      separator: '#D4AF37'
    }
  };

  const colors = colorMap[color];
  const { fontSize, iconSize } = sizeMap[size];

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
    fontFamily: '"Arial Black", "Helvetica Bold", sans-serif',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    ...sx
  };

  const vidyaStyle = {
    color: colors.vidya,
    fontSize: `${fontSize}px`,
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    position: 'relative' as const
  };

  const separatorStyle = {
    color: colors.separator,
    fontSize: `${fontSize}px`,
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    transform: 'rotate(15deg)',
    marginLeft: '-2px',
    marginRight: '2px'
  };

  const hiveStyle = {
    color: colors.hive,
    fontSize: `${fontSize}px`,
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  };

  const iconStyle = {
    width: `${iconSize}px`,
    height: `${iconSize}px`,
    borderRadius: '6px',
    background: `linear-gradient(135deg, ${colors.vidya} 0%, ${colors.hive} 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '2px 2px 8px rgba(0,0,0,0.3)',
    position: 'relative' as const,
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '2px',
      left: '2px',
      right: '2px',
      bottom: '2px',
      background: 'rgba(255,255,255,0.1)',
      borderRadius: '4px',
      zIndex: 1
    }
  };

  if (variant === 'icon') {
    return (
      <Box sx={iconStyle}>
        <Typography
          sx={{
            color: 'white',
            fontSize: `${fontSize * 0.7}px`,
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.6)',
            zIndex: 2,
            position: 'relative',
            letterSpacing: '0.5px'
          }}
        >
          V/H
        </Typography>
      </Box>
    );
  }

  if (variant === 'text') {
    return (
      <Typography sx={{ ...logoStyle, fontSize: `${fontSize}px` }}>
        <span style={vidyaStyle}>VIDYA</span>
        <span style={separatorStyle}>/</span>
        <span style={hiveStyle}>HIVE</span>
      </Typography>
    );
  }

  // Full variant with icon and text
  return (
    <Box sx={logoStyle}>
      <Box sx={iconStyle}>
        <Typography
          sx={{
            color: 'white',
            fontSize: `${fontSize * 0.7}px`,
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.6)',
            zIndex: 2,
            position: 'relative',
            letterSpacing: '0.5px'
          }}
        >
          V/H
        </Typography>
      </Box>
      <Typography sx={{ fontSize: `${fontSize}px` }}>
        <span style={vidyaStyle}>VIDYA</span>
        <span style={separatorStyle}>/</span>
        <span style={hiveStyle}>HIVE</span>
      </Typography>
    </Box>
  );
};

export default VidyaHiveLogo; 