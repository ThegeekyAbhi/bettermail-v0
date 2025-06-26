import { SparklesText } from "@/components/magicui/sparkles-text";
import { FollowerPointerCard } from "@/components/ui/following-pointer";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { ThemedMagicCard } from "@/components/ui/themed-magic-card";
import { Safari } from "@/components/magicui/safari";
const HomePage = () => {
    const placeholders = [
        "What's the first rule of Fight Club?",
        "Who is Tyler Durden?",
        "Where is Project Mayhem?",
        "How can I improve my email management?",
        "What are the best features of BetterMail?",
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value);
    };
    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("submitted");
    };

    return (

        <div className="h-screen w-full flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-4">Home Page</h1>
            <FollowerPointerCard title="Abhi">
                <SparklesText>Hello world</SparklesText>

                <p className="mb-8">Welcome to the home page!</p>
            </FollowerPointerCard>
            <div className="mx-auto max-w-lg py-20 text-2xl font-bold tracking-tight md:text-4xl text-center">
                The best way to manage your emails is to{" "}
                <PointerHighlight>
                    <span className="text-blue-600 dark:text-blue-400">automate intelligently</span>
                </PointerHighlight>
                {" "}with BetterMail
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto px-4">
                <ThemedMagicCard>
                    <div className="text-center">
                        <h3 className="text-xl font-bold mb-2">Smart Categorization</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">AI automatically sorts your emails</p>
                    </div>
                </ThemedMagicCard>

                <ThemedMagicCard>
                    <div className="text-center">
                        <h3 className="text-xl font-bold mb-2">Priority Detection</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Never miss important messages</p>
                    </div>
                </ThemedMagicCard>

                <ThemedMagicCard>
                    <div className="text-center">
                        <h3 className="text-xl font-bold mb-2">Smart Replies</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">AI-powered response suggestions</p>
                    </div>
                </ThemedMagicCard>
            </div>


            <PlaceholdersAndVanishInput
                placeholders={placeholders}
                onChange={handleChange}
                onSubmit={onSubmit}
            />

            <div className="relative w-full max-w-full mx-auto mt-8 mb-12">
                <div className="text-center mb-4">
                    <h3 className="text-2xl font-bold">Preview BetterMail</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Experience our intuitive interface</p>
                </div>
                <div className="rounded-xl  max-w-[50vw] overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-blue-500/20 hover:-translate-y-1">
                    <Safari width={1000} height={500} className="w-full" />
                </div>
            </div>
        </div>

    );
};

export default HomePage;
