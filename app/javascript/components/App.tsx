import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Routes from '../routes/index';
import './App.scss';

export default function App(): React.ReactElement {
  return (
    <>
      <CssBaseline />
      {Routes}
    </>
  );
}
