import { useState } from "react";
import {
	Box,
	Card,
	CardContent,
	Typography,
	TextField,
	Button,
} from "@mui/material";

import {
	getCustomerByCpfCnpj,
	createCustomer,
} from "@/services/customerService";
import type { ClientEvent } from "@/interfaces/event.interface";
import type { Customer } from "@/interfaces/customer.interface";

interface StepCustomerProps {
	onNextStep: (customerId: string) => void;
}

const StepCustomer = ({ onNextStep }: StepCustomerProps) => {
	const [cpfCnpj, setCpfCnpj] = useState("");
	const [customer, setCustomer] = useState<Customer | null>(null);
	const [customerExists, setCustomerExists] = useState(false);

	const handleSearchCustomer = async () => {
		try {
			const customerData = await getCustomerByCpfCnpj(cpfCnpj);
			setCustomer(customerData);
			setCustomerExists(true);
		} catch {
			setCustomer({
				id: "",
				externalId: "",
				name: "",
				cpfCnpj,
				email: "",
				phone: "",
				birthDate: "",
			});
			setCustomerExists(false);
		}
	};

	const handleConfirmCustomer = async () => {
		if (!customer) return;

		if (!customerExists) {
			await createCustomer(customer);
		}

		onNextStep(customer.externalId);
	};

	return (
		<Card sx={{ mb: 3 }}>
			<CardContent>
				<Typography variant="h6">Identificação do Cliente</Typography>

				<TextField
					label="CPF/CNPJ"
					fullWidth
					margin="dense"
					value={cpfCnpj}
					onChange={(e) => setCpfCnpj(e.target.value)}
				/>

				<Button
					variant="contained"
					fullWidth
					sx={{ mt: 2 }}
					onClick={handleSearchCustomer}
				>
					Buscar Cliente
				</Button>

				{customer && (
					<Box mt={3}>
						<TextField
							label="Nome"
							fullWidth
							margin="dense"
							value={customer.name}
							onChange={(e) =>
								setCustomer({ ...customer, name: e.target.value })
							}
						/>

						<TextField
							label="Email"
							fullWidth
							margin="dense"
							value={customer.email}
							onChange={(e) =>
								setCustomer({ ...customer, email: e.target.value })
							}
						/>

						<TextField
							label="Telefone"
							fullWidth
							margin="dense"
							value={customer.phone}
							onChange={(e) =>
								setCustomer({ ...customer, phone: e.target.value })
							}
						/>

						<TextField
							label="Data de nascimento"
							fullWidth
							margin="dense"
							value={customer.birthDate}
							onChange={(e) =>
								setCustomer({ ...customer, birthDate: e.target.value })
							}
						/>

						<Button
							variant="contained"
							color="primary"
							fullWidth
							sx={{ mt: 2 }}
							onClick={handleConfirmCustomer}
						>
							Confirmar Dados
						</Button>
					</Box>
				)}
			</CardContent>
		</Card>
	);
};

export default StepCustomer;
