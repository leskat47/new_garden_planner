import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Areas from '../components/Areas';
import Plants from '../components/plants/Plants';

export default (
  <Router>
    <Routes>
      <Route path="/" element={<Areas />} />
      <Route path="/plants" element={<Plants />} />
    </Routes>
  </Router>
);
