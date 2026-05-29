"use client";

import { useEffect, useState } from "react";
import {
	Box,
	Container,
	Typography,
	Button,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";

import { formatCurrency } from "@/utils/formatUtils";
import { getUpcomingEvents } from "@/services/bookingService";
import BookingModal from "@/components/BookingModal";
import type { ClientEvent } from "@/interfaces/event.interface";

const Dashboard = () => {
	const [events, setEvents] = useState<ClientEvent[]>([]);
	const [loading, setLoading] = useState(true);
	const [openModal, setOpenModal] = useState(false);

	useEffect(() => {
		async function fetchEvents() {
			try {
				const upcomingEvents = (await getUpcomingEvents()) as ClientEvent[];
				setEvents(upcomingEvents);
			} catch (error) {
				console.error("Erro ao buscar eventos:", error);
			}
			setLoading(false);
		}

		fetchEvents();
	}, []);

	return (
		<Box sx={{ py: 6 }}>
			<Container maxWidth="lg">
				<Box
					display="flex"
					justifyContent="space-between"
					alignItems="center"
					mb={4}
				>
					<Typography
						variant="h4"
						sx={{ color: "#000000", fontWeight: "bold", textAlign: "left" }}
					>
						Dashboard - Próximos Eventos
					</Typography>
					<Button
						variant="contained"
						sx={{ backgroundColor: "#ffb22c", fontWeight: "bold" }}
						onClick={() => setOpenModal(true)}
					>
						Adicionar Evento
					</Button>
				</Box>

				{loading ? (
					<CircularProgress />
				) : events.length === 0 ? (
					<Typography>Nenhum evento agendado nos próximos 15 dias.</Typography>
				) : (
					<TableContainer component={Paper} sx={{ borderRadius: 2 }}>
						<Table>
							<TableHead>
								<TableRow sx={{ backgroundColor: "#ffb22c" }}>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Data
									</TableCell>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Horário
									</TableCell>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Duração
									</TableCell>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Título
									</TableCell>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Preço
									</TableCell>
									<TableCell sx={{ fontWeight: "bold", color: "#ffffff" }}>
										Status
									</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{events.map((event) => (
									<TableRow key={event.id}>
										<TableCell>
											{dayjs(event.startTime.toDate()).format("DD/MM/YYYY")}
										</TableCell>
										<TableCell>
											{dayjs(event.startTime.toDate()).format("HH:mm")}
										</TableCell>
										<TableCell>{event.duration}h</TableCell>
										<TableCell>{event.title}</TableCell>
										<TableCell>{formatCurrency(event.price)}</TableCell>
										<TableCell>
											<Typography
												sx={{
													fontWeight: "bold",
													color:
														event.status === "confirmed"
															? "green"
															: event.status === "pending"
																? "orange"
																: "red",
												}}
											>
												{event.status === "confirmed"
													? "Confirmado"
													: event.status === "pending"
														? "Pendente"
														: "Cancelado"}
											</Typography>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</TableContainer>
				)}

				{/* Modal para adicionar evento */}
				<BookingModal
					open={openModal}
					isAdmin={true}
					onClose={() => setOpenModal(false)}
				/>
			</Container>
		</Box>
	);
};

export default Dashboard;
