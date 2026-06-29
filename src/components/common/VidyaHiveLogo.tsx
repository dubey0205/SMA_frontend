import React from 'react';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { BRAND } from '../../config/brandColors';

interface VidyaHiveLogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'text' | 'icon' | 'full';
  /** `primary` / `dark` render for light backgrounds, `white` for dark backgrounds. */
  color?: 'primary' | 'white' | 'dark';
  sx?: SxProps<Theme>;
}

const SIZES = {
  small: { mark: 28, font: 17, gap: 0.75 },
  medium: { mark: 34, font: 21, gap: 1 },
  large: { mark: 44, font: 27, gap: 1.25 },
} as const;

// Brand colours
const BLUE = BRAND.blue;
const BLUE_DARK = BRAND.blueDark;
const GOLD = BRAND.gold; // readable gold for wordmark on light surfaces
const GOLD_BRIGHT = BRAND.goldBright; // vivid gold for the mark on the blue hexagon
const SLATE = '#0F172A';

// Pointy-top hexagon — reads as a honeycomb cell. Rounded corners are faked by
// stroking the path with the same paint and a round line-join.
const HEX_PATH = 'M20 3 L35.6 12 L35.6 32 L20 41 L4.4 32 L4.4 12 Z';

interface MarkPalette {
  hexFrom: string;
  hexTo: string;
  hexStroke?: string;
  vLeft: string;
  vRight: string;
}

const getMarkPalette = (color: VidyaHiveLogoProps['color']): MarkPalette => {
  if (color === 'white') {
    // Inverted mark for dark backgrounds: white cell, coloured "V".
    return { hexFrom: '#FFFFFF', hexTo: '#EEF3F9', vLeft: BLUE, vRight: GOLD };
  }
  return { hexFrom: BLUE, hexTo: BLUE_DARK, vLeft: '#FFFFFF', vRight: GOLD_BRIGHT };
};

const LogoMark: React.FC<{ px: number; color: VidyaHiveLogoProps['color'] }> = ({ px, color }) => {
  const gradientId = React.useId();
  const palette = getMarkPalette(color);
  return (
    <Box
      component="svg"
      viewBox="0 0 40 44"
      sx={{ width: px, height: (px * 44) / 40, display: 'block', flexShrink: 0 }}
      role="img"
      aria-label="VidyaHive"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={palette.hexFrom} />
          <stop offset="1" stopColor={palette.hexTo} />
        </linearGradient>
      </defs>
      {/* Hive cell */}
      <path
        d={HEX_PATH}
        fill={`url(#${gradientId})`}
        stroke={`url(#${gradientId})`}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* "V" — left arm (knowledge) + right arm (hive gold) */}
      <path
        d="M12.5 15.5 L20 30"
        fill="none"
        stroke={palette.vLeft}
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 30 L27.5 15.5"
        fill="none"
        stroke={palette.vRight}
        strokeWidth={3.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
};

const Wordmark: React.FC<{ fontPx: number; color: VidyaHiveLogoProps['color'] }> = ({ fontPx, color }) => {
  const vidyaColor = color === 'white' ? '#FFFFFF' : color === 'dark' ? SLATE : BLUE;
  const hiveColor = color === 'white' ? GOLD_BRIGHT : GOLD;
  return (
    <Typography
      component="span"
      sx={{
        fontSize: `${fontPx}px`,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        userSelect: 'none',
      }}
    >
      <Box component="span" sx={{ color: vidyaColor }}>Vidya</Box>
      <Box component="span" sx={{ color: hiveColor }}>Hive</Box>
    </Typography>
  );
};

const VidyaHiveLogo: React.FC<VidyaHiveLogoProps> = ({
  size = 'medium',
  variant = 'full',
  color = 'primary',
  sx = {},
}) => {
  const { mark, font, gap } = SIZES[size];

  if (variant === 'icon') {
    return (
      <Box sx={{ display: 'inline-flex', ...sx }}>
        <LogoMark px={mark} color={color} />
      </Box>
    );
  }

  if (variant === 'text') {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center', ...sx }}>
        <Wordmark fontPx={font} color={color} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap, ...sx }}>
      <LogoMark px={mark} color={color} />
      <Wordmark fontPx={font} color={color} />
    </Box>
  );
};

export default VidyaHiveLogo;
