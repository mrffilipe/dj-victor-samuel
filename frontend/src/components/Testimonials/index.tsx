"use client";

import React from "react";
import {
	Box,
	Container,
	Typography,
	Card,
	CardContent,
	Avatar,
	Grid2,
} from "@mui/material";
import { Star } from "@mui/icons-material";

const testimonials = [
	{
		id: 1,
		name: "Carlos Mendes",
		image: "/avatar1.jpg",
		feedback:
			"O DJ fez uma performance incrível! A pista ficou cheia a noite toda e a energia foi contagiante. Mal posso esperar pelo próximo evento!",
		rating: 5,
		event: "Casamento",
	},
	{
		id: 2,
		name: "Mariana Lopes",
		image: "/avatar2.jpg",
		feedback:
			"O som estava perfeito e a seleção de músicas foi impecável. O DJ conseguiu sentir o clima da festa e entregar uma experiência inesquecível!",
		rating: 4,
		event: "Aniversário",
	},
	{
		id: 3,
		name: "Fernando Silva",
		image: "/avatar3.jpg",
		feedback:
			"Melhor festa que já fui! O DJ conseguiu animar a galera e transformar a noite em um momento especial. Recomendo demais!",
		rating: 5,
		event: "Festa Corporativa",
	},
];

const Testimonials = () => {
	return (
		<Box sx={{ backgroundColor: "#f2f2f2", py: 6 }}>
			<Container maxWidth="lg">
				<Typography
					variant="h4"
					align="center"
					sx={{ color: "#000000", fontWeight: "bold", mb: 3 }}
				>
					Veja como foi a experiência com nosso DJ
				</Typography>
				<Typography align="center" sx={{ color: "#000000", mb: 5 }}>
					Confira o que nossos clientes têm a dizer sobre as festas e eventos
					que animamos.
				</Typography>

				<Grid2
					container
					spacing={4}
					sx={{ display: "flex", justifyContent: "center" }}
				>
					{testimonials.map((testimonial) => (
						<Grid2
							key={testimonial.id}
							sx={{
								width: "100%",
								"@media (min-width: 600px)": { width: "48%" },
								"@media (min-width: 960px)": { width: "30%" },
							}}
						>
							<Card
								sx={{
									backgroundColor: "#ffffff",
									padding: 3,
									borderRadius: 2,
									boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
									display: "flex",
									flexDirection: "column",
									justifyContent: "space-between",
									height: "100%",
								}}
							>
								<CardContent
									sx={{
										flexGrow: 1,
										display: "flex",
										flexDirection: "column",
										justifyContent: "space-between",
										textAlign: "left",
									}}
								>
									<Typography variant="body1" sx={{ color: "#000000", mb: 2 }}>
										"{testimonial.feedback}"
									</Typography>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 2,
											mt: "auto",
										}}
									>
										<Avatar
											src={testimonial.image}
											alt={testimonial.name}
											sx={{ width: 50, height: 50 }}
										/>
										<Box sx={{ display: "flex", flexDirection: "column" }}>
											<Typography sx={{ fontWeight: "bold", color: "#ffb22c" }}>
												{testimonial.name}
											</Typography>
											<Typography variant="body2" sx={{ color: "#000000" }}>
												{testimonial.event}
											</Typography>
											<Box sx={{ display: "flex", gap: 0.5, mt: 1 }}>
												{[...Array(testimonial.rating)].map((_, index) => (
													// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
													<Star key={index} sx={{ color: "#ffb22c" }} />
												))}
											</Box>
										</Box>
									</Box>
								</CardContent>
							</Card>
						</Grid2>
					))}
				</Grid2>
			</Container>
		</Box>
	);
};

export default Testimonials;
