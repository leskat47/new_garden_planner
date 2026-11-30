import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1B676B',
      light: '#519548',
      contrastText: '#EAFDE6',
    },
    secondary: {
      main: '#519548',
      light: '#88C425',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#88C425',
      light: '#BEF202',
    },
    error: {
      main: '#D92048',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#EAFDE6',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1B676B',
      secondary: '#519548',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          '&.MuiButton-containedPrimary': {
            backgroundColor: '#1B676B',
            color: '#EAFDE6',
            '&:hover': {
              backgroundColor: '#519548',
            },
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#EAFDE6',
          '& .MuiTableCell-head': {
            color: '#1B676B',
            fontWeight: 600,
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:nth-of-type(even)': {
            backgroundColor: '#F4FEF2',
          },
          '&:hover': {
            backgroundColor: '#EAFDE6',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#519548',
          '&.Mui-checked': {
            color: '#1B676B',
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
        },
        input: {
          fontSize: '0.875rem',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#519548',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          '&.Mui-focused': {
            color: '#1B676B',
          },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        option: {
          fontSize: '0.875rem',
        },
      },
    },
  },
});

export default theme;
