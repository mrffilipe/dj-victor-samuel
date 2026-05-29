"use client";

import { useState } from "react";
import {
	Box,
	Container,
	Typography,
	Button,
	AppBar,
	Toolbar,
	IconButton,
	Drawer,
	List,
	ListItem,
	ListItemButton,
	ListItemText,
	CssBaseline,
	Divider,
	styled,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";

import HeroCarousel from "./HeroCarousel";

const navItems = ["Home", "Sobre", "Pacotes", "Contato"];

const HeroSection = () => {
	const [mobileOpen, setMobileOpen] = useState(false);
	const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

	return (
		<Box sx={{ position: "relative", height: "85vh" }}>
			<CssBaseline />

			{/* Overlay */}
			<Box
				sx={{
					position: "absolute",
					inset: 0,
					backgroundColor: "rgba(0, 0, 0, 0.7)",
					zIndex: 2,
					display: "flex",
					flexDirection: "column",
				}}
			>
				<AppBar
					position="absolute"
					sx={{ backgroundColor: "transparent", boxShadow: "none" }}
				>
					<Toolbar sx={{ justifyContent: "space-between", px: 4 }}>
						<Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
							<IconButton
								color="inherit"
								aria-label="open drawer"
								edge="start"
								onClick={handleDrawerToggle}
								sx={{ display: { sm: "none" } }}
							>
								<MenuIcon sx={{ color: "#ffffff" }} />
							</IconButton>
							<Typography
								variant="h6"
								sx={{ color: "#fff", fontWeight: "bold" }}
							>
								DJ VICTOR SAMUEL
							</Typography>
						</Box>
						<Box
							sx={{
								display: { xs: "none", sm: "flex" },
								gap: 3,
								alignItems: "center",
							}}
						>
							<NavLinks />
							<StyledOutlinedButton href="#meus-servicos">
								Meus Serviços
							</StyledOutlinedButton>
						</Box>
					</Toolbar>
				</AppBar>

				{/* Drawer mobile */}
				<Drawer
					anchor="left"
					variant="temporary"
					open={mobileOpen}
					onClose={handleDrawerToggle}
					sx={{
						"& .MuiDrawer-paper": {
							width: 240,
							backgroundColor: "#222",
							color: "#fff",
						},
					}}
				>
					<Box sx={{ textAlign: "center", p: 2 }}>
						<Typography variant="h6" sx={{ fontWeight: "bold" }}>
							DJ VICTOR
						</Typography>
						<Divider sx={{ my: 2, backgroundColor: "#fff" }} />
						<List>
							{navItems.map((item) => (
								<ListItem key={item} disablePadding>
									<ListItemButton
										onClick={handleDrawerToggle}
										component="a"
										href={`#${item.toLowerCase()}`}
									>
										<ListItemText primary={item} sx={{ textAlign: "center" }} />
									</ListItemButton>
								</ListItem>
							))}
						</List>
						<StyledOutlinedButton href="#meus-servicos" fullWidth>
							Meus Serviços
						</StyledOutlinedButton>
					</Box>
				</Drawer>

				{/* Conteúdo centralizado */}
				<Box
					sx={{
						flexGrow: 1,
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						textAlign: "center",
						px: 2,
					}}
				>
					<Container maxWidth="lg">
						<Typography
							variant="h4"
							sx={{ fontWeight: "bold", color: "#ffffff", mb: 2 }}
						>
							DJ VICTOR
						</Typography>
						<Typography variant="h6" sx={{ color: "#ffffff", mb: 4 }}>
							Transformando momentos em{" "}
							<span style={{ color: "#ffb22c", fontWeight: "bold" }}>
								memórias!
							</span>
						</Typography>
						<ButtonContainer>
							<StyledButton href="#pacotes">VEJA OS PACOTES</StyledButton>
							<StyledButton href="#contato" variant="outlined">
								ENTRE EM CONTATO
							</StyledButton>
						</ButtonContainer>
					</Container>
				</Box>
			</Box>

			<HeroCarousel />
		</Box>
	);
};

export default HeroSection;

const NavLinks = () => (
	<>
		{navItems.map((item) => (
			<NavLinkStyled key={item} href={`#${item.toLowerCase()}`}>
				{item}
			</NavLinkStyled>
		))}
	</>
);

const NavLinkStyled = (
	props: React.JSX.IntrinsicAttributes &
		React.ClassAttributes<HTMLAnchorElement> &
		React.AnchorHTMLAttributes<HTMLAnchorElement>,
) => (
	<a
		{...props}
		style={{
			color: "#ffffff",
			textDecoration: "none",
			fontSize: "16px",
			fontWeight: "bold",
			transition: "0.3s",
			...props.style,
		}}
		onMouseEnter={(e) => {
			e.currentTarget.style.color = "#ffb22c";
		}}
		onMouseLeave={(e) => {
			e.currentTarget.style.color = "#ffffff";
		}}
	/>
);

const ButtonContainer = styled(Box)({
	display: "flex",
	justifyContent: "center",
	gap: "20px",
	flexWrap: "wrap",
});

const StyledButton = styled(Button)({
	backgroundColor: "#ffb22c",
	color: "#ffffff",
	fontWeight: "bold",
	padding: "12px 24px",
	fontSize: "16px",
	borderRadius: "30px",
	textTransform: "none",
	transition: "0.3s",
	"&:hover": {
		backgroundColor: "#e09e24",
	},
});

const StyledOutlinedButton = styled(Button)({
	border: "1px solid #ffb22c",
	color: "#ffb22c",
	fontWeight: "bold",
	padding: "8px 16px",
	fontSize: "14px",
	borderRadius: "20px",
	textTransform: "none",
	transition: "0.3s",
	"&:hover": {
		backgroundColor: "#ffb22c",
		color: "#ffffff",
	},
});

const NavLink = styled("a")({
	color: "#ffffff",
	textDecoration: "none",
	fontSize: "16px",
	fontWeight: "bold",
	transition: "0.3s",
	"&:hover": {
		color: "#ffb22c",
	},
});
