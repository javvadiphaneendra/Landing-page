import { createFileRoute } from "@tanstack/react-router";
import ContentSection from "@/components/content-1";
import Features from "@/components/features-1";
import FooterSection from "@/components/footer";
import HeroSection from "@/components/hero-section";
import Pricing from "@/components/pricing";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<>
			<HeroSection />
			<Features />
			<Pricing />
			<ContentSection />
			<FooterSection />
		</>
	);
}
