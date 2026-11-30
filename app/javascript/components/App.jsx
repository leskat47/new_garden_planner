import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Routes from "../routes/index";
import './App.scss';

export default () => (
  <>
    <CssBaseline />
    {Routes}
  </>
);
