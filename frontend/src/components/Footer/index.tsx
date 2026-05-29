"use client";

import React from "react";
import {
	Box,
	Container,
	Typography,
	Grid,
	Link,
	IconButton,
} from "@mui/material";
import { Instagram, WhatsApp, Email } from "@mui/icons-material";
import { Image } from "@mui/icons-material"; // Ícone temporário para logo

const Footer = () => {
	return (
		<Box sx={{ backgroundColor: "#ffb22c", color: "#ffffff", py: 6 }}>
			<Container maxWidth="lg">
				<Grid
					container
					spacing={4}
					justifyContent="space-between"
					alignItems="center"
				>
					{/* Espaço para a Logo */}
					<Grid
						item
						xs={12}
						sm={4}
						display="flex"
						justifyContent={{ xs: "center", sm: "flex-start" }}
					>
						<Box display="flex" alignItems="center" gap={1}>
							<Typography variant="h6" fontWeight="bold">
								DJ VICTOR SAMUEL
							</Typography>
						</Box>
					</Grid>

					{/* Links úteis */}
					<Grid item xs={12} sm={4} textAlign={{ xs: "center", sm: "left" }}>
						<Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
							Links Úteis
						</Typography>
						<Box>
							<Link
								href="#home"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Home
							</Link>
							<Link
								href="#sobre"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Sobre
							</Link>
							<Link
								href="#galeria"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Galeria
							</Link>
							<Link
								href="#pacotes"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Pacotes
							</Link>
							<Link
								href="#depoimentos"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Depoimentos
							</Link>
							<Link
								href="#recursos"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Recursos dos Pacotes
							</Link>
							<Link
								href="#contato"
								color="inherit"
								underline="none"
								display="block"
								mb={1}
							>
								Contato
							</Link>
						</Box>
					</Grid>

					{/* Redes sociais */}
					<Grid item xs={12} sm={4} textAlign={{ xs: "center", sm: "right" }}>
						<Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
							Redes Sociais
						</Typography>
						<Box
							display="flex"
							justifyContent={{ xs: "center", sm: "flex-end" }}
							gap={2}
						>
							<IconButton
								href="https://instagram.com/seuinstagram"
								target="_blank"
								sx={{ color: "#ffffff" }}
							>
								<Instagram sx={{ fontSize: 30 }} />
							</IconButton>
							<IconButton
								href="https://wa.me/seunumerowhatsapp"
								target="_blank"
								sx={{ color: "#ffffff" }}
							>
								<WhatsApp sx={{ fontSize: 30 }} />
							</IconButton>
							<IconButton
								href="mailto:seuemail@email.com"
								sx={{ color: "#ffffff" }}
							>
								<Email sx={{ fontSize: 30 }} />
							</IconButton>
						</Box>
					</Grid>
				</Grid>

				{/* Direitos Autorais */}
				<Box textAlign="center" mt={4}>
					<Typography variant="body2">
						© {new Date().getFullYear()} Todos os direitos reservados.
					</Typography>
				</Box>
			</Container>
		</Box>
	);
};

export default Footer;
