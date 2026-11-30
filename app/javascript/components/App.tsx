import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import Routes from '../routes/index';
import theme from '../theme';
import './App.scss';

export default function App(): React.ReactElement {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {Routes}
    </ThemeProvider>
  );
}
