import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary:    { main: '#3D7A6B', contrastText: '#FFFFFF' },
    secondary:  { main: '#C4956A', contrastText: '#FFFFFF' },
    info:       { main: '#7BAAA8' },
    success:    { main: '#5A9E7C' },
    background: { default: '#F7F4EE', paper: '#FFFFFF' },
    text:       { primary: '#2D3748', secondary: '#5A7184' },
  },
  typography: {
    fontFamily: [
      'Inter', 'system-ui', 'Segoe UI', 'Roboto',
      'Helvetica Neue', 'Arial', 'sans-serif',
    ].join(','),
    h1: { fontWeight: 700, letterSpacing: '-0.5px' },
    h2: { fontWeight: 700, letterSpacing: '-0.3px' },
    h3: { fontWeight: 700, letterSpacing: '-0.2px' },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { lineHeight: 1.75 },
    body2: { lineHeight: 1.65 },
  },
  shape: { borderRadius: 16 },
  shadows: [
    'none',
    '0 1px 4px rgba(0,0,0,0.06)',
    '0 2px 8px rgba(0,0,0,0.08)',
    '0 4px 16px rgba(0,0,0,0.10)',
    '0 6px 24px rgba(0,0,0,0.10)',
    '0 8px 32px rgba(0,0,0,0.12)',
    ...Array(19).fill('none'),
  ],
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', color: 'primary' },
      styleOverrides: {
        root: {
          borderRadius: 50,
          textTransform: 'none',
          fontWeight: 600,
          paddingLeft: 24,
          paddingRight: 24,
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 2 },
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#FFFFFF',
          color: '#2D3748',
          boxShadow: '0 1px 8px rgba(0,0,0,0.08)',
        },
      },
    },
  },
});

export default theme;
