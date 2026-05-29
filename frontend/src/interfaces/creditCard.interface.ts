export interface CreditCardHolderInfo {
	name: string;
	email: string;
	cpfCnpj: string;
	postalCode: string;
	addressNumber: string;
	addressComplement: string;
	phone: string;
}

export interface CreditCardInfo {
	holderName: string;
	number: string;
	expiryMonth: string;
	expiryYear: string;
	ccv: string;
}
