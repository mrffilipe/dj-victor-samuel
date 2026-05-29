import Hero from "@/components/Hero";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import PackageComparison from "@/components/PackageComparison";
import Packages from "@/components/Packages";
import Testimonials from "@/components/Testimonials";

const Home = () => {
	return (
		<>
			<Hero />
			<About />
			<Gallery />
			<Packages />
			<Testimonials />
			<PackageComparison />
			<Contact />
			<Footer />
		</>
	);
};

export default Home;
