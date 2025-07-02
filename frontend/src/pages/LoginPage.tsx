import { LoginForm } from '@/components/auth/LoginForm';
import { SparklesCore } from '@/components/magicui/sparkles';

export default function LoginPage() {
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
            <div className="relative z-20">
                <LoginForm />
            </div>
        </div>
    );
}
