"use client";

import React from "react";
import { Box, Container, Typography, IconButton, Button } from "@mui/material";
import { Instagram, WhatsApp, Email } from "@mui/icons-material";

const Contact = () => {
	return (
		<>
			<Box sx={{ py: 6, color: "#000000" }}>
				<Container maxWidth="md" sx={{ textAlign: "center" }}>
					<Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
						Entre em contato
					</Typography>
					<Typography variant="body1" sx={{ mb: 4 }}>
						Fale conosco para agendar seu evento ou tirar dúvidas. Estamos
						prontos para fazer da sua festa um momento inesquecível!
					</Typography>

					<Box sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
						<IconButton
							href="https://instagram.com/seuinstagram"
							target="_blank"
							sx={{ color: "#000000", "&:hover": { color: "#e1306c" } }}
						>
							<Instagram sx={{ fontSize: 40 }} />
						</IconButton>

						<IconButton
							href="https://wa.me/seunumerowhatsapp"
							target="_blank"
							sx={{ color: "#000000", "&:hover": { color: "#25d366" } }}
						>
							<WhatsApp sx={{ fontSize: 40 }} />
						</IconButton>

						<IconButton
							href="mailto:seuemail@email.com"
							sx={{ color: "#000000", "&:hover": { color: "#c71610" } }}
						>
							<Email sx={{ fontSize: 40 }} />
						</IconButton>
					</Box>
				</Container>
			</Box>

			{/* Botão flutuante fixo no canto inferior direito */}
			<Box
				sx={{
					position: "fixed",
					bottom: 24,
					right: 24,
					zIndex: 999,
				}}
			>
				<Button
					variant="contained"
					color="success"
					href="https://wa.me/seunumerowhatsapp"
					target="_blank"
					startIcon={
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								"& svg": {
									fontSize: "2rem", // tamanho REAL do ícone
								},
							}}
						>
							<WhatsApp />
						</Box>
					}
					sx={{
						textTransform: "none",
						fontSize: "1.3rem",
						fontWeight: "bold",
						borderRadius: "999px",
						px: 3,
						py: 1.5,
						boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
						"&:hover": {
							backgroundColor: "#1ebe5d",
						},
					}}
				>
					Dúvidas?
				</Button>
			</Box>
		</>
	);
};

export default Contact;
