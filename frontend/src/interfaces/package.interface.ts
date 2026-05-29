export interface Package {
	id: number;
	title: string;
	basePrice: number;
	minHours: number;
	extraHourPrice: number;
	description: string;
	image: string;
	includeEquipment: boolean;
}
