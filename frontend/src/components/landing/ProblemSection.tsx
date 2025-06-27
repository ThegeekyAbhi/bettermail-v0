import { Section } from "../ui/section";
import { Container } from "../ui/container";

export const ProblemSection = () => {
    return (
        <Section className="bg-white dark:bg-slate-950">
            <Container>
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-200">
                        Problem Section
                    </h2>
                </div>
            </Container>
        </Section>
    );
};
