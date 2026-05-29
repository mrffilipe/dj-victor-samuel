import { db } from "@/config/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";

import type { Customer } from "@/interfaces/customer.interface";
import type { AsaasCustomer } from "@/types/asaasCustomer";
import asaasApi from "@/config/asaasApi";

export async function getCustomerByCpfCnpj(cpfCnpj: string): Promise<Customer> {
	try {
		const customersRef = collection(db, "customers");
		const q = query(customersRef, where("cpfCnpj", "==", cpfCnpj));
		const querySnapshot = await getDocs(q);

		if (querySnapshot.empty) {
			throw new Error("Customer não encontrado.");
		}

		const customerDoc = querySnapshot.docs[0];
		return { id: customerDoc.id, ...customerDoc.data() } as Customer;
	} catch (error) {
		console.error("Erro ao obter cliente por CPF/CNPJ:", error);
		throw new Error("Falha ao buscar cliente. Tente novamente.");
	}
}

export const createCustomer = async (customer: Customer): Promise<void> => {
	try {
		const externalId = await createAsaasCustomer(customer);

		customer.externalId = externalId;

		const customerCollection = collection(db, "customers");

		await addDoc(customerCollection, customer);
	} catch (error) {
		console.error("Erro ao salvar cliente:", error);
		throw new Error("Falha ao salvar cliente. Tente novamente.");
	}
};

const createAsaasCustomer = async (
	customer: AsaasCustomer ,
): Promise<string> => {
	try {
		const res = await asaasApi.post("?endpoint=customers", customer);

		return res.data.id;
	} catch (error) {
		console.error("Erro ao salvar cliente no Asaas:", error);
		throw new Error("Falha ao salvar cliente. Tente novamente.");
	}
};
