import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

import GalleryCarousel from "./GalleryCarousel";

const Gallery = () => {
	return (
		<Box
			sx={{
				backgroundColor: "primary.main",
				py: 4,
			}}
		>
			<Container maxWidth="lg">
				<Typography
					variant="h4"
					align="center"
					sx={{ color: "#000000", fontWeight: "bold", mb: 4 }}
				>
					Galeria
				</Typography>
				<GalleryCarousel />
			</Container>
		</Box>
	);
};

export default Gallery;
