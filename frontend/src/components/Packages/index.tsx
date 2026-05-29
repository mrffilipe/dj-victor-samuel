"use client";

import React from "react";
import {
	Box,
	Container,
	Typography,
	Card,
	CardMedia,
	CardContent,
	CardActions,
	Button,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import styles from "./styles.module.css";

const packageData = [
	{
		id: 1,
		title: "PACOTE BÁSICO",
		price: "R$ 1.000,00",
		description: "Som, luzes, 4 horas de evento.",
		image: "/package-1.png",
	},
	{
		id: 2,
		title: "PACOTE PREMIUM",
		price: "R$ 2.500,00",
		description:
			"Tudo do intermediário + luzes personalizadas, horas extras e DJ exclusivo.",
		image: "/package-3.png",
	},
	{
		id: 3,
		title: "SERVIÇO DJ EXCLUSIVO",
		price: "R$ 3.000,00",
		description:
			"Serviço DJ Exclusivo, setlists personalizadas e atendimento especial.",
		image: "/about.jpg",
	},
];

const Packages = () => {
	return (
		<Box sx={{ py: 4 }}>
			<Container maxWidth="lg">
				<Typography
					variant="h4"
					align="center"
					sx={{ color: "#000000", fontWeight: "bold", mb: 4 }}
				>
					Pacotes
				</Typography>

				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
					}}
				>
					<Swiper
						effect={"coverflow"}
						grabCursor={true}
						centeredSlides={true}
						slidesPerView="auto"
						modules={[EffectCoverflow]}
					>
						{packageData.map((pkg) => (
							<SwiperSlide key={pkg.id} className={styles.swiperSlide}>
								<Card
									sx={{
										margin: "auto",
										display: "flex",
										flexDirection: "column",
										justifyContent: "space-between",
										width: "100%",
										minHeight: "540px",
										position: "relative",
										borderRadius: 2,
										overflow: "hidden",
										backgroundColor: "#fff",
										boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
										transition: "transform 0.2s ease-in-out",
										"&:hover": {
											transform: "translateY(-4px)",
											boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
										},
									}}
								>
									<CardMedia
										sx={{ height: 200, objectFit: "cover" }}
										image={pkg.image}
										title={pkg.title}
									/>

									<CardContent sx={{ textAlign: "left" }}>
										{" "}
										{/* Alinhamento dos textos à esquerda */}
										<Typography gutterBottom variant="h5">
											{pkg.title}
										</Typography>
										<Typography
											variant="h6"
											sx={{ color: "primary.main", mb: 2, fontWeight: 700 }}
										>
											{pkg.price}
										</Typography>
										<Typography
											variant="body2"
											sx={{ color: "text.secondary" }}
										>
											{pkg.description}
										</Typography>
									</CardContent>

									<CardActions
										sx={{
											pb: 2,
											px: 2,
											display: "flex",
											flexDirection: "column",
											gap: 1,
										}}
									>
										<Button
											variant="contained"
											color="primary"
											fullWidth
											sx={{ py: 1.2, fontWeight: "bold" }}
										>
											Comprar Agora
										</Button>
										<Button
											variant="outlined"
											color="primary"
											fullWidth
											sx={{ py: 1.2, fontWeight: "bold" }}
										>
											Ver Detalhes
										</Button>
									</CardActions>
								</Card>
							</SwiperSlide>
						))}
					</Swiper>
				</Box>
			</Container>
		</Box>
	);
};

export default Packages;
