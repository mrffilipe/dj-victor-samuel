import asaasApi from "@/config/asaasApi";
import type { Payment } from "@/interfaces/payment.interface";
import type { AsaasPixQrResponse } from "@/types/asaasPixQrResponse";

export const createPayment = async (payment: Payment): Promise<string> => {
	try {
		const res = await asaasApi.post("?endpoint=payments", payment);

		return res.data.id;
	} catch (error) {
		console.error("Erro ao realizar pagamento no Asaas:", error);
		throw new Error("Falha ao realizar pagamento. Tente novamente.");
	}
};

export const getPixQrCodeByPaymentId = async (
	paymentId: string,
): Promise<AsaasPixQrResponse> => {
	try {
		const res = await asaasApi(`?endpoint=payments/${paymentId}/pixQrCode`);

		if (res.status === 200) {
			console.log("Pagamento aprovado!");
			return res.data as AsaasPixQrResponse;
		}

		throw new Error("Falha ao processar pagamento. Tente novamente.");
	} catch (error) {
		console.error("Erro ao realizar pagamento no Asaas:", error);
		throw new Error("Falha ao realizar pagamento. Tente novamente.");
	}
};
