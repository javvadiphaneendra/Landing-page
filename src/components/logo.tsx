import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
	return (
		<img
			src="/src/assets/orcdev-logo.png"
			alt="OrcDev Logo"
			className={cn("size-10", className)}
		/>
	);
};
