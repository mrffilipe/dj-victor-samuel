import { useState } from "react";
import {
	Box,
	Typography,
	Card,
	CardContent,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	Button,
	TextField,
	Tooltip,
	IconButton,
} from "@mui/material";
import { ContentCopy } from "@mui/icons-material";
import dayjs from "dayjs";
import { formatCurrency } from "@/utils/formatUtils";

import {
	createPayment,
	getPixQrCodeByPaymentId,
} from "@/services/paymentService";
import type { ClientEvent } from "@/interfaces/event.interface";
import type { Payment } from "@/interfaces/payment.interface";
import type { BillingType } from "@/types/billingType";
import type { AsaasPixQrResponse } from "@/types/asaasPixQrResponse";
import type {
	CreditCardInfo,
	CreditCardHolderInfo,
} from "@/interfaces/creditCard.interface";
import { updateBookingStatus } from "@/services/bookingService";

interface StepPaymentProps {
	customerId: string;
	event: ClientEvent;
}

const StepPayment = ({ customerId, event }: StepPaymentProps) => {
	const [paymentMethod, setPaymentMethod] = useState<BillingType>("PIX");
	const [_, setPaymentId] = useState<string | null>(null);
	const [pixData, setPixData] = useState<AsaasPixQrResponse | null>(null);
	const [installments, setInstallments] = useState<number>(1);

	// Estado para dados do cartão
	const [cardNumber, setCardNumber] = useState("");
	const [cardHolderName, setCardHolderName] = useState("");
	const [cardExpiry, setCardExpiry] = useState("");
	const [cardCvv, setCardCvv] = useState("");

	// Estado para dados do titular do cartão
	const [holderCpfCnpj, setHolderCpfCnpj] = useState("");
	const [holderEmail, setHolderEmail] = useState("");
	const [holderPhone, setHolderPhone] = useState("");
	const [addressNumber, setAddressNumber] = useState("");
	const [addressComplement, setAddressComplement] = useState("");
	const [postalCode, setPostalCode] = useState("");

	const handleConfirmPayment = async () => {
		const payment: Payment = {
			customer: customerId,
			billingType: paymentMethod,
			value: event.price,
			dueDate: dayjs().format("YYYY-MM-DD"),
		};

		// Se for cartão de crédito, incluir os dados do cartão
		if (paymentMethod === "CREDIT_CARD") {
			payment.totalValue = event.price;
			payment.installmentCount = installments;

			const cardData: CreditCardInfo = {
				number: cardNumber.replace(/\s/g, ""),
				holderName: cardHolderName,
				expiryMonth: cardExpiry.split("/")[0],
				expiryYear: `20${cardExpiry.split("/")[1]}`,
				ccv: cardCvv,
			};

			const cardHolderInfo: CreditCardHolderInfo = {
				name: cardHolderName,
				cpfCnpj: holderCpfCnpj,
				email: holderEmail,
				phone: holderPhone,
				addressNumber,
				addressComplement,
				postalCode,
			};

			payment.creditCard = cardData;
			payment.creditCardHolderInfo = cardHolderInfo;
			payment.installmentCount = installments;
		}

		const newPaymentId = await createPayment(payment);
		setPaymentId(newPaymentId);

		if (paymentMethod === "PIX") {
			const qrData = await getPixQrCodeByPaymentId(newPaymentId);
			setPixData(qrData);
		}
		
		await updateBookingStatus(event.id, customerId, "pending");
	};

	return (
		<Card sx={{ mb: 3 }}>
			<CardContent>
				<Typography variant="h6">Pagamento</Typography>

				<FormControl fullWidth sx={{ mb: 3 }}>
					<InputLabel>Método de Pagamento</InputLabel>
					<Select
						value={paymentMethod}
						onChange={(e) => setPaymentMethod(e.target.value as BillingType)}
					>
						<MenuItem value="PIX">PIX</MenuItem>
						<MenuItem value="CREDIT_CARD">Cartão de Crédito</MenuItem>
					</Select>
				</FormControl>

				{/* Formulário do Cartão */}
				{paymentMethod === "CREDIT_CARD" && (
					<>
						<TextField
							label="Número do Cartão"
							fullWidth
							margin="dense"
							value={cardNumber}
							onChange={(e) => setCardNumber(e.target.value)}
							placeholder="0000 0000 0000 0000"
						/>
						<TextField
							label="Nome do Titular"
							fullWidth
							margin="dense"
							value={cardHolderName}
							onChange={(e) => setCardHolderName(e.target.value)}
							placeholder="Nome como no cartão"
						/>
						<Box sx={{ display: "flex", gap: 2 }}>
							<TextField
								label="Validade (MM/AA)"
								fullWidth
								margin="dense"
								value={cardExpiry}
								onChange={(e) => setCardExpiry(e.target.value)}
								placeholder="MM/AA"
							/>
							<TextField
								label="CVV"
								fullWidth
								margin="dense"
								value={cardCvv}
								onChange={(e) => setCardCvv(e.target.value)}
								placeholder="123"
							/>
						</Box>

						<Typography variant="h6" sx={{ mt: 2 }}>
							Dados do Titular do Cartão
						</Typography>
						<TextField
							label="CPF/CNPJ do Titular"
							fullWidth
							margin="dense"
							value={holderCpfCnpj}
							onChange={(e) => setHolderCpfCnpj(e.target.value)}
							placeholder="000.000.000-00"
						/>
						<TextField
							label="E-mail"
							fullWidth
							margin="dense"
							value={holderEmail}
							onChange={(e) => setHolderEmail(e.target.value)}
						/>
						<TextField
							label="Telefone"
							fullWidth
							margin="dense"
							value={holderPhone}
							onChange={(e) => setHolderPhone(e.target.value)}
						/>
						<TextField
							label="Número da Residência"
							fullWidth
							margin="dense"
							value={addressNumber}
							onChange={(e) => setAddressNumber(e.target.value)}
						/>
						<TextField
							label="Complemento (Opcional)"
							fullWidth
							margin="dense"
							value={addressComplement}
							onChange={(e) => setAddressComplement(e.target.value)}
						/>
						<TextField
							label="CEP"
							fullWidth
							margin="dense"
							value={postalCode}
							onChange={(e) => setPostalCode(e.target.value)}
						/>

						<FormControl fullWidth sx={{ mt: 2 }}>
							<InputLabel>Parcelamento</InputLabel>
							<Select
								value={installments}
								onChange={(e) => setInstallments(Number(e.target.value))}
							>
								{[...Array(6)].map((_, i) => {
									const parcelas = i + 1;
									const valorParcela = event.price / parcelas;
									return (
										<MenuItem key={parcelas} value={parcelas}>
											{parcelas}x {parcelas === 1 ? "(Sem Juros)" : ""} -{" "}
											{formatCurrency(valorParcela)}
										</MenuItem>
									);
								})}
							</Select>
						</FormControl>
					</>
				)}

				<Button
					variant="contained"
					color="primary"
					fullWidth
					sx={{ py: 1.5, mt: 3 }}
					onClick={handleConfirmPayment}
				>
					Confirmar Pagamento
				</Button>

				{/* QR Code PIX */}
				{pixData && (
					<Box textAlign="center" mt={4}>
						<Typography variant="h6">QR Code PIX</Typography>
						<img
							src={`data:image/png;base64,${pixData.encodedImage}`}
							alt="QR Code PIX"
							width={250}
						/>

						<Box mt={2}>
							<Typography
								variant="body2"
								sx={{ wordBreak: "break-word", mb: 1 }}
							>
								<strong>Pix Copia e Cola:</strong>
							</Typography>
							<Box
								sx={{
									display: "flex",
									alignItems: "center",
									gap: 1,
									border: "1px solid #ccc",
									borderRadius: "5px",
									padding: "6px",
									backgroundColor: "#f5f5f5",
								}}
							>
								<Tooltip title="Copiar Código">
									<IconButton
										onClick={() =>
											navigator.clipboard.writeText(pixData.payload)
										}
									>
										<ContentCopy />
									</IconButton>
								</Tooltip>
								<Typography
									variant="body2"
									sx={{ flexGrow: 1, textAlign: "start" }}
								>
									{pixData.payload}
								</Typography>
							</Box>
						</Box>

						<Typography variant="body2" mt={2}>
							<strong>Válido até:</strong>
						</Typography>
						<Typography variant="body2">
							{dayjs(pixData.expirationDate).format("DD/MM/YYYY HH:mm")}
						</Typography>
					</Box>
				)}
			</CardContent>
		</Card>
	);
};

export default StepPayment;
