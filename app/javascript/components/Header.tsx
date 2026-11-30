import React from 'react';
import { NavLink } from 'react-router-dom';

function AppHeader(): React.ReactElement {
  return (
    <header>
      <NavLink
        end
        className={({ isActive }) => (isActive ? 'nav selected' : 'nav')}
        to="/"
      >
        Garden
      </NavLink>
      <NavLink
        end
        className={({ isActive }) => (isActive ? 'nav selected' : 'nav')}
        to="/plants"
      >
        Plant Catalog
      </NavLink>
    </header>
  );
}

export default AppHeader;
