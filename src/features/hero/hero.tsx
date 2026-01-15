import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { SocialIconButton } from "@/components/SocialIconButton";
import { Button } from "@/components/ui/button";
import { TextRoll } from "@/components/ui/text-roll";

export function Hero() {
	return (
		<div className="min-h-screen flex items-center justify-center max-w-7xl mx-auto px-4">
			<div className="container px-4 md:px-6">
				<div className="flex flex-col items-center text-center">
					<div className="space-y-4">
						<div className="flex justify-center">
							<div className="relative h-24 w-24 md:h-28 md:w-28">
								<img
									src="https://firebasestorage.googleapis.com/v0/b/uploadingfiles-5bb89.appspot.com/o/Portfolio%2Flogo-compressed.png?alt=media&token=9ce6533f-1989-4327-a094-f4958f5210cc"
									alt="Charles Trangay logo"
									className="rounded-full border border-border object-cover shadow lg:drop-shadow-[0_0_1rem_#3da9fc]"
								/>
							</div>
						</div>
						<div className="grid lg:gap-3 lg:mb-6 md:gap-2 mb-4 gap-1">
							<h1
								id="home-heading"
								className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-foreground md:leading-12 leading-7"
							>
								<TextRoll duration={0.4}>{`Hi, I'm Charles`}</TextRoll>
							</h1>
							<p className="text-lg text-muted-foreground md:text-xl">
								I am a full-stack developer 💻
							</p>
						</div>
					</div>

					<div className="flex flex-col sm:flex-row lg:gap-4 gap-3 lg:mb-8 mb-6">
						<Button asChild size="lg" className="text-base">
							<a href="mailto:charles-trangay-portfolio-contact.overfeed094@aleeas.com">
								<Mail className="mr-2 h-4 w-4" />
								Get In Touch
							</a>
						</Button>
						<Button asChild variant="outline" size="lg" className="text-base">
							<a href="#projects">
								View My Work
								<ArrowDown className="ml-2 h-4 w-4" />
							</a>
						</Button>
					</div>

					<div className="flex lg:gap-4 gap-3">
						<SocialIconButton
							href="https://github.com/Borality"
							ariaLabel="GitHub"
							icon={<Github />}
							variant="ghost"
							className="h-12 w-12"
						/>
						<SocialIconButton
							href="https://www.linkedin.com/in/charles-trangay/"
							ariaLabel="LinkedIn"
							icon={<Linkedin />}
							variant="ghost"
							className="h-12 w-12"
						/>
						<SocialIconButton
							href="mailto:charles-trangay-portfolio-contact.overfeed094@aleeas.com"
							ariaLabel="Email"
							icon={<Mail />}
							variant="ghost"
							className="h-12 w-12"
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
