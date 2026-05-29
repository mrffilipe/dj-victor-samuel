"use client";

import React, { useState } from "react";
import {
	Box,
	Container,
	Typography,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	Button,
} from "@mui/material";
import BookingModal from "@/components/BookingModal"; // Importação do modal

const packages = [
	{
		id: 1,
		name: "Pacote Básico",
		price: "R$ 1.000,00",
		sites: "1 área",
		duration: "4 horas",
		lighting: "Básico",
		sound: "Padrão",
		extras: "Nenhum",
	},
	{
		id: 2,
		name: "Pacote Premium",
		price: "R$ 2.500,00",
		sites: "3 áreas",
		duration: "6 horas",
		lighting: "Personalizado",
		sound: "Avançado",
		extras: "Efeitos especiais",
	},
	{
		id: 3,
		name: "DJ Exclusivo",
		price: "R$ 3.000,00",
		sites: "5 áreas",
		duration: "Evento completo",
		lighting: "Show completo",
		sound: "Profissional",
		extras: "Atendimento VIP",
	},
];

const PackageComparison = () => {
	// Estado para controlar a abertura do modal
	const [openModal, setOpenModal] = useState(false);
	const [selectedPackageId, setSelectedPackageId] = useState<number | null>(
		null,
	);

	// Função para abrir o modal com o pacote selecionado
	const handleOpenModal = (packageId: number) => {
		setSelectedPackageId(packageId);
		setOpenModal(true);
	};

	// Função para fechar o modal
	const handleCloseModal = () => {
		setOpenModal(false);
		setSelectedPackageId(null);
	};

	return (
		<Box sx={{ backgroundColor: "#fff4db", py: 6 }}>
			<Container maxWidth="lg">
				<Typography
					variant="h4"
					align="center"
					sx={{ color: "#000000", fontWeight: "bold", mb: 3 }}
				>
					Compare os recursos dos pacotes
				</Typography>

				<TableContainer
					component={Paper}
					sx={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)", borderRadius: 2 }}
				>
					<Table>
						<TableHead>
							<TableRow sx={{ backgroundColor: "#ffb22c" }}>
								<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
									Recursos
								</TableCell>
								{packages.map((pkg) => (
									<TableCell
										key={pkg.id}
										sx={{
											fontWeight: "bold",
											color: "#ffffff",
											textAlign: "center",
										}}
									>
										{pkg.name}
									</TableCell>
								))}
							</TableRow>
						</TableHead>
						<TableBody>
							<TableRow>
								<TableCell>Preço</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.price}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell>Áreas Disponíveis</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.sites}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell>Duração</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.duration}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell>Iluminação</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.lighting}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell>Som</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.sound}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell>Extras</TableCell>
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										{pkg.extras}
									</TableCell>
								))}
							</TableRow>
							<TableRow>
								<TableCell />
								{packages.map((pkg) => (
									<TableCell key={pkg.id} align="center">
										<Button
											variant="contained"
											sx={{
												backgroundColor: "#ffb22c",
												color: "#ffffff",
												fontWeight: "bold",
											}}
											onClick={() => handleOpenModal(pkg.id)}
										>
											Escolher
										</Button>
									</TableCell>
								))}
							</TableRow>
						</TableBody>
					</Table>
				</TableContainer>
			</Container>

			{/* Modal de Agendamento */}
			{selectedPackageId !== null && (
				<BookingModal
					open={openModal}
					onClose={handleCloseModal}
					packageId={selectedPackageId}
				/>
			)}
		</Box>
	);
};

export default PackageComparison;
