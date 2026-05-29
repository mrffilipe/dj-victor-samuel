import type { Timestamp } from "firebase/firestore";

import type { Address } from "./address.interface";

export interface BaseEvent {
	id: string;
	title: string;
	description?: string;
	date: string;
	startTime: Timestamp;
	duration: number;
}

export interface AdminEvent extends BaseEvent {}

export interface ClientEvent extends BaseEvent {
	customerId: string;
	packageId?: number;
	price: number;
	address?: Address;
	status?: "pending" | "confirmed" | "canceled";
}

export type Event = ClientEvent | AdminEvent;
