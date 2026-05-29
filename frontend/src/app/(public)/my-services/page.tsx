"use client";

import { useState } from "react";
import {
	Box,
	Container,
	Typography,
	TextField,
	Button,
	CircularProgress,
	List,
	ListItem,
	ListItemText,
	Divider,
	Paper,
} from "@mui/material";
import dayjs from "dayjs";

import { getEventsByCustomerId } from "@/services/bookingService";
import type { ClientEvent } from "@/interfaces/event.interface";
import { formatCurrency } from "@/utils/formatUtils";
import { getCustomerByCpfCnpj } from "@/services/customerService";

const statusColors = {
	pending: "orange",
	confirmed: "green",
	canceled: "red",
};

const MyServices = () => {
	const [cpfCnpj, setCpfCnpj] = useState("");
	const [events, setEvents] = useState<ClientEvent[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function handleSearch() {
		setLoading(true);
		setError(null);
		setEvents([]);

		try {
			// Busca os dados do cliente pelo CPF/CNPJ
			const customer = await getCustomerByCpfCnpj(cpfCnpj);
			if (!customer) {
				throw new Error("Cliente não encontrado.");
			}

			// Busca os eventos do cliente
			const eventsData = (await getEventsByCustomerId(
				customer.externalId,
			)) as ClientEvent[];
			setEvents(eventsData);
		} catch (err) {
			setError((err as Error).message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<Box sx={{ py: 6 }}>
			<Container maxWidth="md">
				<Typography
					variant="h4"
					sx={{
						color: "#000000",
						fontWeight: "bold",
						mb: 4,
						textAlign: "left",
					}}
				>
					Meus Serviços
				</Typography>

				<Box sx={{ display: "flex", gap: 2, mb: 4 }}>
					<TextField
						label="Digite seu CPF/CNPJ"
						variant="outlined"
						fullWidth
						value={cpfCnpj}
						onChange={(e) => setCpfCnpj(e.target.value)}
					/>
					<Button
						variant="contained"
						color="primary"
						onClick={handleSearch}
						disabled={loading || !cpfCnpj}
					>
						Buscar
					</Button>
				</Box>

				{loading && (
					<CircularProgress sx={{ display: "block", mx: "auto", my: 2 }} />
				)}
				{error && <Typography color="error">{error}</Typography>}

				{events.length > 0 && (
					<Paper
						sx={{
							p: 2,
							borderRadius: 2,
							boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
						}}
					>
						<List>
							{events.map((event) => (
								<Box key={event.id}>
									<ListItem alignItems="flex-start">
										<ListItemText
											primary={
												<Typography variant="h6" fontWeight="bold">
													{event.title}
												</Typography>
											}
											secondary={
												<>
													<Typography variant="body2">
														<strong>Data:</strong>{" "}
														{dayjs(event.date).format("DD/MM/YYYY")}
													</Typography>
													<Typography variant="body2">
														<strong>Horário:</strong>{" "}
														{dayjs(event.startTime.toDate()).format("HH:mm")} -{" "}
														{dayjs(event.startTime.toDate())
															.add(event.duration, "hour")
															.format("HH:mm")}
													</Typography>
													<Typography variant="body2">
														<strong>Duração:</strong> {event.duration} horas
													</Typography>
													<Typography variant="body2">
														<strong>Endereço:</strong> {event.address.street},{" "}
														{event.address.number}, {event.address.neighborhood}
														, {event.address.city} - {event.address.state}
													</Typography>
													<Typography variant="body2">
														<strong>Preço:</strong>{" "}
														{formatCurrency(event.price)}
													</Typography>
													<Typography
														variant="body2"
														sx={{
															color: statusColors[event.status],
															fontWeight: "bold",
														}}
													>
														<strong>Status:</strong>{" "}
														{event.status === "pending"
															? "Pendente"
															: event.status === "confirmed"
																? "Confirmado"
																: "Cancelado"}
													</Typography>
												</>
											}
										/>
									</ListItem>
									<Divider />
								</Box>
							))}
						</List>
					</Paper>
				)}
			</Container>
		</Box>
	);
};

export default MyServices;
