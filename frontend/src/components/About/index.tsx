import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import { Grid2 } from "@mui/material";

const About = () => {
	return (
		<Container maxWidth="md">
			<Box py={4} textAlign="center">
				<Typography
					variant="h4"
					gutterBottom
					sx={{ color: "#000000", fontWeight: "bold", mb: 3 }}
				>
					Sobre mim
				</Typography>

				<Grid2
					container
					spacing={4}
					alignItems="center"
					justifyContent="center"
				>
					<Grid2>
						<Avatar
							alt="DJ Victor"
							src="/about.jpg"
							sx={{ width: 200, height: 200, margin: "0 auto" }}
						/>
					</Grid2>

					<Grid2>
						<Typography variant="body1" component="p" gutterBottom>
							DJ Victor é especializado em criar trilhas sonoras inesquecíveis
							para casamentos, aniversários e eventos especiais. Com anos de
							experiência, ele adapta sua performance ao estilo do cliente,
							misturando músicas clássicas, hits modernos e muito mais para
							proporcionar momentos únicos.
						</Typography>
					</Grid2>
				</Grid2>
			</Box>
		</Container>
	);
};

export default About;
