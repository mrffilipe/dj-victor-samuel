"use client";

import { Suspense, useEffect, useState } from "react";
import { Box, Container, Typography, CircularProgress } from "@mui/material";

import { getEventById } from "@/services/bookingService";
import type { ClientEvent } from "@/interfaces/event.interface";
import StepCustomer from "@/components/StepCustomer";
import StepPayment from "@/components/StepPayment";

type Props = {
	eventId?: string;
};

export default function Checkout({ eventId }: Props) {
	const [event, setEvent] = useState<ClientEvent | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [step, setStep] = useState<"customer" | "payment">("customer");
	const [customerId, setCustomerId] = useState("");

	useEffect(() => {
		const fetchEventData = async (id: string) => {
			try {
				setLoading(true);
				const eventData = await getEventById(id);
				setEvent(eventData);
				setLoading(false);
			} catch {
				setError("Evento não encontrado.");
				setLoading(false);
			}
		};

		if (!eventId) {
			setError("Nenhum evento encontrado.");
			setLoading(false);
			return;
		}

		fetchEventData(eventId);
	}, [eventId]);

	if (loading) {
		return (
			<Suspense>
				<Container maxWidth="md">
					<Box display="flex" justifyContent="center" py={6}>
						<CircularProgress />
					</Box>
				</Container>
			</Suspense>
		);
	}

	if (error) {
		return (
			<Suspense>
				<Container maxWidth="md">
					<Box textAlign="center" py={6}>
						<Typography variant="h6" color="error">
							{error}
						</Typography>
					</Box>
				</Container>
			</Suspense>
		);
	}

	return (
		<Suspense>
			<Box sx={{ py: 6 }}>
				<Container maxWidth="md">
					<Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
						Checkout
					</Typography>

					<Suspense>
						{step === "customer" && (
							<StepCustomer
								onNextStep={(customerId) => {
									setStep("payment");
									setCustomerId(customerId);
								}}
							/>
						)}
					</Suspense>

					<Suspense>
						{step === "payment" && event && (
							<StepPayment customerId={customerId} event={event} />
						)}
					</Suspense>
				</Container>
			</Box>
		</Suspense>
	);
}
