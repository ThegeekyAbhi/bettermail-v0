import { SignupForm } from "@/components/auth/SignupForm";
import { SparklesCore } from "@/components/magicui/sparkles";
import { AuthNavbar } from '@/components/auth/AuthNavbar';

export default function SignupPage() {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-md bg-black">
            <SparklesCore
                id="tsparticlesfullpage"
                background="transparent"
                minSize={0.6}
                maxSize={1.4}
                particleDensity={100}
                className="h-full w-full"
                particleColor="#FFFFFF"
            />
            <AuthNavbar />
            <div className="relative z-20 mt-16">
                <SignupForm />
            </div>
        </div>
    );
}


