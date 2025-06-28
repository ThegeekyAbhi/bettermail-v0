import React, { useState, type ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { loginUser } from "@/services/api.service";
import { useRouter } from "@tanstack/react-router";

interface LabelInputContainerProps {
    children: React.ReactNode;
    className?: string;
}

const LabelInputContainer = ({ children, className }: LabelInputContainerProps) => (
    <div className={cn("flex w-full flex-col space-y-2", className)}>{children}</div>
);

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await loginUser(email, password);
            if (!res || !(res.token || res.accessToken)) {
                throw new Error(res.error || "Login failed");
            }
            const token = res.token || res.accessToken;
            localStorage.setItem("token", token);
            router.navigate({ to: "/home" });
        } catch (err: any) {
            setError(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
            <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
                Login to BetterMail
            </h2>
            <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
                Enter your email and password to access your account.
            </p>
            <form className="my-8" onSubmit={handleSubmit}>
                <LabelInputContainer className="mb-4">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" placeholder="you@email.com" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </LabelInputContainer>
                <LabelInputContainer className="mb-8">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" placeholder="••••••••" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </LabelInputContainer>
                {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
                <button
                    type="submit"
                    className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login →"}
                </button>
            </form>
        </div>
    );
}
