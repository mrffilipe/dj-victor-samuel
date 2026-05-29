import type { BillingType } from "@/types/billingType";
import type {
	CreditCardHolderInfo,
	CreditCardInfo,
} from "./creditCard.interface";

export interface Payment {
	customer: string;
	billingType: BillingType;
	value: number;
	dueDate: string;
	installmentCount?: number;
	totalValue?: number;
	creditCard?: CreditCardInfo;
	creditCardHolderInfo?: CreditCardHolderInfo;
}
