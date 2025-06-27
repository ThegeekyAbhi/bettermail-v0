import { Section } from "../ui/section";
import { Container } from "../ui/container";

export const FeaturesSection = () => {
    return (
        <Section className="bg-slate-50 dark:bg-slate-900">
            <Container>
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-200">
                        Features Section
                    </h2>
                </div>
            </Container>
        </Section>
    );
};
