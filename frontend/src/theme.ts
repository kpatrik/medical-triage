import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2e7d6b',       // deep teal-green
      light: '#4a9e8a',
      dark: '#1f5a4c',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#2c4a5a',       // deep slate blue
      contrastText: '#ffffff',
    },
    success: {
      main: '#3a8c6e',
      light: '#e8f5f0',
    },
    warning: {
      main: '#5b7fa6',       // muted steel blue for "nurse"
      light: '#eaf0f7',
    },
    info: {
      main: '#4a7fa5',
      light: '#e6f2f8',
    },
    background: {
      default: '#eef3f5',    // pale blue-grey
      paper: '#f7fafb',      // near-white with cool tint
    },
    text: {
      primary: '#1c2f38',    // deep blue-grey
      secondary: '#4a6472',
      disabled: '#97b0bc',
    },
    divider: '#cddde5',
  },
  typography: {
    fontFamily: '"Sora", system-ui, sans-serif',
    h1: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600, letterSpacing: '-0.02em' },
    h2: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600, letterSpacing: '-0.02em' },
    h3: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600, letterSpacing: '-0.01em' },
    h4: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600 },
    h5: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600 },
    h6: { fontFamily: '"Lora", Georgia, serif', fontWeight: 600 },
    button: { fontFamily: '"Sora", system-ui, sans-serif', fontWeight: 600, letterSpacing: '0.01em' },
    caption: { fontFamily: '"Sora", system-ui, sans-serif' },
    overline: { fontFamily: '"Sora", system-ui, sans-serif', letterSpacing: '0.1em' },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 4px rgba(28,47,56,0.06)',
    '0 2px 8px rgba(28,47,56,0.08)',
    '0 4px 16px rgba(28,47,56,0.1)',
    '0 6px 24px rgba(28,47,56,0.12)',
    '0 8px 32px rgba(28,47,56,0.14)',
    '0 12px 40px rgba(28,47,56,0.16)',
    '0 16px 48px rgba(28,47,56,0.18)',
    '0 20px 56px rgba(28,47,56,0.2)',
    ...Array(16).fill('none'),
  ] as any,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body, #root': {
          minHeight: '100%',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontSize: '0.95rem',
          padding: '10px 24px',
          transition: 'all 0.18s ease',
        },
        contained: {
          boxShadow: '0 4px 16px rgba(46,125,107,0.28)',
          '&:hover': {
            boxShadow: '0 6px 24px rgba(46,125,107,0.36)',
            transform: 'translateY(-1px)',
          },
          '&:active': { transform: 'translateY(0)' },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': { borderWidth: '1.5px' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: '#eef3f5',
            '& fieldset': { borderColor: '#cddde5', borderWidth: '1.5px' },
            '&:hover fieldset': { borderColor: '#2e7d6b' },
            '&.Mui-focused fieldset': { borderColor: '#2e7d6b', borderWidth: '2px' },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #cddde5',
          boxShadow: '0 2px 8px rgba(28,47,56,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 4, height: 4, backgroundColor: '#cddde5' },
        bar: { borderRadius: 4 },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 10 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#f7fafb',
        },
      },
    },
  },
});

export default theme;
