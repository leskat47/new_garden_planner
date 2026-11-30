import React from 'react';
import Box from '@mui/material/Box';
import Plants from './plants/Plants';
import Header from './Header';

export default function Home(): React.ReactElement {
  return (
    <Box className="layout">
      <Header />
      <Box component="main" sx={{ px: 6 }}>
        <Box className="site-layout-content" sx={{ my: 12, mx: 'auto' }}>
          <h1>Plant Catalog</h1>
          <Plants />
        </Box>
      </Box>
    </Box>
  );
}
