import { db } from "@/config/firebase";
import {
	collection,
	getDocs,
	query,
	where,
	addDoc,
	doc,
	updateDoc,
	Timestamp,
	getDoc,
} from "firebase/firestore";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

import type { ScheduleAvailability } from "@/types/scheduleAvailability";
import type { ClientEvent, Event } from "@/interfaces/event.interface";

dayjs.extend(isSameOrAfter);

export async function getAvailableTimes(
	date: string,
): Promise<ScheduleAvailability> {
	try {
		const eventsRef = collection(db, "events");
		const q = query(eventsRef, where("date", "==", date));
		const querySnapshot = await getDocs(q);
		const events: Event[] = querySnapshot.docs.map(
			(doc) => doc.data() as Event,
		);

		const allHours: string[] = [];
		for (let hour = 12; hour <= 23; hour++) {
			allHours.push(dayjs(date).hour(hour).minute(0).format("HH:mm"));
		}

		const blockedIntervals = events.map((event) => {
			const eventStart = dayjs(event.startTime.toDate());
			const eventEnd = eventStart.add(event.duration, "hour");
			const blockedEnd = eventEnd.add(3, "hour");
			return { start: eventStart, end: blockedEnd };
		});

		const availableHours = allHours.filter((hourStr) => {
			const candidateTime = dayjs(`${date} ${hourStr}`, "YYYY-MM-DD HH:mm");
			for (const interval of blockedIntervals) {
				if (
					candidateTime.isSameOrAfter(interval.start) &&
					candidateTime.isBefore(interval.end)
				) {
					return false;
				}
			}
			return true;
		});

		return { date, availableHours };
	} catch (error) {
		console.error("Erro ao obter horários disponíveis:", error);
		throw new Error("Falha ao buscar horários disponíveis. Tente novamente.");
	}
}

export async function getEventById(
	eventId: string,
): Promise<ClientEvent | null> {
	try {
		const eventRef = doc(db, "events", eventId);
		const eventSnap = await getDoc(eventRef);

		if (!eventSnap.exists()) {
			throw new Error("Evento não encontrado.");
		}

		const eventData = eventSnap.data() as ClientEvent;
		return { ...eventData, id: eventSnap.id };
	} catch (error) {
		console.error("Erro ao obter evento por ID:", error);
		throw new Error(
			"Falha ao buscar evento. Verifique o ID e tente novamente.",
		);
	}
}

export async function getEventsByCustomerId(
	customerId: string,
): Promise<Event[]> {
	try {
		const eventsRef = collection(db, "events");
		const q = query(eventsRef, where("customerId", "==", customerId));
		const querySnapshot = await getDocs(q);

		return querySnapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		})) as Event[];
	} catch (error) {
		console.error("Erro ao obter eventos por ID do cliente:", error);
		throw new Error("Falha ao buscar eventos do cliente. Tente novamente.");
	}
}

export async function getUpcomingEvents(): Promise<Event[]> {
	try {
		const eventsRef = collection(db, "events");
		const today = dayjs().startOf("day");
		const futureDate = today.add(15, "day").endOf("day");

		const q = query(
			eventsRef,
			where("startTime", ">=", today.toDate()),
			where("startTime", "<=", futureDate.toDate()),
		);
		const querySnapshot = await getDocs(q);

		return querySnapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		})) as Event[];
	} catch (error) {
		console.error("Erro ao obter eventos futuros:", error);
		throw new Error("Falha ao buscar eventos futuros. Tente novamente.");
	}
}

export async function createBooking(booking: Event): Promise<string> {
	try {
		const startTimeTimestamp = Timestamp.fromDate(
			dayjs(
				`${booking.date} ${booking.startTime}`,
				"YYYY-MM-DD HH:mm",
			).toDate(),
		);

		const eventData = {
			...booking,
			startTime: startTimeTimestamp,
			status: "pending",
			createdAt: new Date(),
		};

		const docRef = await addDoc(collection(db, "events"), eventData);
		return docRef.id;
	} catch (error) {
		console.error("Erro ao criar reserva:", error);
		throw new Error("Falha ao reservar evento. Tente novamente.");
	}
}

export async function updateBookingStatus(
	eventId: string,
	customerId: string,
	status: "pending" | "confirmed" | "canceled",
): Promise<void> {
	try {
		console.log("aqui", eventId);

		const eventRef = doc(db, "events", eventId);

		// Verifica se o evento existe antes de tentar atualizar
		const eventSnapshot = await getDoc(eventRef);
		if (!eventSnapshot.exists()) {
			throw new Error(`Evento com ID "${eventId}" não encontrado.`);
		}

		// Atualiza customerId e status no Firestore
		await updateDoc(eventRef, { customerId, status });

		console.log(
			`Status do evento (${eventId}) atualizado para: ${status} e vinculado ao cliente ${customerId}`,
		);
	} catch (error) {
		console.error("Erro ao atualizar status do evento:", error);
		throw new Error("Falha ao atualizar status do evento.");
	}
}
