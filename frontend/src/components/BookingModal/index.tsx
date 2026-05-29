"use client";

import { useState, useEffect } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	Button,
	Typography,
	MenuItem,
	Select,
	FormControl,
	InputLabel,
	CircularProgress,
	TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import type { Dayjs } from "dayjs";

import { getAvailableTimes, createBooking } from "@/services/bookingService";
import type { ScheduleAvailability } from "@/types/scheduleAvailability";
import type { Event } from "@/interfaces/event.interface";

interface BookingModalProps {
	open: boolean;
	packageId?: number;
	isAdmin?: boolean;
	onClose: () => void;
}

const BookingModal = ({
	open,
	packageId,
	isAdmin = false,
	onClose,
}: BookingModalProps) => {
	const [date, setDate] = useState<Dayjs | null>(null);
	const [availableTimes, setAvailableTimes] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const [startTime, setStartTime] = useState<string | null>(null);
	const [duration, setDuration] = useState<number>(4);
	const [error, setError] = useState<string | null>(null);

	const [title, setTitle] = useState<string>("");
	const [description, setDescription] = useState<string>("");

	const [street, setStreet] = useState<string>("");
	const [numberField, setNumberField] = useState<string>("");
	const [complement, setComplement] = useState<string>("");
	const [neighborhood, setNeighborhood] = useState<string>("");
	const [city, setCity] = useState<string>("");
	const [stateField, setStateField] = useState<string>("");
	const [zipCode, setZipCode] = useState<string>("");

	useEffect(() => {
		if (date) {
			fetchAvailableTimes(date.format("YYYY-MM-DD"));
		}
	}, [date]);

	async function fetchAvailableTimes(selectedDate: string) {
		setLoading(true);

		try {
			const response: ScheduleAvailability =
				await getAvailableTimes(selectedDate);

			setAvailableTimes(response.availableHours);
		} catch (error) {
			setError("Erro ao carregar horários disponíveis.");
			console.error(error);
		}

		setLoading(false);
	}

	async function handleConfirmBooking() {
		if (!startTime || !date) {
			setError("Por favor, selecione uma data e um horário.");
			return;
		}

		if (
			!isAdmin &&
			(!title ||
				!description ||
				!street ||
				!numberField ||
				!neighborhood ||
				!city ||
				!stateField ||
				!zipCode)
		) {
			setError(
				"Por favor, preencha o título, a descrição e todos os campos de endereço do evento.",
			);
			return;
		}

		const booking: Event = {
			date: date.format("YYYY-MM-DD"),
			startTime,
			duration,
			title,
			description,
			address: {
				street,
				number: numberField,
				complement: complement || undefined,
				neighborhood,
				city,
				state: stateField,
				zipCode,
			},
			price: 299.9,
			status: isAdmin ? "confirmed" : "pending",
			...(packageId !== undefined ? { packageId } : {}),
		};

		try {
			const eventId = await createBooking(booking);
			if (isAdmin) {
				onClose();
			} else {
				window.location.href = `/checkout?eventId=${eventId}`;
			}
		} catch (error) {
			setError("Erro ao criar reserva. Tente novamente.");
			console.error(error);
		}
	}

	return (
		<Dialog open={open} onClose={onClose} fullWidth>
			<DialogTitle>Agendar Evento</DialogTitle>

			<DialogContent>
				<Typography variant="body1">Selecione uma data</Typography>

				<LocalizationProvider dateAdapter={AdapterDayjs}>
					<DatePicker
						value={date}
						onChange={(newValue) => setDate(newValue)}
						format="DD/MM/YYYY"
						disablePast
						sx={{ width: "100%", mt: 1 }}
					/>
				</LocalizationProvider>

				{loading ? (
					<CircularProgress sx={{ mt: 2 }} />
				) : (
					<>
						<Typography variant="body1" sx={{ mt: 2 }}>
							Selecione um horário
						</Typography>

						<FormControl fullWidth margin="dense">
							<InputLabel>Horário</InputLabel>

							<Select
								value={startTime}
								onChange={(e) => setStartTime(e.target.value)}
							>
								{availableTimes.map((time) => (
									<MenuItem key={time} value={time}>
										{time}
									</MenuItem>
								))}
							</Select>
						</FormControl>
					</>
				)}

				<Typography variant="body1" sx={{ mt: 2 }}>
					Duração
				</Typography>

				<FormControl fullWidth margin="dense">
					<InputLabel>Horas</InputLabel>

					<Select
						value={duration}
						onChange={(e) => setDuration(Number(e.target.value))}
					>
						<MenuItem value={4}>4 horas</MenuItem>
						<MenuItem value={5}>5 horas</MenuItem>
						<MenuItem value={6}>6 horas</MenuItem>
					</Select>
				</FormControl>

				{!isAdmin && (
					<>
						<Typography variant="body1" sx={{ mt: 2 }}>
							Título do Evento
						</Typography>

						<TextField
							fullWidth
							margin="dense"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
						/>

						<Typography variant="body1" sx={{ mt: 2 }}>
							Descrição
						</Typography>

						<TextField
							fullWidth
							margin="dense"
							multiline
							minRows={3}
							value={description}
							onChange={(e) => setDescription(e.target.value)}
						/>

						<Typography variant="body1" sx={{ mt: 2, mb: 1 }}>
							Endereço do Evento
						</Typography>

						<TextField
							label="Rua"
							fullWidth
							margin="dense"
							value={street}
							onChange={(e) => setStreet(e.target.value)}
						/>

						<TextField
							label="Número"
							fullWidth
							margin="dense"
							value={numberField}
							onChange={(e) => setNumberField(e.target.value)}
						/>

						<TextField
							label="Complemento (opcional)"
							fullWidth
							margin="dense"
							value={complement}
							onChange={(e) => setComplement(e.target.value)}
						/>

						<TextField
							label="Bairro"
							fullWidth
							margin="dense"
							value={neighborhood}
							onChange={(e) => setNeighborhood(e.target.value)}
						/>

						<TextField
							label="Cidade"
							fullWidth
							margin="dense"
							value={city}
							onChange={(e) => setCity(e.target.value)}
						/>

						<TextField
							label="Estado"
							fullWidth
							margin="dense"
							value={stateField}
							onChange={(e) => setStateField(e.target.value)}
						/>

						<TextField
							label="CEP"
							fullWidth
							margin="dense"
							value={zipCode}
							onChange={(e) => setZipCode(e.target.value)}
						/>
					</>
				)}

				{error && <Typography color="error">{error}</Typography>}
			</DialogContent>

			<DialogActions>
				<Button onClick={onClose} color="secondary">
					Cancelar
				</Button>

				<Button
					onClick={handleConfirmBooking}
					color="primary"
					variant="contained"
				>
					Confirmar
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default BookingModal;
