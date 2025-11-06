import { createTheme } from '@mui/material'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#09814a',
      light: '#FFFFFF'
    },
    secondary: {
      main: '#121619'
    },
    othercolor: {
      blue: '#2d4739'
    }
  },
  typography: {
    fontFamily: 'DM Sans, sans-serif',
    h1: {
      fontSize: '0.8rem',
      fontWeight: 700
    },
    h2: {
      fontSize: '0.8rem',
      fontWeight: 300
    },

    h3: {
      fontSize: '0.8rem',
      fontWeight: 200
    },
    body1: {
      fontSize: '0.8rem',
      fontWeight: 700
    }
  },
  spacing: 8
})
