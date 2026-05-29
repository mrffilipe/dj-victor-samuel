"use client";

import { createTheme } from "@mui/material";

const theme = createTheme({
	palette: {
		primary: {
			main: "#ffb22c",
		},
		secondary: {
			main: "#000000",
		},
		background: {
			default: "#f2f2f2",
			paper: "#ffffff",
		},
	},
	typography: {
		fontFamily: "Lato, sans-serif",
		h1: { fontFamily: "Roboto, sans-serif" },
		h2: { fontFamily: "Roboto, sans-serif" },
		h3: { fontFamily: "Roboto, sans-serif" },
		h4: { fontFamily: "Roboto, sans-serif" },
		h5: { fontFamily: "Roboto, sans-serif" },
		h6: { fontFamily: "Roboto, sans-serif" },
		body1: { fontFamily: "Lato, sans-serif" },
		body2: { fontFamily: "Lato, sans-serif" },
	},
});

export default theme;
